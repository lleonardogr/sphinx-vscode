// Checks challenge folders: every Starter*.java (Starter*.c) must compile, and every Solution*.java
// (Solution*.c) must satisfy the rules and pass every test. Java files without ".classic" in their
// name use Java 25+ syntax and are skipped on older JDKs. Shared by `npm run validate` and the
// "Validate Challenges" command, so it has no vscode dependency.
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { Challenge, CodeLanguage, codeFileName, loadChallenges } from './challenges';
import { RunOutcome, RunRequest, checkRules, javacMajorVersion, normalizeOutput, runChallengeCode } from './runner';
import { findExamDirs, loadExams } from './exams';
import { lessonNotebooks, notebookProblems } from './notebookCells';
import { generateProblems } from './generate';
import { findQuizDirs, isWholeProgram, loadQuiz, loadQuizzes, quizProgram } from './quizzes';
import { READINGS_MARKER, READING_TYPES, findLessonDirs, loadLesson } from './lessons';
import { subjectOf, unitKey } from './path';
import { SUBJECT_CONTENT_FOLDERS, addTeacherSubjects, allSubjects, findSubject, findSubjectDirs, setSubjects } from './subjects';

export interface ChallengeReport {
  /** "quiz" reports count questions in `tests` and code snippets run in `solutions`; "lesson" reports count words in `tests`. */
  kind?: 'quiz' | 'lesson';
  id: string;
  dir: string;
  ok: boolean;
  tests: number;
  solutions: number;
  problems: string[];
  /** Content-standard issues (see contentWarnings); they fail validation only with `strict`. */
  warnings?: string[];
}

export interface ValidationReport {
  javacVersion: number | undefined;
  loadErrors: string[];
  challenges: ChallengeReport[];
  checkedSolutions: number;
  skippedSolutions: number;
}

export interface ValidateOptions {
  /** Fill every test's "output" from the reference solution and save challenge.json. */
  generate?: boolean;
  javaHome?: string;
  /** For C challenges: the compiler to use (as the sphinx.c.compiler setting), and Sphinx's portable compilers. */
  cCompiler?: string;
  cPortableDirs?: string[];
  /** Extra challenge folders used only to resolve test questions that reference a challenge by id (e.g. the built-in ones). */
  referenceRoots?: string[];
  /** Treat content-standard warnings as failures (used in CI for the built-in content). */
  strict?: boolean;
  /** Also warn about missing translations in these languages (e.g. ["pt-br"]). */
  languages?: string[];
  /** For C#: the dotnet command (the sphinx.csharp.dotnet setting); found automatically when empty. */
  dotnet?: string;
  /** Called after each challenge, e.g. to print progress (in the original order). */
  onChallenge?: (report: ChallengeReport) => void;
  /** How many compilers and programs run at the same time (default: one per CPU core, up to 4). */
  jobs?: number;
  /** Check only part of the items, to split the work between machines: shard 1 of 2, 2 of 2… */
  shard?: { index: number; count: number };
}

/** The file extension of a language's sources: java, c or cs. */
function sourceExtension(language: CodeLanguage): string {
  return language === 'csharp' ? 'cs' : language;
}

/** A gate that lets at most `n` calls run at once; the others wait their turn. */
export function limiter(n: number): <T>(fn: () => Promise<T>) => Promise<T> {
  let active = 0;
  const waiting: (() => void)[] = [];
  return async <T>(fn: () => Promise<T>): Promise<T> => {
    while (active >= n) {
      await new Promise<void>((resolve) => waiting.push(resolve));
    }
    active++;
    try {
      return await fn();
    } finally {
      active--;
      waiting.shift()?.();
    }
  };
}

/** Every compile and run of a validation goes through this gate (set for the length of a validation). */
let runSlot: <T>(fn: () => Promise<T>) => Promise<T> = (fn) => fn();

/** The default number of parallel checks: one per core, up to 4, so time limits keep a margin. */
export function defaultJobs(): number {
  const cores = typeof os.availableParallelism === 'function' ? os.availableParallelism() : os.cpus().length;
  return Math.max(1, Math.min(4, cores));
}

/**
 * Runs the tasks with at most `limit` at a time, and reports each result in the tasks' order. If a task
 * throws, no new task starts, the running ones finish, and then the first error is thrown.
 */
