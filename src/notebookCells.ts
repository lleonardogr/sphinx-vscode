// Notebook lessons without the vscode API: how a cell becomes a program, which cells answer challenges, and the
// validator's checks. notebook.ts runs the cells inside VS Code.
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { C_HEADERS, isWholeProgram, quizProgram } from './quizzes';
import { RunOutcome, RunRequest, runChallengeCode } from './runner';

const CHALLENGE_MARK = /^\s*\/\/\s*sphinx:\s*challenge\s+([\w-]+)/;
const SHARED_MARK = /^\s*\/\/\s*(shared|compartilhado)\b/i;

/** The languages notebook cells can be written in. */
export type CellLanguage = 'java' | 'c' | 'csharp';

/** How long a plain cell may run: longer than a test, since cells time experiments. */
export const CELL_TIME_LIMIT_MS = 20000;

/** The challenge a cell answers, from its first line ("// sphinx: challenge <id>"). */
export function cellChallenge(code: string): string | undefined {
  return CHALLENGE_MARK.exec(code.split('\n')[0] ?? '')?.[1];
}

/** True for a cell whose first line is "// shared": its methods and records are available to the cells below. */
export function isSharedCell(code: string): boolean {
  return SHARED_MARK.test(code.split('\n')[0] ?? '');
}

/**
 * The program a plain cell runs: the shared cells above it, then the cell, wrapped in void main() when it is only
 * statements. Also the line where the cell's own code starts in it (1-based), to map compiler errors back.
 */