export async function inOrder<T>(tasks: (() => Promise<T>)[], limit: number, onResult: (result: T) => void): Promise<T[]> {
  const results: T[] = new Array(tasks.length);
  const done: boolean[] = new Array(tasks.length).fill(false);
  let next = 0;
  let reported = 0;
  let failure: { error: unknown } | undefined;
  const worker = async () => {
    while (next < tasks.length && !failure) {
      const i = next++;
      try {
        results[i] = await tasks[i]();
      } catch (error) {
        failure ??= { error };
        return;
      }
      done[i] = true;
      while (reported < tasks.length && done[reported]) {
        onResult(results[reported++]);
      }
    }
  };
  await Promise.allSettled(Array.from({ length: Math.max(1, Math.min(limit, tasks.length)) }, worker));
  if (failure) {
    throw failure.error;
  }
  return results;
}

async function runAs(source: string, request: Omit<RunRequest, 'file'>, fileName = 'Main.java'): Promise<RunOutcome> {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'challenge-validate-'));
  const file = path.join(dir, fileName);
  fs.writeFileSync(file, source);
  try {
    return await runSlot(() => runChallengeCode({ ...request, file }));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

function describe(outcome: RunOutcome): string {
  switch (outcome.kind) {
    case 'compileError':
      return `does not compile\n${outcome.raw}`;
    case 'toolMissing':
      return outcome.message;
    case 'ruleViolation':
      return `breaks the challenge's own rules:\n${outcome.messages.map((m) => `  - ${m}`).join('\n')}`;
    default:
      return outcome.kind;
  }
}

/** Prerequisites must name units that exist in some subject, and "subject" a subject (see subjects.ts). */
function referenceProblems(item: { requires: string[]; subject?: string }): string[] {
  return [
    ...item.requires.filter((r) => !unitKey(r)).map((r) => `"requires" lists "${r}", which is not a unit of any subject`),
    ...(item.subject && !findSubject(item.subject) ? [`"subject" is "${item.subject}", which is not a subject`] : []),
  ];
}

/** An exam's optional "subject" must name a subject (without one, its questions decide). */
function examSubjectProblems(dir: string): string[] {
  try {
    const { subject } = JSON.parse(fs.readFileSync(path.join(dir, 'exam.json'), 'utf8'));
    return typeof subject === 'string' && subject.trim() && !findSubject(subject.trim()) ? [`${dir}: "subject" is "${subject}", which is not a subject`] : [];
  } catch {
    return []; // reported by loadExams
  }
}

/** Tests with a "generate" recipe: the recipe must work, and the test can't also have an "input". */
function generatedTestProblems(c: Challenge): string[] {
  const named = [
    ...c.tests.map((t, i) => [`test ${i + 1}`, t] as const),
    ...c.bonus.flatMap((g) => g.tests.map((t, i) => [`bonus goal "${g.id}" test ${i + 1}`, t] as const)),
  ];
  return named.flatMap(([where, t]) =>
    t.generate === undefined ? [] : [...(t.input ? [`${where}: has both "input" and "generate"; keep one`] : []), ...generateProblems(t.generate).map((p) => `${where}: ${p}`)],
  );
}

async function validateOne(c: Challenge, javacVersion: number | undefined, opts: ValidateOptions, counters: { checked: number; skipped: number }): Promise<ChallengeReport> {
  const problems: string[] = [...referenceProblems(c), ...generatedTestProblems(c)];
  if (problems.some((p) => p.includes('"generate'))) {
    return { id: c.id, dir: c.dir, ok: false, tests: c.tests.length, solutions: 0, problems, warnings: contentWarnings(c) };
  }
  const files = fs.readdirSync(c.dir).sort();
  // C and C# files always run (a missing compiler or SDK is reported); modern Java needs JDK 25.
  const runnable = (f: string) => f.endsWith('.c') || f.endsWith('.cs') || f.includes('.classic.') || (javacVersion ?? 0) >= 25;
  const codeName = codeFileName(c.language);
  const tools = { javaHome: opts.javaHome, cCompiler: opts.cCompiler, cPortableDirs: opts.cPortableDirs, dotnet: opts.dotnet };

  for (const starterFile of files.filter((f) => /^Starter.*\.(java|cs|c)$/.test(f))) {
    if (!runnable(starterFile)) {
      continue;
    }
    const starter = await runAs(fs.readFileSync(path.join(c.dir, starterFile), 'utf8'), { tests: [], ...tools }, codeName);
    if (starter.kind !== 'tests') {
      problems.push(`${starterFile} ${describe(starter)}`);
    }
  }

  // Solution.java (Solution.c, Solution.cs) first: with `generate`, the first runnable solution produces the
  // expected outputs and the others are then checked against them.
  const ext = sourceExtension(c.language);
  const main = `Solution.${ext}`;
  const solutions = files
    .filter((f) => new RegExp(`^Solution.*\\.${ext}$`).test(f) && !f.startsWith('Solution.bonus.'))
    .sort((a, b) => Number(b === main) - Number(a === main));
  if (solutions.length === 0) {
    problems.push(`No ${main}: add a reference solution so the tests can be checked.`);
  }
  const generator = solutions.find(runnable);

  for (const solutionFile of solutions) {
    if (!runnable(solutionFile)) {
      counters.skipped++;
      continue;
    }
    counters.checked++;
    const outcome = await runAs(fs.readFileSync(path.join(c.dir, solutionFile), 'utf8'), {
      tests: c.tests,
      mustContain: c.mustContain,
      mustNotContain: c.mustNotContain,
      timeLimitMs: c.timeLimitMs,
      ...tools,
    }, codeName);
    if (outcome.kind !== 'tests') {
      problems.push(`${solutionFile} ${describe(outcome)}`);
      continue;
    }
    // Students see compiler warnings with their results, so a reference solution must have none.
    if (outcome.warnings?.length) {
      problems.push(`${solutionFile} compiles with warnings:\n${outcome.warnings.map((w) => `  - line ${w.line}: ${w.message}`).join('\n')}`);
    }
    if (opts.generate && solutionFile === generator) {
      const metaPath = path.join(c.dir, 'challenge.json');
      const meta = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
      outcome.results.forEach((r, i) => {
        if (r.exitCode !== 0 || r.timedOut) {
          problems.push(`${solutionFile}: test ${i + 1} crashed or timed out, so its output was not saved\n${r.stderr}`);
          return;
        }
        meta.tests[i].output = normalizeOutput(r.actual) + '\n';
        c.tests[i].output = meta.tests[i].output;
      });
      fs.writeFileSync(metaPath, JSON.stringify(meta, null, 2) + '\n');
      continue;
    }
    for (const r of outcome.results.filter((x) => !x.passed)) {
      const why = r.timedOut ? 'timed out' : r.exitCode !== 0 ? `crashed${r.crash ? `: ${r.crash}` : ''}\n${r.stderr}` : `expected ${JSON.stringify(r.expected)} but printed ${JSON.stringify(r.actual)}`;
      problems.push(`${solutionFile}: test ${r.index + 1} ${why}`);
    }
  }

  problems.push(...(await bonusProblems(c, files, opts, tools, codeName, runnable)));
  return { id: c.id, dir: c.dir, ok: problems.length === 0, tests: c.tests.length, solutions: solutions.length, problems, warnings: contentWarnings(c) };
}

/**
 * Bonus goals: each needs a title, a description, something to check (rules or tests) and a reference
 * solution, Solution.bonus.<id>.java (or .c), that solves the challenge and earns the goal. With
 * `generate`, that solution fills in the goal's expected outputs.
 */
async function bonusProblems(
  c: Challenge,
  files: string[],
  opts: ValidateOptions,
  tools: Pick<RunRequest, 'javaHome' | 'cCompiler' | 'cPortableDirs'>,
  codeName: string,
  runnable: (f: string) => boolean,
): Promise<string[]> {
  const problems: string[] = [];
  const meta = JSON.parse(fs.readFileSync(path.join(c.dir, 'challenge.json'), 'utf8'));
  const raw: unknown[] = Array.isArray(meta.bonus) ? meta.bonus : [];
  if (raw.length !== c.bonus.length) {
    problems.push('every bonus goal needs an "id" and a "title"');
  }
  const ids = new Set<string>();
  let changed = false;
  for (const [i, goal] of c.bonus.entries()) {
    const where = `bonus "${goal.id}"`;
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(goal.id) || ids.has(goal.id)) {
      problems.push(`${where}: the id must be unique, in lowercase-with-dashes`);
    }
    ids.add(goal.id);
    if (!goal.description) {
      problems.push(`${where}: needs a "description"`);
    }
    if (!goal.mustContain.length && !goal.mustNotContain.length && !goal.tests.length) {
      problems.push(`${where}: needs rules or tests, or there is nothing to check`);
    }
    const ext = sourceExtension(c.language);
    const candidates = files.filter((f) => f === `Solution.bonus.${goal.id}.${ext}` || f === `Solution.bonus.${goal.id}.classic.${ext}`);
    if (!candidates.length) {
      problems.push(`${where}: no Solution.bonus.${goal.id}.${ext}, the reference solution that earns it`);
      continue;
    }
    for (const file of candidates.filter(runnable)) {
      const source = fs.readFileSync(path.join(c.dir, file), 'utf8');
      // It solves the challenge: the main tests and rules.
      const main = await runAs(source, { tests: c.tests, mustContain: c.mustContain, mustNotContain: c.mustNotContain, timeLimitMs: c.timeLimitMs, ...tools }, codeName);
      if (main.kind !== 'tests' || main.results.some((r) => !r.passed)) {
        problems.push(`${file} does not solve the challenge: ${main.kind === 'tests' ? `test ${main.results.find((r) => !r.passed)!.index + 1} fails` : describe(main)}`);
        continue;
      }
      // And it earns the goal: its rules and its tests.
      const broken = checkRules(source, goal.mustContain, goal.mustNotContain);
      if (broken.length) {
        problems.push(`${file} breaks its own bonus rules:\n${broken.map((m) => `  - ${m}`).join('\n')}`);
        continue;
      }
      if (!goal.tests.length) {
        continue;
      }
      const outcome = await runAs(source, { tests: goal.tests, timeLimitMs: goal.timeLimitMs ?? c.timeLimitMs, ...tools }, codeName);
      if (outcome.kind !== 'tests') {
        problems.push(`${file} ${describe(outcome)}`);
        continue;
      }
      if (opts.generate && file === candidates.find(runnable)) {
        outcome.results.forEach((r, j) => {
          if (r.exitCode !== 0 || r.timedOut) {
            problems.push(`${file}: bonus test ${j + 1} ${r.timedOut ? 'timed out' : 'crashed'}, so its output was not saved`);
            return;
          }
          (meta.bonus[i] as { tests: { output: string }[] }).tests[j].output = normalizeOutput(r.actual) + '\n';
          goal.tests[j].output = normalizeOutput(r.actual) + '\n';
          changed = true;
        });
        continue;
      }
      for (const r of outcome.results.filter((x) => !x.passed)) {
        problems.push(`${file}: bonus test ${r.index + 1} ${r.timedOut ? `took longer than ${goal.timeLimitMs ?? c.timeLimitMs} ms` : r.exitCode !== 0 ? 'crashed' : `expected ${JSON.stringify(r.expected)} but printed ${JSON.stringify(r.actual)}`}`);
      }
    }
  }
  if (changed) {
    fs.writeFileSync(path.join(c.dir, 'challenge.json'), JSON.stringify(meta, null, 2) + '\n');
  }
  return problems;
}