export function cellProgram(shared: string[], code: string, isShared = isSharedCell(code), lang: CellLanguage = 'java'): { source: string; firstLine: number } {
  const prefix = shared.length ? `${shared.join('\n\n')}\n\n` : '';
  if (lang === 'csharp') {
    // C#: types (classes, records…) must come after every top-level statement, and local functions count as
    // statements. So the shared cells' functions go first, then the cell (its statements, then its own types), then
    // the shared cells' types. A cell needn't use every shared function, so "declared but never used" (CS8321) is
    // off for those. A shared cell on its own gets a do-nothing statement, so the file still has an entry point.
    const parts = shared.map(splitCSharpTypes);
    const functions = parts.map(([f]) => f.trim()).filter(Boolean);
    const types = parts.map(([, t]) => t.trim()).filter(Boolean);
    // using directives must open the file: the cell's leading ones (and the shared cells') move to the top, and
    // blank lines keep the cell's own line numbers.
    const usings: string[] = [];
    const lift = (text: string) => {
      const lines = text.split('\n');
      for (let i = 0; i < lines.length && (/^\s*using\s+[\w.=\s]+;\s*$/.test(lines[i]) || !lines[i].trim() || /^\s*\/\//.test(lines[i])); i++) {
        if (/^\s*using\s/.test(lines[i])) {
          usings.push(lines[i].trim());
          lines[i] = '';
        }
      }
      return lines.join('\n');
    };
    const ownCode = lift(code);
    const sharedFunctions = functions.map(lift);
    const top = usings.length ? `${[...new Set(usings)].join('\n')}\n` : '';
    const head = top + (sharedFunctions.length ? `#pragma warning disable CS8321\n${sharedFunctions.join('\n\n')}\n#pragma warning restore CS8321\n` : '') + (isShared ? '_ = 0;\n' : '');
    const quietOwn = isShared ? '#pragma warning disable CS8321\n' : '';
    const tail = types.length ? `\n${types.join('\n\n')}\n` : '';
    return { source: `${head}${quietOwn}${ownCode.replace(/\n$/, '')}\n${tail}`, firstLine: (head + quietOwn).split('\n').length };
  }
  if (lang === 'c') {
    // C: the usual headers, the shared definitions, then the cell (in int main(void) when it is only statements).
    const head = C_HEADERS + prefix;
    const lines = head.split('\n').length - 1;
    if (isShared) {
      return { source: `${head}${code}\n\nint main(void) {\n    return 0;\n}\n`, firstLine: lines + 1 };
    }
    if (isWholeProgram(code, 'c')) {
      return { source: `${head}${code.endsWith('\n') ? code : `${code}\n`}`, firstLine: lines + 1 };
    }
    const body = code.replace(/\n$/, '').split('\n').map((l) => `    ${l}`).join('\n');
    return { source: `${head}int main(void) {\n${body}\n    return 0;\n}\n`, firstLine: lines + 2 };
  }
  const before = prefix.split('\n').length - 1;
  if (isShared) {
    return { source: `${prefix}${code}\n\nvoid main() {\n}\n`, firstLine: before + 1 };
  }
  const whole = isWholeProgram(code);
  return { source: prefix + quizProgram(code), firstLine: before + (whole ? 1 : 2) };
}

/** The first type declaration at the start of a line (class, struct, record, interface or enum, with modifiers). */
const CSHARP_TYPE = /^(?:(?:public|internal|static|abstract|sealed|partial|file|readonly)\s+)*(?:class|struct|record|interface|enum)\s+[A-Za-z_]/m;

/**
 * C# code split in two: what comes before its first type declaration (statements and local functions), and the
 * types from there on, together with the comment lines right above the first one.
 */
export function splitCSharpTypes(code: string): [string, string] {
  const found = CSHARP_TYPE.exec(code);
  if (!found) {
    return [code, ''];
  }
  const lines = code.slice(0, found.index).split('\n');
  lines.pop();   // the empty piece before the type's own line
  while (lines.length && /^\s*\/\//.test(lines[lines.length - 1])) {
    lines.pop();
  }
  const cut = lines.reduce((n, l) => n + l.length + 1, 0);
  return [code.slice(0, cut), code.slice(cut)];
}

/** A cell or notebook language id (VS Code's "java", "c", "csharp"; Jupyter's "C#" too), or undefined. */
export function cellLanguageId(id: unknown): CellLanguage | undefined {
  const v = typeof id === 'string' ? id.toLowerCase() : '';
  return v === 'c' ? 'c' : v === 'csharp' || v === 'c#' ? 'csharp' : v === 'java' ? 'java' : undefined;
}

/** Runs `source` as Main.java (main.c, Main.cs) in a temp folder. */
export async function runCellSource(source: string, request: Omit<RunRequest, 'file'>, lang: CellLanguage = 'java'): Promise<RunOutcome> {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sphinx-cell-'));
  try {
    const file = path.join(dir, lang === 'c' ? 'main.c' : lang === 'csharp' ? 'Main.cs' : 'Main.java');
    fs.writeFileSync(file, source);
    return await runChallengeCode({ ...request, file });
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

export interface NotebookCell {
  kind: 'code' | 'markdown';
  source: string;
  /** For code cells: the cell's language, or the notebook's. */
  language: CellLanguage;
  /** For an exercise cell: the answer, kept in the cell's metadata (sphinx.solution) for the validator. */
  solution?: string;
}

/** The cells of an .ipynb file. Throws on a file that isn't a notebook. */
export function readNotebook(file: string): NotebookCell[] {
  const nb = JSON.parse(fs.readFileSync(file, 'utf8'));
  if (!Array.isArray(nb?.cells)) {
    throw new Error(`${path.basename(file)} is not a notebook: it has no "cells"`);
  }
  const notebookLanguage = cellLanguageId(nb.metadata?.language_info?.name) ?? 'java';
  nb.cells.forEach((c: { source?: unknown }, i: number) => {
    const ok = typeof c?.source === 'string' || (Array.isArray(c?.source) && c.source.every((line: unknown) => typeof line === 'string'));
    if (!ok) {
      throw new Error(`${path.basename(file)}, cell ${i + 1}: "source" must be text or a list of lines`);
    }
  });
  return nb.cells.map((c: { cell_type?: string; source?: string | string[]; metadata?: { vscode?: { languageId?: string }; sphinx?: { solution?: unknown } } }) => ({
    kind: c.cell_type === 'code' ? 'code' : 'markdown',
    source: Array.isArray(c.source) ? c.source.join('') : (c.source ?? ''),
    language: cellLanguageId(c.metadata?.vscode?.languageId) ?? notebookLanguage,
    ...(typeof c.metadata?.sphinx?.solution === 'string' ? { solution: c.metadata.sphinx.solution } : {}),
  }));
}

/** The lesson's notebooks: lesson.ipynb and its translations, such as lesson.pt-br.ipynb. */
export function lessonNotebooks(dir: string): string[] {
  return fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => /^lesson(\.[\w-]+)?\.ipynb$/.test(f)).sort().map((f) => path.join(dir, f)) : [];
}

/**
 * Checks a lesson's notebooks: every plain cell compiles (C without warnings) and runs without crashing (Java with
 * JDK 25 or newer), every exercise's answer passes its own checks (prints ✓ and no ✗), and every challenge cell names
 * a challenge in the cell's language. Returns the problems and how many cells ran.
 */
export async function notebookProblems(
  dir: string,
  javacVersion: number | undefined,
  challengeLanguage: (id: string) => string | undefined,
  tools: Pick<RunRequest, 'javaHome' | 'cCompiler' | 'cPortableDirs'> = {},
  slot: <T>(fn: () => Promise<T>) => Promise<T> = (fn) => fn(),
): Promise<{ problems: string[]; cellsRun: number }> {
  // Every cell is its own program, so all of them start at once and `slot` (the validator's gate) decides how
  // many really run; each cell's problems keep their place in the report.
  const ordered: string[][] = [];
  const pending: Promise<void>[] = [];
  let cellsRun = 0;
  const run = (source: string, language: CellLanguage, check: (outcome: RunOutcome) => string | undefined) => {
    const out: string[] = [];
    ordered.push(out);
    pending.push(
      slot(() => runCellSource(source, { tests: [{ input: '', output: '' }], timeLimitMs: CELL_TIME_LIMIT_MS, ...tools }, language)).then((outcome) => {
        cellsRun++;
        const problem = check(outcome);
        if (problem) {
          out.push(problem);
        }
      }),
    );
  };
  for (const file of lessonNotebooks(dir)) {
    const name = path.basename(file);
    let cells: NotebookCell[];
    try {
      cells = readNotebook(file);
    } catch (e) {
      ordered.push([(e as Error).message]);
      continue;
    }
    const shared: Record<CellLanguage, string[]> = { java: [], c: [], csharp: [] };
    for (const [i, cell] of cells.entries()) {
      if (cell.kind !== 'code') {
        continue;
      }
      const where = `${name}, cell ${i + 1}`;
      const challengeId = cellChallenge(cell.source);
      if (challengeId) {
        const language = challengeLanguage(challengeId);
        if (!language) {
          ordered.push([`${where}: no challenge called "${challengeId}"`]);
        } else if (language !== cell.language) {
          ordered.push([`${where}: "${challengeId}" is a ${language} challenge, but the cell is ${cell.language}`]);
        }
        continue;
      }
      const isShared = isSharedCell(cell.source);
      const runnable = cell.language !== 'java' || (javacVersion ?? 0) >= 25;
      if (runnable) {
        const { source } = cellProgram(shared[cell.language], cell.source, isShared, cell.language);
        run(source, cell.language, (outcome) => {
          if (outcome.kind === 'compileError') {
            return `${where} does not compile:\n${outcome.raw}`;
          } else if (outcome.kind !== 'tests') {
            return `${where}: ${outcome.kind === 'toolMissing' ? outcome.message : outcome.messages.join('; ')}`;
          } else if (outcome.warnings?.length && cell.solution === undefined) {
            // An exercise's starter is incomplete on purpose (unused parameters...); its answer must have no warnings.
            return `${where} compiles with warnings:\n${outcome.warnings.map((w) => `  - line ${w.line}: ${w.message}`).join('\n')}`;
          } else if (outcome.results[0].timedOut) {
            return `${where} runs for more than ${CELL_TIME_LIMIT_MS / 1000} seconds`;
          } else if (outcome.results[0].exitCode !== 0) {
            return `${where} crashes:\n${outcome.results[0].stderr}`;
          }
          return undefined;
        });
      }
      if (cell.solution !== undefined && runnable) {
        const { source } = cellProgram(shared[cell.language], cell.solution, false, cell.language);
        run(source, cell.language, (outcome) => {
          const printed = outcome.kind === 'tests' ? outcome.results[0].actual : '';
          if (outcome.kind !== 'tests' || outcome.results[0].exitCode !== 0 || outcome.results[0].timedOut || outcome.warnings?.length) {
            return `${where}: the exercise's answer doesn't run cleanly${outcome.kind === 'compileError' ? `:\n${outcome.raw}` : ''}`;
          } else if (!printed.includes('✓') || printed.includes('✗')) {
            return `${where}: the exercise's answer fails its checks:\n${printed}`;
          }
          return undefined;
        });
      }
      if (isShared) {
        shared[cell.language].push(cell.source);
      }
    }
  }
  await Promise.all(pending);
  return { problems: ordered.flat(), cellsRun };
}