/**
 * Checks a quiz: it must load, and every "what does this code print?" snippet must compile and print
 * exactly its answer. With `generate`, empty answers are filled in from the real output.
 */
async function validateQuiz(dir: string, javacVersion: number | undefined, opts: ValidateOptions, counters: { checked: number; skipped: number }): Promise<ChallengeReport> {
  const problems: string[] = [];
  const metaPath = path.join(dir, 'quiz.json');
  const meta = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
  const quiz = loadQuiz(dir);
  problems.push(...referenceProblems(quiz));
  let ran = 0;
  let changed = false;
  for (const [i, q] of quiz.questions.entries()) {
    if (q.type !== 'output') {
      continue;
    }
    // Java snippets are wrapped in a compact void main(), which needs JDK 25+; a full classic program doesn't.
    const classic = q.language === 'java' && isWholeProgram(q.code) && !/\bvoid\s+main\s*\(\s*\)/.test(q.code);
    if (q.language === 'java' && !classic && (javacVersion ?? 0) < 25) {
      counters.skipped++;
      continue;
    }
    counters.checked++;
    ran++;
    const tools = { javaHome: opts.javaHome, cCompiler: opts.cCompiler, cPortableDirs: opts.cPortableDirs, dotnet: opts.dotnet };
    const outcome = await runAs(quizProgram(q.code, q.language), { tests: [{ input: '', output: q.answer }], ...tools }, codeFileName(q.language));
    if (outcome.kind !== 'tests') {
      problems.push(`question ${i + 1}: the code ${describe(outcome)}`);
      continue;
    }
    const r = outcome.results[0];
    if (r.timedOut || r.exitCode !== 0) {
      problems.push(`question ${i + 1}: the code ${r.timedOut ? 'timed out' : `crashed\n${r.stderr}`}`);
    } else if (opts.generate && !q.options && q.answer === '') {
      meta.questions[i].answer = normalizeOutput(r.actual);
      changed = true;
    } else if (!r.passed) {
      problems.push(`question ${i + 1}: the answer is ${JSON.stringify(q.answer)} but the code prints ${JSON.stringify(normalizeOutput(r.actual))}`);
    }
  }
  if (changed) {
    fs.writeFileSync(metaPath, JSON.stringify(meta, null, 2) + '\n');
  }
  return { kind: 'quiz', id: quiz.id, dir, ok: problems.length === 0, tests: quiz.questions.length, solutions: ran, problems };
}

/** Lessons: they load, their unit and prerequisites exist, and (strict) they are long enough to teach. */
function validateLesson(dir: string): ChallengeReport {
  const problems: string[] = [];
  const warnings: string[] = [];
  let words = 0;
  let id = path.basename(dir);
  try {
    const lesson = loadLesson(dir, 'en');
    id = lesson.id;
    words = lesson.body.split(/\s+/).filter(Boolean).length;
    if (lesson.topic && !unitKey(lesson.topic)) {
      problems.push(`"topic" is "${lesson.topic}", which is not a unit of any subject`);
    }
    problems.push(...referenceProblems(lesson));
    const raw = JSON.parse(fs.readFileSync(path.join(dir, 'lesson.json'), 'utf8'));
    if (raw.readings !== undefined) {
      // A reading guide (docs/content-guide.md#reading-guides): a short summary and curated readings.
      // Programming subjects use quick guides: the challenges teach, so the guide is shorter.
      const quick = findSubject(subjectOf(lesson))?.kind === 'programming';
      problems.push(...readingProblems(raw.readings, quick ? 2 : 3));
      (Array.isArray(raw.readings) ? raw.readings : []).forEach((r: { url?: unknown }, i: number) => {
        if (typeof r?.url === 'string' && /^https:\/\/example\.com\//.test(r.url)) {
          warnings.push(`reading ${i + 1} still has the example link: replace it with the page students should read`);
        }
      });
      const summary = lesson.body.split(READINGS_MARKER)[0].split(/\s+/).filter(Boolean).length;
      const [fewest, most, aim] = quick ? [40, 180, '60 to 120'] : [100, 350, '150 to 250'];
      if (summary < fewest || summary > most) {
        warnings.push(`the "In short" summary has ${summary} words; aim for ${aim}`);
      }
      const [fewestObjectives, mostObjectives] = quick ? [2, 3] : [3, 5];
      if (lesson.objectives.length < fewestObjectives || lesson.objectives.length > mostObjectives) {
        warnings.push(`${lesson.objectives.length} objectives; a ${quick ? 'quick guide' : 'unit'} has ${fewestObjectives} to ${mostObjectives}`);
      }
    } else {
      if (words < 250) {
        warnings.push(`lesson.md is short (${words} words; aim for 250 or more)`);
      }
      if (!/^##\s/m.test(lesson.body)) {
        warnings.push('lesson.md has no "##" sections');
      }
    }
  } catch (e) {
    problems.push((e as Error).message);
  }
  return { kind: 'lesson', id, dir, ok: problems.length === 0, tests: words, solutions: 0, problems, warnings };
}

/** Each reading needs a title, a source, an https link, a type, its minutes and what to look for. */
export function readingProblems(readings: unknown, most = 3): string[] {
  if (!Array.isArray(readings) || readings.length === 0 || readings.length > most) {
    return [`"readings" must list 1 to ${most} readings`];
  }
  const problems: string[] = [];
  readings.forEach((r, i) => {
    const where = `reading ${i + 1}`;
    for (const field of ['title', 'source', 'lookFor', 'lang']) {
      if (typeof r?.[field] !== 'string' || !r[field].trim()) problems.push(`${where}: needs "${field}"`);
    }
    if (typeof r?.url !== 'string' || !/^https:\/\/[^\s]+$/.test(r.url)) problems.push(`${where}: "url" must be an https link`);
    if (!(READING_TYPES as readonly string[]).includes(r?.type)) problems.push(`${where}: "type" must be ${READING_TYPES.join(', ')}`);
    if (!Number.isInteger(r?.minutes) || r.minutes <= 0) problems.push(`${where}: "minutes" must be a whole number above 0`);
  });
  return problems;
}

/**
 * The content standard for a challenge (docs/creating-challenges.md#checklist): a description that
 * teaches, enough hidden tests to catch edge cases, and hints to get unstuck.
 */
export function contentWarnings(c: Challenge): string[] {
  const warnings: string[] = [];
  const words = c.description.split(/\s+/).filter(Boolean).length;
  // The heading in English, or in a Portuguese description (with --lang=pt-br).
  const knowHeading = '(Things to know|Bom saber|Coisas para saber|O que você precisa saber)';
  if (!new RegExp(`^\\*\\*${knowHeading}\\*\\*|^#+\\s*${knowHeading}`, 'im').test(c.description)) {
    warnings.push('description.md has no "Things to know" section about the Java features involved');
  }
  if (words < 40) {
    warnings.push(`description.md is very short (${words} words)`);
  }
  // A program that reads no input (like Hello, World!) can't have meaningful hidden tests.
  const readsInput = c.tests.some((t) => t.input.trim() !== '' || t.generate);
  const hidden = c.tests.filter((t) => t.hidden).length;
  if (readsInput && hidden < 3) {
    warnings.push(`only ${hidden} hidden test${hidden === 1 ? '' : 's'} (add edge cases: 3 or more)`);
  }
  if (readsInput && c.tests.length - hidden < 2) {
    warnings.push('fewer than 2 visible tests (the panel shows them as examples)');
  }
  if (c.hints.length < 2) {
    warnings.push(`only ${c.hints.length} hint${c.hints.length === 1 ? '' : 's'} (2 to 4)`);
  }
  return warnings;
}

export async function validateChallenges(roots: string[], opts: ValidateOptions = {}): Promise<ValidationReport> {
  // A teacher's subject folder: validate its content too, with its subject (or units) registered for this run.
  const subjectDirs = roots.flatMap(findSubjectDirs);
  const before = allSubjects();
  const known = new Set(before.flatMap((s) => [s.dir, ...s.extensionDirs]).map((d) => path.resolve(d)));
  const added = addTeacherSubjects(before, subjectDirs.filter((d) => !known.has(path.resolve(d))));
  setSubjects(added.subjects);
  try {
    const contentRoots = subjectDirs.flatMap((d) => SUBJECT_CONTENT_FOLDERS.map((f) => path.join(d, f))).filter((d) => fs.existsSync(d));
    const report = await validateRoots([...roots, ...contentRoots], opts);
    return { ...report, loadErrors: [...added.errors, ...report.loadErrors] };
  } finally {
    setSubjects(before);
  }
}

async function validateRoots(roots: string[], opts: ValidateOptions): Promise<ValidationReport> {
  const practice = loadChallenges(roots);
  // Private questions live in folders next to an exam.json; validate them too, plus the exam files themselves.
  const examDirs = findExamDirs(roots);
  const questions = examDirs.length ? loadChallenges(examDirs) : { challenges: [], errors: [] };
  const challenges = [...practice.challenges, ...questions.challenges];
  const references = opts.referenceRoots?.length ? loadChallenges(opts.referenceRoots).challenges : [];
  // Quizzes: practice ones in the roots, and private ones inside exam folders.
  const quizDirs = [...findQuizDirs(roots), ...findQuizDirs(examDirs)];
  const quizLoad = loadQuizzes([...roots, ...examDirs]);
  const referenceQuizzes = opts.referenceRoots?.length ? loadQuizzes(opts.referenceRoots).quizzes : [];
  const errors = [
    ...practice.errors,
    ...questions.errors,
    ...quizLoad.errors,
    ...loadExams(roots, [...references, ...practice.challenges], [...referenceQuizzes, ...loadQuizzes(roots).quizzes]).errors,
    ...examDirs.flatMap(examSubjectProblems),
  ];
  const javacVersion = await javacMajorVersion(opts.javaHome);
  const counters = { checked: 0, skipped: 0 };
  const finish = (report: ChallengeReport, dir: string): ChallengeReport => {
    for (const lang of opts.languages ?? []) {
      report.warnings = [...(report.warnings ?? []), ...translationProblems(dir, lang).map((p) => `${lang}: ${p}`)];
    }
    if (opts.strict && report.warnings?.length) {
      report.ok = false;
    }
    return report;
  };
  const tasks: (() => Promise<ChallengeReport>)[] = [];
  for (const c of challenges) {
    tasks.push(async () => finish(await validateOne(c, javacVersion, opts, counters), c.dir));
  }
  const broken = new Set(quizLoad.errors.map((e) => e.slice(0, e.indexOf(': '))));
  for (const dir of quizDirs.filter((d) => !broken.has(d))) {
    tasks.push(async () => finish(await validateQuiz(dir, javacVersion, opts, counters), dir));
  }
  // Notebook lessons: their cells must run, and their challenge cells must name a Java challenge.
  const known = new Map([...challenges, ...references].map((c) => [c.id, c.language]));
  const byId = new Map([...references, ...challenges].map((c) => [c.id, c]));
  const tools = { javaHome: opts.javaHome, cCompiler: opts.cCompiler, cPortableDirs: opts.cPortableDirs, dotnet: opts.dotnet };
  for (const dir of findLessonDirs(roots)) {
    tasks.push(async () => {
      const report = validateLesson(dir);
      // The challenges a lesson lists (shown right after it) must exist, in the lesson's unit.
      // validateLesson already reports a lesson.json that doesn't parse; here it only means nothing to cross-check.
      let meta: { challenges?: unknown; topic?: string } = {};
      try {
        meta = JSON.parse(fs.readFileSync(path.join(dir, 'lesson.json'), 'utf8'));
      } catch {
        meta = {};
      }
      for (const id of Array.isArray(meta.challenges) ? (meta.challenges as string[]) : []) {
        const c = byId.get(id);
        if (!c) {
          report.problems.push(`lesson.json lists a challenge that doesn't exist: "${id}"`);
        } else if (c.topic !== meta.topic) {
          report.problems.push(`lesson.json lists "${id}", which is in the unit "${c.topic}", not "${meta.topic}"`);
        }
      }
      report.ok = report.problems.length === 0;
      const notebooks = lessonNotebooks(dir);
      if (notebooks.length) {
        const checked = await notebookProblems(dir, javacVersion, (id) => known.get(id), tools, runSlot);
        report.problems.push(...checked.problems);
        report.ok = report.problems.length === 0;
        report.solutions = checked.cellsRun;
        counters.checked += checked.cellsRun;
      }
      for (const lang of opts.languages ?? []) {
        if (notebooks.some((f) => path.basename(f) === 'lesson.ipynb') && !notebooks.some((f) => path.basename(f) === `lesson.${lang}.ipynb`)) {
          report.warnings = [...(report.warnings ?? []), `${lang}: the lesson has a notebook but no lesson.${lang}.ipynb`];
        }
      }
      return finish(report, dir);
    });
  }
  // Many items are checked at once, so a notebook's cells and a challenge's solutions overlap with other
  // items; the gate keeps the compilers and programs actually running to `jobs`. Each one compiles in its
  // own temporary folder, and the reports keep the original order.
  const shard = opts.shard;
  const mine = shard ? tasks.filter((_, i) => i % shard.count === shard.index - 1) : tasks;
  const jobs = opts.jobs ?? defaultJobs();
  const previous = runSlot;
  runSlot = limiter(jobs);
  let reports: ChallengeReport[];
  try {
    reports = await inOrder(mine, jobs * 3, (report) => opts.onChallenge?.(report));
  } finally {
    runSlot = previous;
  }
  return { javacVersion, loadErrors: errors, challenges: reports, checkedSolutions: counters.checked, skippedSolutions: counters.skipped };
}

export function formatReport(report: ValidationReport, generate = false): string[] {
  const lines = [`Using javac ${report.javacVersion ?? '(not found)'}`, ''];
  report.loadErrors.forEach((e) => lines.push(`✗ ${e}`));
  for (const c of report.challenges) {
    const summary = c.kind === 'quiz'
      ? `quiz, ${c.tests} questions, ${c.solutions} code snippet${c.solutions === 1 ? '' : 's'} run`
      : c.kind === 'lesson'
        ? `lesson, ${c.tests} words${c.solutions ? `, ${c.solutions} notebook cell${c.solutions === 1 ? '' : 's'} run` : ''}`
        : `${c.tests} tests × ${c.solutions} solution${c.solutions === 1 ? '' : 's'}`;
    const warn = (c.warnings ?? []).map((w) => `\n  ⚠ ${w}`).join('');
    lines.push(c.problems.length ? `✗ ${c.id}\n  ${c.problems.join('\n  ')}${warn}` : `${c.ok ? '✓' : '✗'} ${c.id} (${summary})${generate ? ', outputs written' : ''}${warn}`);
  }
  const ok = report.challenges.filter((c) => c.ok).length;
  const quizzes = report.challenges.filter((c) => c.kind === 'quiz').length;
  const lessons = report.challenges.filter((c) => c.kind === 'lesson').length;
  const what = ['challenges', quizzes ? 'quizzes' : '', lessons ? 'lessons' : ''].filter(Boolean);
  const kinds = what.length > 1 ? `${what.slice(0, -1).join(', ')} and ${what[what.length - 1]}` : what[0];
  lines.push('', `${ok}/${report.challenges.length} ${kinds} OK (${report.checkedSolutions} solutions${quizzes ? ' and snippets' : ''} checked)`);
  const warned = report.challenges.filter((c) => c.warnings?.length).length;
  if (warned) {
    lines.push(`⚠ ${warned} challenge(s) don't meet the content standard yet (see the ⚠ lines).`);
  }
  if (report.skippedSolutions) {
    lines.push(`⚠ Skipped ${report.skippedSolutions} modern solution(s): they need JDK 25+ (found ${report.javacVersion ?? 'none'}). Only *.classic.java files were checked.`);
  }
  return lines;
}

export function reportPassed(report: ValidationReport): boolean {
  return report.loadErrors.length === 0 && report.challenges.every((c) => c.ok);
}

/**
 * What a challenge, quiz or exam folder is missing in `lang`: the translated description, title,
 * hints, rule messages, and quiz texts. Counts must match the original so nothing is left untranslated.
 */
export function translationProblems(dir: string, lang: string): string[] {
  const problems: string[] = [];
  const read = (file: string) => JSON.parse(fs.readFileSync(path.join(dir, file), 'utf8'));
  const count = (a: unknown) => (Array.isArray(a) ? a.length : 0);
  if (fs.existsSync(path.join(dir, 'challenge.json'))) {
    const meta = read('challenge.json');
    const t = meta.translations?.[lang] ?? {};
    if (!fs.existsSync(path.join(dir, `description.${lang}.md`))) problems.push(`no description.${lang}.md`);
    if (!t.title) problems.push(`no ${lang} title`);
    if (count(meta.hints) && count(t.hints) !== count(meta.hints)) problems.push(`${count(t.hints)} of ${count(meta.hints)} hints translated`);
    (Array.isArray(meta.bonus) ? meta.bonus : []).forEach((b: Record<string, unknown>, i: number) => {
      const tb = t.bonus?.[i] ?? {};
      for (const field of ['title', 'description', 'hint'] as const) {
        if (b[field] && !tb[field]) problems.push(`bonus "${b.id}": no ${lang} ${field}`);
      }
      for (const rules of ['mustContain', 'mustNotContain'] as const) {
        if (count(b[rules]) && count(tb[rules]) !== count(b[rules])) problems.push(`bonus "${b.id}": ${count(tb[rules])} of ${count(b[rules])} ${rules} messages translated`);
      }
    });
    for (const rules of ['mustContain', 'mustNotContain'] as const) {
      if (count(meta[rules]) && count(t[rules]) !== count(meta[rules])) problems.push(`${count(t[rules])} of ${count(meta[rules])} ${rules} messages translated`);
    }
  } else if (fs.existsSync(path.join(dir, 'quiz.json'))) {
    const meta = read('quiz.json');
    const t = meta.translations?.[lang] ?? {};
    if (!t.title) problems.push(`no ${lang} title`);
    if (meta.description && !t.description) problems.push(`no ${lang} description`);
    (meta.questions as Record<string, unknown>[]).forEach((q, i) => {
      const tq = t.questions?.[i] ?? {};
      if (q.prompt && !tq.prompt) problems.push(`question ${i + 1}: no ${lang} prompt`);
      if (q.explanation && !tq.explanation) problems.push(`question ${i + 1}: no ${lang} explanation`);
      if (q.type === 'choice' && count(tq.options) !== count(q.options)) problems.push(`question ${i + 1}: options not translated`);
    });
  } else if (fs.existsSync(path.join(dir, 'lesson.json'))) {
    const meta = read('lesson.json');
    if (!meta.translations?.[lang]?.title) problems.push(`no ${lang} title`);
    if (!fs.existsSync(path.join(dir, `lesson.${lang}.md`))) problems.push(`no lesson.${lang}.md`);
    const t = meta.translations?.[lang] ?? {};
    if (count(meta.objectives) && count(t.objectives) !== count(meta.objectives)) problems.push('objectives not translated');
    (Array.isArray(meta.readings) ? meta.readings : []).forEach((_r: unknown, i: number) => {
      if (!t.readings?.[i]?.lookFor) problems.push(`reading ${i + 1}: no ${lang} "lookFor"`);
    });
  } else if (fs.existsSync(path.join(dir, 'exam.json'))) {
    const meta = read('exam.json');
    if (!meta.translations?.[lang]?.title) problems.push(`no ${lang} title`);
  }
  return problems;
}
