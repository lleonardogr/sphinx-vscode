import { strict as assert } from 'assert';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import * as vscode from 'vscode';
import type { SphinxApi } from '../../extension';
import type { ClassReport } from '../../classResults';
import { migrateOldStorage, migrateSphynxState } from '../../extension';
import { javacMajorVersion } from '../../runner';
import { extractZip, findImportables, findSolutions } from '../../importCore';
import { validateChallenges } from '../../validator';
import { findSubject } from '../../subjects';
import { findCCompiler } from '../../cRunner';
import { MIN_DOTNET_MAJOR, findDotnet } from '../../csRunner';
import { writeChallengeTemplate } from '../../authoring';
import { ProgramTerminal } from '../../terminalRunner';
import { dialogs, test, waitFor } from './harness';

const ROOT = path.resolve(__dirname, '..', '..', '..');
let api: SphinxApi;

const challenge = (id: string) => {
  const c = api.challenges().find((x) => x.id === id);
  assert.ok(c, `challenge ${id} not found`);
  return c;
};
const read = (file: string) => fs.readFileSync(file, 'utf8');
const isStarter = (id: string) => {
  const c = challenge(id);
  return [c.starterCode, c.starterCodeClassic].includes(read(api.codePath(c)));
};
const solution = (id: string) => read(path.join(ROOT, 'challenges', id, 'Solution.java'));
/** Opens a challenge, replaces its code and submits it. */
async function submit(id: string, code: string): Promise<void> {
  await vscode.commands.executeCommand('sphinx.open', id);
  fs.writeFileSync(api.codePath(challenge(id)), code);
  await vscode.commands.executeCommand('sphinx.submit', id);
}

test('activates and registers every command it contributes', async () => {
  const ext = vscode.extensions.getExtension<SphinxApi>('lleonardogr.sphynx');
  assert.ok(ext, 'extension not found');
  api = await ext.activate();
  const contributed: { command: string }[] = ext.packageJSON.contributes.commands;
  const registered = new Set(await vscode.commands.getCommands(true));
  const missing = contributed.map((c) => c.command).filter((c) => !registered.has(c));
  assert.deepEqual(missing, []);
});

test('Java 25+ is available to the extension', async () => {
  const javaHome = vscode.workspace.getConfiguration('sphinx').get<string>('java.home') || undefined;
  const version = await javacMajorVersion(javaHome);
  assert.ok(version !== undefined && version >= 25, `found javac ${version} (sphinx.java.home: ${javaHome ?? 'not set'}); the built-in starters need JDK 25+`);
});

test('loads the built-in challenges, quizzes, lessons and exams', () => {
  assert.equal(api.challenges().filter((c) => !c.dir.includes(`${path.sep}subjects${path.sep}`)).length, 101);
  assert.equal(api.challenges().length, 297);
  assert.equal(api.quizzes().length, 44);
  assert.equal(api.lessons().length, 130);
  assert.deepEqual(api.exams().map((e) => e.id).sort(), ['c-exam-1', 'c-final-exam', 'cs-exam-1', 'cs-final-exam', 'exam-1', 'exam-2', 'final-exam', 'sample-exam']);
  assert.deepEqual(api.exams().filter((e) => e.subject === 'c').map((e) => e.id).sort(), ['c-exam-1', 'c-final-exam']);
  assert.deepEqual(api.exams().filter((e) => e.subject === 'cs').map((e) => e.id).sort(), ['cs-exam-1', 'cs-final-exam']);
});

test('opening a challenge creates Main.java with the starter code, beside the description', async () => {
  await vscode.commands.executeCommand('sphinx.open', 'fizzbuzz');
  assert.ok(fs.existsSync(api.codePath(challenge('fizzbuzz'))));
  assert.ok(isStarter('fizzbuzz'));
  const resume = api.tree.getChildren().find((n) => n.kind === 'resume');
  assert.ok(resume);
  assert.deepEqual(api.tree.getTreeItem(resume).command?.arguments, ['fizzbuzz']);
  const html = api.panelHtml() ?? '';
  assert.match(html, /data-view="predict"/);
  assert.match(html, /data-view="lab"/);
  const publicOutputs = JSON.parse(html.match(/id="prediction-outputs">([^<]*)<\/script>/)![1]);
  assert.deepEqual(publicOutputs, challenge('fizzbuzz').tests.filter((test) => !test.hidden).map((test) => test.output));
  // The description on the left, the code on the right: two editor groups.
  const layout = vscode.window.tabGroups.all.map((g) => `${g.viewColumn}:${g.tabs.map((t) => t.label).join(',')}`);
  const groupOf = (match: (t: vscode.Tab) => boolean) => vscode.window.tabGroups.all.find((g) => g.tabs.some(match))?.viewColumn;
  const descriptionColumn = groupOf((t) => t.input instanceof vscode.TabInputWebview);
  const codeColumn = groupOf((t) => t.input instanceof vscode.TabInputText && t.input.uri.fsPath === api.codePath(challenge('fizzbuzz')));
  assert.ok(descriptionColumn && codeColumn && descriptionColumn !== codeColumn, `the description and the code share a column: ${layout.join(' | ')}`);

  // Cursor has been seen to open the code as a tab next to the description: Sphinx moves it to its own column.
  await vscode.commands.executeCommand('workbench.action.joinAllGroups');
  assert.equal(vscode.window.tabGroups.all.length, 1);
  await api.moveCodeBesideDescription(api.codePath(challenge('fizzbuzz')));
  const after = vscode.window.tabGroups.all.map((g) => `${g.viewColumn}:${g.tabs.map((t) => t.label).join(',')}`);
  assert.deepEqual(after, ['1:FizzBuzz', '2:Main.java']);
});

test('submitting a correct solution solves the challenge', async () => {
  await submit('fizzbuzz', solution('fizzbuzz'));
  assert.equal(api.progress.isSolved('fizzbuzz'), true);
  assert.equal(api.progress.get('fizzbuzz')?.attempts, 1);
});

test('submitting a wrong solution counts an attempt without solving it', async () => {
  await submit('factorial', challenge('factorial').starterCode);
  assert.equal(api.progress.get('factorial')?.status, 'attempted');
});

test('Reset Challenge brings back the starter code and clears its progress, unless cancelled', async () => {
  fs.writeFileSync(api.codePath(challenge('fizzbuzz')), '// my own work\n');
  dialogs.answer = () => undefined;
  await vscode.commands.executeCommand('sphinx.resetChallenge', 'fizzbuzz');
  assert.equal(read(api.codePath(challenge('fizzbuzz'))), '// my own work\n', 'cancel must change nothing');
  assert.equal(api.progress.isSolved('fizzbuzz'), true);

  dialogs.answer = (_m, buttons) => buttons.find((b) => b === 'Reset Challenge');
  await vscode.commands.executeCommand('sphinx.resetChallenge', 'fizzbuzz');
  assert.ok(isStarter('fizzbuzz'));
  assert.equal(api.progress.get('fizzbuzz'), undefined);
  assert.equal(api.progress.get('factorial')?.status, 'attempted', 'other challenges keep their progress');
});

test('Reset Quiz Score clears only that quiz', async () => {
  await api.quizProgress.record('loops-quiz', 6, 8);
  await api.quizProgress.record('strings-quiz', 8, 8);
  dialogs.answer = (_m, buttons) => buttons.find((b) => b === 'Reset Quiz');
  await vscode.commands.executeCommand('sphinx.resetQuiz', 'loops-quiz');
  assert.equal(api.quizProgress.get('loops-quiz'), undefined);
  assert.equal(api.quizProgress.get('strings-quiz')?.best, 8);
});

test('Reset All Challenges: progress only keeps the code, progress and code restores the starters', async () => {
  await submit('hello-world', solution('hello-world'));
  fs.writeFileSync(api.codePath(challenge('fizzbuzz')), '// kept\n');

  dialogs.answer = (_m, buttons) => buttons.find((b) => b === 'Progress Only');
  await vscode.commands.executeCommand('sphinx.resetAllChallenges');
  assert.equal(api.progress.solvedCount(api.challenges().map((c) => c.id)), 0);
  assert.equal(api.quizProgress.get('strings-quiz'), undefined);
  assert.equal(read(api.codePath(challenge('fizzbuzz'))), '// kept\n');

  dialogs.answer = (_m, buttons) => buttons.find((b) => b === 'Progress and Code');
  await vscode.commands.executeCommand('sphinx.resetAllChallenges');
  assert.ok(isStarter('fizzbuzz'));
  assert.ok(isStarter('hello-world'));
  assert.equal(fs.existsSync(api.codePath(challenge('array-sum'))), false, 'challenges never opened are not created');
});

test('the sidebar groups by learning path, difficulty and progress', async () => {
  await submit('hello-world', solution('hello-world'));
  const labels = () => api.tree.getChildren().map((n) => String(api.tree.getTreeItem(n as never).label));
  try {
    api.tree.mode = 'path';
    assert.ok(labels().includes('1 · Basics'));
    assert.ok(labels().includes('11 · Lambdas & Streams'));
    // Java units open with a quick guide: one short lesson with one reading (or two).
    const basics = api.tree.getChildren().find((n) => String(api.tree.getTreeItem(n as never).label) === '1 · Basics');
    const [guide, first] = api.tree.getChildren(basics);
    assert.equal(String(api.tree.getTreeItem(guide as never).label), 'Variables and Output');
    assert.equal(String(api.tree.getTreeItem(guide as never).description), 'Lesson · 1 min · 1 reading');
    assert.equal(String(api.tree.getTreeItem(first as never).label), 'Hello, World!');
    api.tree.mode = 'difficulty';
    assert.ok(['Easy', 'Medium', 'Hard'].every((d) => labels().includes(d)), labels().join(', '));
    api.tree.mode = 'progress';
    assert.ok(labels().some((l) => /Solved/.test(l)), labels().join(', '));
  } finally {
    api.tree.mode = 'path';
  }
});

test('C Programming: a programming subject whose challenges are in C, unit by unit', async () => {
  const label = (n: unknown) => String(api.tree.getTreeItem(n as never).label);
  await vscode.commands.executeCommand('sphinx.switchSubject', 'c');
  try {
    assert.equal(api.tree.subject, 'c');
    // Each unit: its quick guide, its challenges and its quiz.
    const units: [string, string[]][] = [
      ['1 · From Java to C', ['Input, output and types in C', 'Receipt Line', 'Arithmetic and control flow in C', 'Character Codes', 'Odometer', 'Day of the Year', 'Command-Line Calculator', 'From Java to C Quiz']],
      ['2 · Functions', ['Function signatures and arguments', 'Dice Roller', 'Luhn Check', 'State and function composition', 'Month Calendar', 'Change Making', 'Expression Evaluator', 'Functions in C Quiz']],
      ['3 · Arrays', ['Fixed-size arrays', 'Histogram', 'Sieve of Eratosthenes', 'Ring Buffer', 'Grids and large arrays', 'Game of Life', 'Big Factorial', 'Arrays in C Quiz']],
      ['4 · Strings', ['Character buffers', 'Word Stats', 'Vigenère Cipher', 'Editing and parsing lines', 'Label Printer', 'CSV Fields', 'Word Wrap', 'Strings in C Quiz', 'Inventory Report']],
      ['5 · Pointers', ['Changing values through pointers', 'Sort Three', 'Stats Through Pointers', 'Traversing buffers with pointers', 'Reverse Words', 'Find Every Match', 'Multi-Key Sort', 'Pointers Quiz']],
      ['6 · Dynamic Memory', ['Growing a buffer', 'Unknown Count', 'Longest Line', 'Ownership and allocation lifetime', 'Pascal\'s Triangle', 'Matrix Multiply', 'Dynamic Memory Quiz']],
      ['7 · Structs', ['Struct values and functions', 'Fractions', 'Collections of structs', 'Student Records', 'Bank Ledger', 'Point in Polygon', 'Structs Quiz']],
      ['8 · Bits and Bytes in C', ['Bit operations in C', 'Count the Bits', 'Packed fields and byte layouts', 'RGB565 Colors', 'Float Anatomy', 'CRC-32', 'Bits and Bytes in C Quiz']],
      ['9 · Linked Data Structures', ['Nodes and list traversal', 'RPN Calculator', 'Inserting and removing nodes', 'Printer Queue', 'Undo and Redo', 'BST Word Counter', 'Linked Data Structures Quiz', 'Line Editor']],
    ];
    // Only the C exams are listed under C, and the C quizzes' "what does this print?" snippets are C.
    const examsRoot = api.tree.getChildren().find((n) => (n as { kind: string }).kind === 'examsRoot');
    assert.deepEqual(api.tree.getChildren(examsRoot).map(label), ['C Exam 1: Foundations', 'C Final Exam']);
    const examQuiz = api.exams().find((e) => e.id === 'c-exam-1')!.questions.find((q) => q.kind === 'quiz');
    const cQuizzes = [api.quizzes().find((q) => q.id === 'from-java-to-c-quiz')!, examQuiz?.kind === 'quiz' ? examQuiz.quiz : undefined];
    assert.ok(cQuizzes.every(Boolean), 'both quizzes load');
    for (const q of cQuizzes.flatMap((quiz) => quiz!.questions)) {
      assert.ok(q.type !== 'output' || q.language === 'c', JSON.stringify(q));
    }
    const groups = api.tree.getChildren().filter((n) => (n as { kind: string }).kind === 'group');
    assert.deepEqual(groups.map(label), units.map(([name]) => name));
    for (const [i, [name, items]] of units.entries()) {
      assert.deepEqual(api.tree.getChildren(groups[i]).map(label), items, name);
    }
    for (const c of api.challenges().filter((x) => findSubject('c')!.units.some((u) => u.key === x.topic || u.key === x.unit))) {
      assert.equal(c.language, 'c', c.id);
    }
  } finally {
    await vscode.commands.executeCommand('sphinx.switchSubject', 'java');
  }
});

test('Data Structures & Algorithms: each unit has its guide, challenges and quiz, and big generated tests stay hidden', async () => {
  const label = (n: unknown) => String(api.tree.getTreeItem(n as never).label);
  await vscode.commands.executeCommand('sphinx.switchSubject', 'dsa');
  try {
    assert.equal(api.tree.subject, 'dsa');
    const groups = api.tree.getChildren().filter((n) => (n as { kind: string }).kind === 'group');
    const units: [string, string[]][] = [
      ['1 · Complexity & Searching', ['Sets and linear scans', 'Repeated Tickets', 'Rate Limiter', 'Searching for boundaries', 'Log Window', 'Truck Capacity', 'Complexity & Searching Quiz']],
      ['2 · Sorting', ['Sorting by merging', 'Merge Trace', 'Ranking Distance', 'Keys and specialized sorts', 'Exam Scores', 'Calendar Merge', 'Sorting Quiz']],
      ['3 · Stacks & Queues', ['Queues and monotonic stacks', 'Round-Robin Scheduler', 'Warmer Days', 'Sliding windows and expression stacks', 'Peak Load', 'Calculator', 'Stacks & Queues Quiz']],
      ['4 · Hash Tables', ['Keys, buckets and equality', 'Hash Table', 'Counting and prefix sums', 'Anagram Groups', 'Longest Streak', 'Budget Periods', 'Hash Tables Quiz', 'Server Log Report']],
      ['5 · Trees', ['Parent links and search trees', 'Org Chart', 'BST Builder', 'Traversals and prefix trees', 'Autocomplete', 'Folder Sizes', 'Trees Quiz']],
    ];
    assert.deepEqual(groups.map(label), units.map(([name]) => name));
    for (const [i, [name, items]] of units.entries()) {
      assert.deepEqual(api.tree.getChildren(groups[i]).map(label), items, name);
    }
    for (const id of ['repeated-tickets', 'log-window', 'truck-capacity', 'rate-limiter', 'exam-scores', 'calendar-merge', 'ranking-distance', 'warmer-days', 'peak-load', 'anagram-groups', 'longest-streak', 'budget-periods', 'hash-table', 'server-log-report', 'org-chart', 'autocomplete']) {
      const generated = challenge(id).tests.filter((t) => t.generate);
      assert.ok(generated.length >= 2 && generated.every((t) => t.hidden), id);
    }
  } finally {
    await vscode.commands.executeCommand('sphinx.switchSubject', 'java');
  }
});

test('CS Fundamentals: switch subject, lessons first, prerequisites shown, then back to Java', async () => {
  const label = (n: unknown) => String(api.tree.getTreeItem(n as never).label);
  await vscode.commands.executeCommand('sphinx.switchSubject', 'cs');
  try {
    assert.equal(api.tree.subject, 'cs');
    // Only the CS exams are listed under CS.
    const examsRoot = api.tree.getChildren().find((n) => (n as { kind: string }).kind === 'examsRoot');
    assert.ok(examsRoot, 'the CS exams are listed');
    assert.deepEqual(api.tree.getChildren(examsRoot).map(label), ['CS Exam 1: Data Representation', 'CS Final Exam']);
    const groups = api.tree.getChildren().filter((n) => (n as { kind: string }).kind === 'group');
    assert.deepEqual(groups.map(label), [
      '1 · How Computers Work',
      '2 · Number Systems',
      '3 · Bits and Bytes',
      '4 · Representing Numbers',
      '5 · Text, Images and Sound',
      '6 · Logic and Bitwise Operations',
      '7 · Algorithms and Complexity',
      '8 · Networks and the Internet',
    ]);
    for (const [i, group] of groups.entries()) {
      const kinds = api.tree.getChildren(group).map((n) => (n as { kind: string }).kind);
      const quiz = kinds.indexOf('quiz');
      assert.equal(kinds.slice(0, quiz).filter((k) => k === 'challenge').length, 4);
      assert.equal(kinds.slice(0, quiz).filter((k) => k === 'lesson').length, 2);
      assert.deepEqual(kinds.slice(quiz + 1), i === 3 || i === 7 ? ['challenge'] : []);
    }
    assert.equal(label(api.tree.getChildren(groups[3]).at(-1)), "Programmer's Calculator");
    assert.equal(label(api.tree.getChildren(groups[7]).at(-1)), 'Packet Inspector');
    const numberSystems = groups[1];
    const items = api.tree.getChildren(numberSystems);
    assert.deepEqual(items.map(label), [
      'Binary place value', 'Binary to Decimal', 'Decimal to Binary',
      'Hexadecimal and base conversion', 'Hex to Decimal', 'Base Converter', 'Number Systems Quiz',
    ]);
    await vscode.commands.executeCommand('sphinx.openLesson', 'place-value-and-binary');
    // Theory lessons open as notebooks, copied to the student's sphinx/notebooks folder with their diagrams.
    const notebook = vscode.window.activeNotebookEditor?.notebook;
    assert.ok(notebook?.uri.fsPath.endsWith(path.join('notebooks', 'place-value-and-binary', 'v2', 'lesson.ipynb')), `opened ${notebook?.uri.fsPath}`);
    assert.ok(fs.existsSync(path.join(path.dirname(notebook!.uri.fsPath), 'place-values.svg')), 'the diagram is copied next to it');
    const cells = notebook!.getCells();
    assert.ok(cells.some((c) => JSON.stringify(c.metadata).includes('"solution"')), 'with short exercises, their answers kept in the metadata');
    assert.ok(cells.some((c) => /## Practice[\s\S]*Decimal to Binary/.test(c.document.getText())), "ending with this lesson's practice");
    assert.ok(!cells.some((c) => c.document.getText().startsWith('// sphinx: challenge')), 'which the notebook no longer repeats');
    assert.ok(api.lessonProgress.isStarted('place-value-and-binary'));
    assert.ok(!api.lessonProgress.isRead('place-value-and-binary'));
    await vscode.commands.executeCommand('sphinx.finishNotebookLesson');
    assert.ok(api.lessonProgress.isRead('place-value-and-binary'));
    assert.equal((api.tree.getTreeItem(api.tree.getChildren(numberSystems)[0] as never).iconPath as vscode.ThemeIcon).id, 'pass-filled');
    // Prerequisites: in the description, and with progress in the tooltip.
    const b2d = api.tree.getTreeItem(items[1] as never);
    assert.equal(b2d.description, 'Easy · needs Loops');
    assert.match((b2d.tooltip as vscode.MarkdownString).value, /Needs:\n- Introduction to Programming \(Java\) · Loops \(\d+\/12 solved\)/);
  } finally {
    await vscode.commands.executeCommand('sphinx.switchSubject', 'java');
  }
  assert.ok(api.tree.getChildren().map(label).includes('1 · Basics'));
  assert.ok(api.tree.getChildren().map(label).includes('Exams'));
});

test('switching the language to Portuguese translates the content', async () => {
  const config = vscode.workspace.getConfiguration('sphinx');
  await config.update('language', 'pt-br', vscode.ConfigurationTarget.Global);
  try {
    await waitFor(() => challenge('password-checker').title === 'Verificador de senha', 'Portuguese titles');
    assert.equal(api.tree.getChildren().map((n) => String(api.tree.getTreeItem(n as never).label)).includes('1 · Fundamentos'), true);
  } finally {
    await config.update('language', 'en', vscode.ConfigurationTarget.Global);
    await waitFor(() => challenge('password-checker').title === 'Password Checker', 'English titles');
  }
});

test('an exam: start, submit a question, finish, and hand in a results file', async () => {
  const exam = api.exams().find((e) => e.id === 'exam-1')!;
  const question = exam.questions.find((q) => q.id === 'parking-fee')!;
  dialogs.inputBox = 'Test Student';
  dialogs.answer = (m, buttons) => (m.startsWith('Start') ? buttons[0] : undefined);
  await vscode.commands.executeCommand('sphinx.startExam', 'exam-1');
  assert.ok(api.examManager.state('exam-1'), 'the exam did not start');
  assert.equal(api.examManager.state('exam-1')?.student, 'Test Student');

  // Write the answer before the question opens: changing a file that is open in the editor
  // reloads it, which the closed exam would (rightly) block as a large paste.
  const answer = api.examManager.answerFile(exam, question);
  fs.mkdirSync(path.dirname(answer), { recursive: true });
  fs.writeFileSync(answer, read(path.join(ROOT, 'exams', 'exam-1', 'parking-fee', 'Solution.java')));
  await vscode.commands.executeCommand('sphinx.open', 'exam:exam-1:parking-fee');
  assert.doesNotMatch(api.panelHtml() ?? '', /data-view="predict"|id="prediction-outputs"/);
  // Exams confirm before using up one of the limited submissions.
  dialogs.answer = (m, buttons) => (m.startsWith('Submit your answer') ? buttons.find((b) => b === 'Submit') : undefined);
  await vscode.commands.executeCommand('sphinx.submit', 'exam:exam-1:parking-fee');
  assert.equal(api.examManager.state('exam-1')?.questions['parking-fee']?.bestEarned, 20);
  assert.equal(api.examManager.state('exam-1')?.questions['parking-fee']?.submissions, 1);
  assert.equal(api.progress.get('exam:exam-1:parking-fee'), undefined, 'exam questions do not count as practice');
  assert.deepEqual(api.examManager.state('exam-1')?.warnings, [], 'nothing suspicious was recorded');

  dialogs.answer = (m, buttons) => buttons.find((b) => b === 'Finish Exam');
  await vscode.commands.executeCommand('sphinx.finishExam', 'exam-1');
  const state = api.examManager.state('exam-1');
  assert.ok(state?.finishedAt, 'the exam did not finish');
  const results = JSON.parse(read(state!.resultsFile!));
  assert.equal(results.student, 'Test Student');
  assert.equal(results.questions.find((q: { id: string }) => q.id === 'parking-fee').earned, 20);
  assert.equal(results.score.earned, 20);

});

test('importing a teacher\'s folder adds its challenge, lesson and exam, and can strip the solutions', async () => {
  const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'sphinx-share-'));
  const dir = path.join(folder, 'class-demo');
  fs.cpSync(path.join(ROOT, 'challenges', 'fizzbuzz'), dir, { recursive: true });
  const meta = JSON.parse(read(path.join(dir, 'challenge.json')));
  fs.writeFileSync(path.join(dir, 'challenge.json'), JSON.stringify({ ...meta, title: 'Class Demo', topic: undefined, translations: undefined }));
  // A reading guide and an exam, renamed so they don't clash with the built-in ones.
  const retitle = (from: string, to: string, file: string, title: string) => {
    fs.cpSync(from, path.join(folder, to), { recursive: true });
    const data = JSON.parse(read(path.join(folder, to, file)));
    delete data.translations?.['pt-br']?.title;
    fs.writeFileSync(path.join(folder, to, file), JSON.stringify({ ...data, title }));
  };
  retitle(path.join(ROOT, 'subjects', 'cs', 'lessons', 'bits-and-bytes'), 'class-reading', 'lesson.json', 'Class Reading');
  retitle(path.join(ROOT, 'exams', 'exam-1'), 'class-exam', 'exam.json', 'Class Exam');
  dialogs.openDialog = [vscode.Uri.file(folder)];
  dialogs.quickPick = 0; // Remove the solutions
  dialogs.answer = () => undefined;
  await vscode.commands.executeCommand('sphinx.importContent');
  const imported = api.challenges().find((c) => c.title === 'Class Demo');
  assert.ok(imported, 'the challenge was not imported');
  assert.equal(fs.readdirSync(imported.dir).some((f) => f.startsWith('Solution')), false, 'solutions were not removed');
  assert.ok(api.lessons().some((l) => l.title === 'Class Reading'), 'the lesson was not imported');
  assert.ok(api.exams().some((e) => e.title === 'Class Exam'), 'the exam was not imported');
  fs.rmSync(folder, { recursive: true, force: true });
});

test('the teacher view lists the teacher\'s exams, own content and tools, edits only their own, and switches back', async () => {
  assert.equal(api.view(), 'student');
  await vscode.commands.executeCommand('sphinx.switchToTeacherView');
  assert.equal(api.view(), 'teacher');
  const t = api.teacherTree;
  const label = (n: unknown) => String(t.getTreeItem(n as never).label);
  const [exams, content, subjects, tools] = t.getChildren();
  assert.deepEqual([exams, content, subjects, tools].map(label), ['My Exams', 'My Challenges, Quizzes & Lessons', 'Subjects & Units', 'Tools']);
  assert.deepEqual(t.getChildren(subjects).map(label), ['Introduction to Programming (Java)', 'Introduction to Programming (C#)', 'CS Fundamentals', 'C Programming', 'Data Structures & Algorithms']);
  assert.deepEqual(t.getChildren(exams).map(label).sort(), ['C Exam 1: Foundations', 'C Final Exam', 'CS Exam 1: Data Representation', 'CS Final Exam', 'Class Exam', 'Exam 1: Basics to Strings', 'Exam 2: Building Blocks', 'Final Exam', 'Sample Exam: Java Basics']);
  const exam = (title: string) => t.getChildren(exams).find((n) => label(n) === title)!;
  assert.match(String(t.getTreeItem(exam('Exam 1: Basics to Strings') as never).description), /^Built-in · 4 questions · 100 pts · \d+ min$/);
  assert.equal(t.getTreeItem(exam('Exam 1: Basics to Strings') as never).contextValue, 'teacherExam');
  assert.equal(t.getTreeItem(exam('Class Exam') as never).contextValue, 'teacherExamOwn');
  // Only the teacher's own content: what the previous test imported, none of the built-in content.
  assert.deepEqual(t.getChildren(content).map(label), ['Class Demo', 'Class Reading']);
  assert.match(String(t.getTreeItem(t.getChildren(content)[0] as never).description), /^Imported · /);
  assert.match(String(t.getTreeItem(t.getChildren(content)[1] as never).description), /^Imported · Lesson · \d readings?$/);
  assert.ok(t.getChildren(tools).map(label).includes("Verify Students' Exam Results…"));
  // The teacher's own questions open for editing; built-in ones don't.
  const ownQuestion = t.getChildren(exam('Class Exam'))[0]!;
  assert.equal(t.getTreeItem(ownQuestion as never).contextValue, 'teacherQuestion');
  assert.equal(t.getTreeItem(ownQuestion as never).command?.command, 'sphinx.editItem');
  const builtInQuestion = t.getChildren(exam('Exam 1: Basics to Strings'))[0]!;
  assert.equal(t.getTreeItem(builtInQuestion as never).contextValue, 'teacherQuestionBuiltIn');
  assert.equal(t.getTreeItem(builtInQuestion as never).command, undefined);
  dialogs.messages.length = 0;
  const editors = vscode.window.visibleTextEditors.length;
  await vscode.commands.executeCommand('sphinx.editItem', exam('Exam 1: Basics to Strings'));
  assert.ok(dialogs.messages.some((m) => m.includes('Built-in content is part of the extension')), dialogs.messages.join(' | '));
  assert.equal(vscode.window.visibleTextEditors.length, editors, 'a built-in file was opened for editing');
  await vscode.commands.executeCommand('sphinx.switchToStudentView');
  assert.equal(api.view(), 'student');
});

test('a teacher previews an exam without touching the real attempt, and can restart it', async () => {
  await vscode.commands.executeCommand('sphinx.switchToTeacherView');
  const exam = api.exams().find((e) => e.id === 'exam-2')!;
  dialogs.inputBox = 'Teacher';
  dialogs.answer = (m, buttons) => (m.startsWith('Start') ? buttons[0] : undefined);
  await vscode.commands.executeCommand('sphinx.previewExam', { kind: 'exam', exam });
  assert.ok(api.examManager.state('exam-2--preview'), 'the preview did not start');
  assert.equal(api.examManager.state('exam-2'), undefined, 'the real exam must not start');

  // Listed under the exam in the teacher view, never in the student view.
  const t = api.teacherTree;
  const examNode = t.getChildren(t.getChildren()[0]).find((n) => String(t.getTreeItem(n as never).label) === 'Exam 2: Building Blocks')!;
  const [previewNode] = t.getChildren(examNode);
  assert.equal(String(t.getTreeItem(previewNode as never).label), 'Your preview attempt');
  assert.equal(t.getTreeItem(previewNode as never).contextValue, 'teacherPreviewActive');
  assert.equal(t.getChildren(previewNode).length, exam.questions.length);
  const studentExams = api.tree.getChildren(api.tree.getChildren().find((n) => (n as { kind: string }).kind === 'examsRoot'));
  assert.ok(studentExams.every((n) => !(n as { exam: { preview?: boolean } }).exam.preview));

  // Restarting clears the preview (state and answers) only.
  const answers = path.join(path.dirname(api.examManager.answerFile(api.exams().find((e) => e.id === 'exam-2--preview')!, exam.questions[1])));
  dialogs.answer = (_m, buttons) => buttons.find((b) => b === 'Restart Preview');
  await vscode.commands.executeCommand('sphinx.restartPreview', { kind: 'preview', exam: api.exams().find((e) => e.id === 'exam-2--preview') });
  assert.equal(api.examManager.state('exam-2--preview'), undefined);
  assert.equal(fs.existsSync(path.dirname(answers)), false, 'the preview answers were not removed');
  await vscode.commands.executeCommand('sphinx.switchToStudentView');
});

test('a teacher exports their own exam as a pack for students, without the solutions', async () => {
  const exam = api.exams().find((e) => e.id === 'class-exam')!;
  const out = fs.mkdtempSync(path.join(os.tmpdir(), 'sphinx-export-'));
  dialogs.quickPick = 0; // the preselected exam, then "For students"
  dialogs.saveDialog = vscode.Uri.file(path.join(out, 'class-7b.zip'));
  dialogs.answer = () => undefined;
  await vscode.commands.executeCommand('sphinx.exportPack', { kind: 'exam', exam });
  const zip = path.join(out, 'class-7b.zip');
  assert.ok(fs.existsSync(zip), 'no pack was written');
  const dest = path.join(out, 'extracted');
  extractZip(zip, dest);
  assert.deepEqual(findImportables(dest, 'class-7b').map((f) => `${f.kind}:${f.name}`), ['exam:class-exam']);
  assert.deepEqual(findSolutions(dest), []);
  assert.ok(dialogs.messages.some((m) => /Exported 1 item to class-7b\.zip/.test(m)), dialogs.messages.slice(-2).join(' | '));
  fs.rmSync(out, { recursive: true, force: true });
});

test('the class results dashboard summarizes the files students handed in, and catches an edited score', async () => {
  // The real results file from the exam test, plus a copy whose quiz score was edited by hand.
  const real = api.examManager.state('exam-1')!.resultsFile!;
  const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'sphinx-class-'));
  fs.copyFileSync(real, path.join(folder, 'results-test-student.json'));
  const tampered = JSON.parse(read(real));
  tampered.student = 'Edited Score';
  tampered.questions.find((q: { id: string }) => q.id === 'exam-1-quiz').earned = 20;
  tampered.score.earned = 40;
  fs.writeFileSync(path.join(folder, 'results-edited.json'), JSON.stringify(tampered));
  fs.writeFileSync(path.join(folder, 'notes.json'), '{"not": "results"}');

  dialogs.openDialog = [vscode.Uri.file(folder)];
  const exam = api.exams().find((e) => e.id === 'exam-1')!;
  const report = (await vscode.commands.executeCommand('sphinx.classResults', { kind: 'exam', exam })) as ClassReport;
  assert.ok(report, 'the dashboard did not open');
  assert.deepEqual(report.rows.map((r) => `${r.student}:${r.earned}`), ['Edited Score:40', 'Test Student:20']);
  assert.deepEqual(report.stats, { count: 2, average: 30, median: 30, highest: 40, lowest: 20 });
  assert.equal(report.questions.length, 4);

  const verified = await api.verifyFiles(report.rows.map((r) => r.file));
  const byName = Object.fromEntries(verified.map((v) => [path.basename(v.file), v]));
  assert.equal(byName['results-test-student.json'].matches, true, JSON.stringify(byName['results-test-student.json']));
  assert.equal(byName['results-edited.json'].matches, false);
  assert.equal(byName['results-edited.json'].recomputed, 20);
  fs.rmSync(folder, { recursive: true, force: true });
});

test('a finished exam can be taken again after 6 hours, starting fresh and keeping the first attempt', async () => {
  const exam = api.exams().find((e) => e.id === 'exam-1')!;
  const question = exam.questions.find((q) => q.id === 'parking-fee')!;
  const answer = api.examManager.answerFile(exam, question);
  const state = api.examManager.state('exam-1');
  assert.ok(state?.finishedAt, 'the exam test finished it');
  // Not before 6 hours have passed (the default)...
  dialogs.messages.length = 0;
  dialogs.answer = (m, buttons) => (m.startsWith('Take') ? buttons[0] : undefined);
  await vscode.commands.executeCommand('sphinx.startExam', 'exam-1');
  assert.ok(dialogs.messages.some((m) => m.includes('You can take it again in 6h 00m')), dialogs.messages.join('\n'));
  assert.equal(api.examManager.state('exam-1')?.finishedAt, state!.finishedAt, 'the finished attempt is kept');
  // ...then it starts fresh, and the first attempt is kept in its own folder. (Pretend 7 hours went by.)
  const manager = api.examManager as unknown as { save(id: string, s: unknown): Promise<void> };
  await manager.save('exam-1', { ...state, finishedAt: Date.now() - 7 * 3_600_000 });
  assert.equal(api.examManager.canRetake(exam), true);
  await vscode.commands.executeCommand('sphinx.retakeExam', 'exam-1');
  const retake = api.examManager.state('exam-1');
  assert.equal(retake?.attempt, 2);
  assert.equal(retake?.finishedAt, undefined);
  const archived = `${path.dirname(state!.resultsFile!)}-attempt-1`;
  assert.ok(fs.existsSync(path.join(archived, path.basename(state!.resultsFile!))), 'the first results file is kept');
  assert.ok(fs.existsSync(path.join(archived, 'parking-fee', 'Main.java')), 'the first answers are kept');
  assert.ok(!fs.existsSync(answer), 'the retake starts without the old answers');
  dialogs.answer = (m, buttons) => buttons.find((b) => b === 'Finish Exam');
  await vscode.commands.executeCommand('sphinx.finishExam', 'exam-1');
  assert.equal(JSON.parse(read(api.examManager.state('exam-1')!.resultsFile!)).attempt, 2);
});

test('a teacher deletes an imported challenge and lesson, but never built-in content', async () => {
  const demo = api.challenges().find((c) => c.title === 'Class Demo')!;
  assert.ok(demo, 'the challenge imported earlier is there');
  const builtIn = api.exams().find((e) => e.id === 'exam-1')!;
  dialogs.answer = (m, buttons) => (m.startsWith('Delete') ? buttons.find((b) => b === 'Delete') : undefined);
  await vscode.commands.executeCommand('sphinx.deleteItem', { kind: 'exam', exam: builtIn });
  assert.ok(fs.existsSync(builtIn.dir), 'built-in exams are never deleted');
  await vscode.commands.executeCommand('sphinx.deleteItem', { kind: 'challenge', challenge: demo });
  assert.equal(fs.existsSync(demo.dir), false, 'the imported copy is removed');
  assert.equal(api.challenges().some((c) => c.title === 'Class Demo'), false, 'it left the sidebar');
  const lesson = api.lessons().find((l) => l.title === 'Class Reading')!;
  await vscode.commands.executeCommand('sphinx.deleteItem', { kind: 'lesson', lesson });
  assert.equal(fs.existsSync(lesson.dir), false, 'the imported lesson is removed');
  assert.equal(api.lessons().some((l) => l.title === 'Class Reading'), false);
});

test('a teacher creates a quick guide for a Java unit and a reading guide for a CS unit', async () => {
  const workspace = vscode.workspace.workspaceFolders![0].uri.fsPath;
  const folder = path.join(workspace, 'my-challenges');
  const config = vscode.workspace.getConfiguration('sphinx');
  const before = config.get<string[]>('extraChallengePaths', []);
  const create = async (title: string, unit: string, kind: string) => {
    dialogs.inputBox = title;
    dialogs.answer = () => undefined;
    dialogs.choose = (items, options) => {
      const step = String(options?.title ?? '');
      if (step.includes('(1/4)')) return items.find((i) => i.label === 'my-challenges');
      if (step.includes('(3/4)')) return items.find((i) => i.label.endsWith(unit));
      if (step.includes('(4/4)')) return items.find((i) => i.label === kind);
      return undefined;
    };
    try {
      await vscode.commands.executeCommand('sphinx.createLesson');
    } finally {
      dialogs.choose = undefined;
    }
  };
  try {
    // Java is a programming subject: a quick guide, after the unit's built-in lessons.
    await create('Reading Input', '1 · Basics', 'Quick guide');
    const quick = api.lessons().find((l) => l.title === 'Reading Input');
    assert.ok(quick, 'the lesson was not loaded');
    assert.equal(quick.topic, 'Basics');
    assert.equal(quick.order, 4);
    assert.equal(quick.objectives.length, 2);
    assert.match(read(path.join(quick.dir, 'lesson.md')), /```java[\s\S]*\*\*Watch out:\*\*[\s\S]*<!-- readings -->/);
    // CS is a theory subject: a reading guide with "Check yourself" questions.
    await create('Octal Numbers', '2 · Number Systems', 'Reading guide');
    const reading = api.lessons().find((l) => l.title === 'Octal Numbers')!;
    assert.equal(reading.topic, 'NumberSystems');
    assert.equal(reading.objectives.length, 3);
    assert.match(read(path.join(reading.dir, 'lesson.md')), /<!-- readings -->[\s\S]*## Check yourself/);

    // Both load and validate; the validator reminds the teacher to replace the example reading.
    const report = await validateChallenges([folder]);
    assert.deepEqual(report.loadErrors, []);
    for (const lesson of report.challenges) {
      assert.deepEqual(lesson.problems, [], lesson.id);
      assert.ok(lesson.warnings?.some((w) => w.includes('still has the example link')), `${lesson.id}: ${lesson.warnings?.join(' | ')}`);
    }
    // The folder was registered, and the teacher view lists them as the teacher's own lessons.
    assert.ok(vscode.workspace.getConfiguration('sphinx').get<string[]>('extraChallengePaths', []).includes(folder));
    const t = api.teacherTree;
    const content = t.getChildren(t.getChildren()[1]).map((n) => String(t.getTreeItem(n as never).label));
    assert.ok(content.includes('Reading Input') && content.includes('Octal Numbers'), content.join(', '));
  } finally {
    await config.update('extraChallengePaths', before, vscode.ConfigurationTarget.Global);
    fs.rmSync(folder, { recursive: true, force: true });
    await vscode.commands.executeCommand('sphinx.refresh');
  }
});

test("a teacher creates a subject, adds units to it and to Java, and fills a new Java unit", async () => {
  const workspace = vscode.workspace.workspaceFolders![0].uri.fsPath;
  const folder = path.join(workspace, 'my-challenges');
  const config = vscode.workspace.getConfiguration('sphinx');
  const before = config.get<string[]>('extraChallengePaths', []);
  const label = (n: unknown) => String(api.tree.getTreeItem(n as never).label);
  const answers = (picks: Record<string, string>, inputs: Record<string, string>) => {
    dialogs.answer = () => undefined;
    dialogs.choose = (items, options) => {
      const title = String(options?.title ?? options?.placeHolder ?? '');
      const want = Object.entries(picks).find(([step]) => title.includes(step))?.[1];
      return want === undefined ? undefined : items.find((i) => i.label === want || i.label.endsWith(want));
    };
    dialogs.inputBox = (options) => Object.entries(inputs).find(([step]) => String(options?.title).includes(step))?.[1];
  };
  try {
    // A new theory subject with its first unit; the sidebar switches to it.
    answers({ '(1/4)': 'my-challenges', '(3/4)': 'Theory' }, { '(2/4)': 'Chemistry', '(4/4)': 'Atoms and Molecules' });
    await vscode.commands.executeCommand('sphinx.createSubject');
    const chemistry = findSubject('chemistry');
    assert.ok(chemistry?.own, 'the subject was not loaded');
    assert.equal(chemistry.kind, 'theory');
    assert.deepEqual(chemistry.units.map((u) => u.key), ['AtomsAndMolecules']);
    assert.equal(api.tree.subject, 'chemistry');
    assert.ok(vscode.workspace.getConfiguration('sphinx').get<string[]>('extraChallengePaths', []).includes(folder), 'the folder was registered');

    // A second unit, in the subject's own subject.json.
    answers({ '(1/2)': 'Chemistry' }, { '(2/2)': 'Bonds' });
    await vscode.commands.executeCommand('sphinx.createUnit');
    assert.deepEqual(findSubject('chemistry')!.units.map((u) => u.key), ['AtomsAndMolecules', 'Bonds']);

    // A unit added to Java goes in my-challenges/java and comes after the 11 built-in units.
    answers({ '(1/2)': 'Introduction to Programming (Java)', 'added units go': 'my-challenges' }, { '(2/2)': 'Files' });
    await vscode.commands.executeCommand('sphinx.createUnit');
    const java = findSubject('java')!;
    assert.equal(java.units.length, 12);
    assert.equal(java.units[11].key, 'Files');
    assert.ok(!java.own);
    assert.deepEqual(java.extensionDirs, [path.join(folder, 'java')]);
    assert.equal(api.tree.subject, 'java');

    // Create New Lesson offers the added unit's lessons folder; the lesson opens unit 12 in the sidebar.
    answers({ '(1/4)': 'java/lessons', '(3/4)': '12 · Files', '(4/4)': 'Quick guide' }, { '(2/4)': 'Reading and Writing Files' });
    await vscode.commands.executeCommand('sphinx.createLesson');
    const lesson = api.lessons().find((l) => l.title === 'Reading and Writing Files');
    assert.ok(lesson, 'the lesson was not loaded');
    assert.equal(path.dirname(lesson.dir), path.join(folder, 'java', 'lessons'));
    const files = api.tree.getChildren().find((n) => label(n) === '12 · Files');
    assert.ok(files, `no "12 · Files" group: ${api.tree.getChildren().map(label).join(', ')}`);
    assert.deepEqual(api.tree.getChildren(files).map(label), ['Reading and Writing Files']);

    // The whole folder validates with its subjects registered.
    const report = await validateChallenges([folder]);
    assert.deepEqual(report.loadErrors, []);
    assert.ok(report.challenges.every((c) => c.problems.length === 0), JSON.stringify(report.challenges.map((c) => [c.id, c.problems])));

    // The teacher view lists every subject: built-in ones (and their units) can't be deleted, the teacher's can.
    const t = api.teacherTree;
    const item = (n: unknown) => t.getTreeItem(n as never);
    const section = t.getChildren().find((n) => (n as { id?: string }).id === 'subjects')!;
    const subjectNode = (id: string) => t.getChildren(section).find((n) => (n as { subject?: { id: string } }).subject?.id === id)!;
    assert.equal(item(subjectNode('java')).contextValue, 'teacherSubject');
    assert.equal(item(subjectNode('c')).contextValue, 'teacherSubject');
    assert.equal(item(subjectNode('chemistry')).contextValue, 'teacherSubjectOwn');
    const javaUnits = t.getChildren(subjectNode('java'));
    assert.equal(item(javaUnits[0]).contextValue, 'teacherUnit');
    assert.equal(item(javaUnits[11]).contextValue, 'teacherUnitOwn');
    assert.match(String(item(javaUnits[11]).description), /1 item/);

    // Deleting asks first; built-in subjects are refused even through the command.
    const asked: string[] = [];
    dialogs.answer = (msg, buttons) => {
      asked.push(msg);
      return buttons.find((b) => /^Delete (Unit|Subject)$/.test(b));
    };
    await vscode.commands.executeCommand('sphinx.deleteItem', subjectNode('java'));
    assert.equal(findSubject('java')!.units.length, 12, 'a built-in subject was changed');
    assert.ok(asked.some((m) => /built into Sphinx and can't be deleted/.test(m)), asked.join(' | '));

    // The unit added to Java goes, with its lesson.
    await vscode.commands.executeCommand('sphinx.deleteItem', t.getChildren(subjectNode('java'))[11]);
    assert.equal(findSubject('java')!.units.length, 11);
    assert.equal(api.lessons().find((l) => l.title === 'Reading and Writing Files'), undefined);
    assert.ok(!fs.existsSync(path.join(folder, 'java', 'subject.json')), 'the emptied java/subject.json is removed');

    // A unit of the teacher's own subject goes; its only remaining unit can't, so the subject goes instead.
    await vscode.commands.executeCommand('sphinx.deleteItem', t.getChildren(subjectNode('chemistry'))[1]);
    assert.deepEqual(findSubject('chemistry')!.units.map((u) => u.key), ['AtomsAndMolecules']);
    await vscode.commands.executeCommand('sphinx.deleteItem', t.getChildren(subjectNode('chemistry'))[0]);
    assert.deepEqual(findSubject('chemistry')!.units.map((u) => u.key), ['AtomsAndMolecules']);
    assert.ok(asked.some((m) => /only unit of Chemistry/.test(m)), asked.join(' | '));
    await vscode.commands.executeCommand('sphinx.switchSubject', 'chemistry');
    await vscode.commands.executeCommand('sphinx.deleteItem', subjectNode('chemistry'));
    assert.equal(findSubject('chemistry'), undefined);
    assert.equal(api.tree.subject, 'java', 'the sidebar falls back to Java');
  } finally {
    dialogs.choose = undefined;
    dialogs.inputBox = 'Test Student';
    await vscode.commands.executeCommand('sphinx.switchSubject', 'java');
    await config.update('extraChallengePaths', before, vscode.ConfigurationTarget.Global);
    fs.rmSync(folder, { recursive: true, force: true });
    await vscode.commands.executeCommand('sphinx.refresh');
  }
  assert.equal(findSubject('chemistry'), undefined);
  assert.equal(findSubject('java')!.units.length, 11);
});

test('with prerequisite locks on, a student must practise the units an item needs first; the teacher view opens everything', async () => {
  const config = vscode.workspace.getConfiguration('sphinx');
  const label = (n: unknown) => String(api.tree.getTreeItem(n as never).label);
  const d2b = () => {
    const unit = api.tree.getChildren().find((n) => label(n) === '2 · Number Systems');
    return api.tree.getTreeItem(api.tree.getChildren(unit).find((n) => label(n) === 'Decimal to Binary') as never);
  };
  await config.update('lockPrerequisites', 'half', vscode.ConfigurationTarget.Global);
  await vscode.commands.executeCommand('sphinx.switchSubject', 'cs');
  try {
    // Decimal to Binary needs Java's Loops unit, which the test student has barely started.
    assert.equal((d2b().iconPath as vscode.ThemeIcon).id, 'lock');
    assert.match(String(d2b().description), /locked$/);
    assert.match((d2b().tooltip as vscode.MarkdownString).value, /🔒 Opens once you have practised:\n- Introduction to Programming \(Java\) · Loops: solve 6 of 12/);

    // Opening it explains why, and offers the next Loops challenge, which opens in Java.
    const d2bCode = api.codePath(challenge('decimal-to-binary'));
    const loops = api.challenges().filter((c) => c.topic === 'Loops' && !api.progress.isSolved(c.id)).sort((a, b) => a.order - b.order)[0];
    let offered: string[] = [];
    dialogs.answer = (m, buttons) => {
      offered = buttons;
      return m.includes('🔒') ? buttons[0] : undefined;
    };
    await vscode.commands.executeCommand('sphinx.open', 'decimal-to-binary');
    assert.deepEqual(offered, [`Open ${loops.title}`]);
    assert.equal(fs.existsSync(d2bCode), false, 'the locked challenge must not open');
    assert.ok(fs.existsSync(api.codePath(loops)), 'the offered Loops challenge opens');
    assert.equal(api.tree.subject, 'java');

    // The teacher view opens anything, for previews.
    await vscode.commands.executeCommand('sphinx.switchToTeacherView');
    await vscode.commands.executeCommand('sphinx.open', 'decimal-to-binary');
    assert.ok(fs.existsSync(d2bCode));
    await vscode.commands.executeCommand('sphinx.switchToStudentView');

    // Off again: nothing is locked.
    await config.update('lockPrerequisites', 'off', vscode.ConfigurationTarget.Global);
    await vscode.commands.executeCommand('sphinx.switchSubject', 'cs');
    assert.notEqual((d2b().iconPath as vscode.ThemeIcon).id, 'lock');
  } finally {
    dialogs.answer = () => undefined;
    await config.update('lockPrerequisites', undefined, vscode.ConfigurationTarget.Global);
    await vscode.commands.executeCommand('sphinx.switchSubject', 'java');
  }
});

test('a C challenge opens main.c from its starter, passes with a correct solution, and explains a memory error', async () => {
  const compiler = await findCCompiler();
  if (!compiler) {
    console.log('    (skipped: no C compiler on this machine)');
    return;
  }
  const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'sphinx-c-'));
  const dir = path.join(folder, 'sum-two-c');
  fs.mkdirSync(dir);
  fs.writeFileSync(path.join(dir, 'challenge.json'), JSON.stringify({ title: 'Sum Two in C', difficulty: 'Easy', tests: [{ input: '2 3\n', output: '5\n' }, { input: '0 0\n', output: '0\n', hidden: true }] }));
  fs.writeFileSync(path.join(dir, 'description.md'), '# Sum Two in C\n\nRead two whole numbers and print their sum.');
  fs.writeFileSync(path.join(dir, 'Starter.c'), '#include <stdio.h>\n\nint main(void) {\n    // TODO: read two numbers and print their sum\n    return 0;\n}\n');
  const config = vscode.workspace.getConfiguration('sphinx');
  const before = config.get<string[]>('extraChallengePaths', []);
  await config.update('extraChallengePaths', [...before, folder], vscode.ConfigurationTarget.Global);
  try {
    await waitFor(() => api.challenges().some((c) => c.id === 'sum-two-c'), 'the C challenge to load');
    const c = challenge('sum-two-c');
    assert.equal(c.language, 'c');
    await vscode.commands.executeCommand('sphinx.open', 'sum-two-c');
    assert.equal(path.basename(api.codePath(c)), 'main.c');
    assert.match(read(api.codePath(c)), /TODO: read two numbers/);

    await submit('sum-two-c', '#include <stdio.h>\n\nint main(void) {\n    int a, b;\n    scanf("%d %d", &a, &b);\n    printf("%d\\n", a + b);\n    return 0;\n}\n');
    assert.ok(api.progress.isSolved('sum-two-c'), JSON.stringify(api.lastOutcome('sum-two-c')));

    if (compiler.sanitizers) {
      // The right output, but past the end of an array: the memory check fails the test and says where.
      await submit('sum-two-c', '#include <stdio.h>\n\nint main(void) {\n    int a, b, last[1];\n    scanf("%d %d", &a, &b);\n    last[1] = a;\n    printf("%d\\n", a + b);\n    return 0;\n}\n');
      const outcome = api.lastOutcome('sum-two-c');
      assert.ok(outcome?.kind === 'tests' && !outcome.results[0].passed, JSON.stringify(outcome));
      assert.match(outcome.results[0].crash ?? '', /^Line 6: /);
    }
  } finally {
    await config.update('extraChallengePaths', before, vscode.ConfigurationTarget.Global);
    fs.rmSync(folder, { recursive: true, force: true });
  }
});

test('a new challenge in a C unit gets C templates that validate, and one in a Java unit gets Java ones', async () => {
  assert.equal(findSubject('c')?.language, 'c');
  const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'sphinx-template-'));
  try {
    writeChallengeTemplate(path.join(folder, 'add-c'), 'Add in C', 'CBasics', 'Easy', 1);
    writeChallengeTemplate(path.join(folder, 'add-java'), 'Add in Java', 'Basics', 'Easy', 1);
    assert.deepEqual(fs.readdirSync(path.join(folder, 'add-c')).sort(), ['Solution.c', 'Starter.c', 'challenge.json', 'description.md']);
    assert.ok(fs.existsSync(path.join(folder, 'add-java', 'Starter.java')));
    assert.match(read(path.join(folder, 'add-c', 'description.md')), /scanf/);
    if (await findCCompiler()) {
      const report = await validateChallenges([folder], { generate: true });
      for (const c of report.challenges) {
        assert.deepEqual(c.problems, [], c.id);
      }
      assert.equal(JSON.parse(read(path.join(folder, 'add-c', 'challenge.json'))).tests[0].output, '7\n');
    }
  } finally {
    fs.rmSync(folder, { recursive: true, force: true });
  }
});

test('a new challenge in a C# unit gets C# templates that validate', async () => {
  assert.equal(findSubject('csharp')?.language, 'csharp');
  const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'sphinx-template-'));
  try {
    writeChallengeTemplate(path.join(folder, 'add-cs'), 'Add in C#', 'CsBasics', 'Easy', 1);
    assert.deepEqual(fs.readdirSync(path.join(folder, 'add-cs')).sort(), ['Solution.cs', 'Starter.cs', 'challenge.json', 'description.md']);
    assert.match(read(path.join(folder, 'add-cs', 'description.md')), /Console\.ReadLine\(\)/);
    if (((await findDotnet())?.major ?? 0) >= MIN_DOTNET_MAJOR) {
      const report = await validateChallenges([folder], { generate: true });
      assert.deepEqual(report.challenges[0].problems, []);
      assert.equal(JSON.parse(read(path.join(folder, 'add-cs', 'challenge.json'))).tests[0].output, '7\n');
    }
  } finally {
    fs.rmSync(folder, { recursive: true, force: true });
  }
});

test('Run in Terminal compiles Java, C and C# with their own compilers, takes typed input, and explains a C# crash', async () => {
  const programs: { file: string; code: string; available: () => Promise<boolean> }[] = [
    {
      file: 'Main.java',
      code: 'public class Main {\n  public static void main(String[] args) {\n    String name = new java.util.Scanner(System.in).nextLine();\n    System.out.println("Hello, " + name + "!");\n  }\n}\n',
      available: async () => true,
    },
    {
      file: 'main.c',
      code: '#include <stdio.h>\n\nint main(void) {\n    char name[32];\n    scanf("%31s", name);\n    printf("Hello, %s!\\n", name);\n    return 0;\n}\n',
      available: async () => !!(await findCCompiler()),
    },
    {
      file: 'Main.cs',
      code: 'string name = Console.ReadLine();\nConsole.WriteLine($"Hello, {name}!");\nint.Parse(name);\n',
      available: async () => ((await findDotnet())?.major ?? 0) >= MIN_DOTNET_MAJOR,
    },
  ];
  for (const p of programs) {
    if (!(await p.available())) {
      continue;
    }
    const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'sphinx-terminal-'));
    const file = path.join(folder, p.file);
    fs.writeFileSync(file, p.code);
    let shown = '';
    let compiled: unknown = 'not yet';
    const terminal = new ProgramTerminal(file, {}, (outcome) => (compiled = outcome));
    const listener = terminal.onDidWrite((text) => (shown += text));
    try {
      void terminal.open();
      await waitFor(() => /Running|Rodando/.test(shown) || /Fix the errors|Corrija os erros/.test(shown), `${p.file} to compile: ${shown}`, 180_000);
      assert.equal(compiled, undefined, `${p.file} compiled without problems: ${shown}`);
      terminal.handleInput('Ana\r');
      await waitFor(() => /Press any key|Aperte qualquer tecla/.test(shown), `${p.file} to finish: ${shown}`, 30_000);
      assert.match(shown, /Hello, Ana!/, p.file);
      if (p.file === 'Main.cs') {
        assert.match(shown, /FormatException[^\r\n]*(line|linha) 3/, shown);
      } else {
        assert.match(shown, /(Program exited with code|O programa terminou com código) 0/, shown);
      }
    } finally {
      listener.dispose();
      terminal.close();
      fs.rmSync(folder, { recursive: true, force: true });
    }
  }
});

test('a terminal closed while its program compiles never starts the program', async () => {
  const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'sphinx-terminal-'));
  const file = path.join(folder, 'Main.java');
  const marker = path.join(folder, 'started.txt');
  fs.writeFileSync(file, `public class Main {\n  public static void main(String[] args) throws Exception {\n    java.nio.file.Files.writeString(java.nio.file.Path.of(${JSON.stringify(marker)}), "yes");\n  }\n}\n`);
  let compiled = false;
  const terminal = new ProgramTerminal(file, {}, () => (compiled = true));
  try {
    const opened = terminal.open();
    terminal.close();
    await opened;
    assert.ok(!compiled, 'no compile outcome is reported for a closed terminal');
    await new Promise((resolve) => setTimeout(resolve, 1500));
    assert.ok(!fs.existsSync(marker), 'the program never ran');
  } finally {
    fs.rmSync(folder, { recursive: true, force: true });
  }
});

test('bonus goals are checked on Submit once the tests pass, and earned stars show in the sidebar', async () => {
  const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'sphinx-bonus-'));
  const dir = path.join(folder, 'sum-to-n-bonus');
  fs.mkdirSync(dir);
  fs.writeFileSync(
    path.join(dir, 'challenge.json'),
    JSON.stringify({
      title: 'Sum to N (bonus)',
      difficulty: 'Easy',
      tests: [{ input: '3\n', output: '6\n' }, { input: '10\n', output: '55\n', hidden: true }],
      bonus: [{ id: 'no-loops', title: 'Without loops', description: 'No for or while.', mustNotContain: [{ pattern: '\\b(for|while)\\b', message: 'No loops.' }] }],
    }),
  );
  fs.writeFileSync(path.join(dir, 'description.md'), '# Sum to N\n\nRead N and print 1 + 2 + … + N.');
  fs.writeFileSync(path.join(dir, 'Starter.java'), 'void main() {\n}\n');
  const config = vscode.workspace.getConfiguration('sphinx');
  const before = config.get<string[]>('extraChallengePaths', []);
  await config.update('extraChallengePaths', [...before, folder], vscode.ConfigurationTarget.Global);
  const label = (n: unknown) => String(api.tree.getTreeItem(n as never).label);
  const item = () => {
    const others = api.tree.getChildren().find((n) => label(n) === 'Others');
    return api.tree.getTreeItem(api.tree.getChildren(others).find((n) => label(n) === 'Sum to N (bonus)') as never);
  };
  try {
    await waitFor(() => api.challenges().some((c) => c.id === 'sum-to-n-bonus'), 'the challenge to load');
    // The panel lists the bonus goals before any submit.
    await vscode.commands.executeCommand('sphinx.open', 'sum-to-n-bonus');
    assert.match(api.panelHtml() ?? '', /<li data-bonus="no-loops"><span class="star">☆<\/span> <strong>Without loops<\/strong>: No for or while\./);
    // A loop solves it, without the bonus.
    await submit('sum-to-n-bonus', 'void main() {\n    int n = Integer.parseInt(IO.readln().trim());\n    int sum = 0;\n    for (int i = 1; i <= n; i++) sum += i;\n    IO.println(sum);\n}\n');
    assert.ok(api.progress.isSolved('sum-to-n-bonus'));
    assert.deepEqual(api.progress.bonusEarned('sum-to-n-bonus'), []);
    assert.match(String(item().description), /★ 0\/1$/);
    // The formula earns it; the star stays earned.
    await submit('sum-to-n-bonus', 'void main() {\n    int n = Integer.parseInt(IO.readln().trim());\n    IO.println(n * (n + 1) / 2);\n}\n');
    assert.deepEqual(api.progress.bonusEarned('sum-to-n-bonus'), ['no-loops']);
    assert.match(String(item().description), /★ 1\/1$/);
    assert.match((item().tooltip as vscode.MarkdownString).value, /⭐ Bonus goals:\n- ★ Without loops/);
    const others = api.tree.getChildren().find((n) => label(n) === 'Others');
    assert.match(String(api.tree.getTreeItem(others as never).description), /★ 1\/1/);
    // Opened again later, the panel shows the star as earned.
    await vscode.commands.executeCommand('sphinx.refresh');
    await vscode.commands.executeCommand('sphinx.open', 'sum-to-n-bonus');
    assert.match(api.panelHtml() ?? '', /<li data-bonus="no-loops" class="earned"><span class="star">★<\/span>/);
  } finally {
    await config.update('extraChallengePaths', before, vscode.ConfigurationTarget.Global);
    fs.rmSync(folder, { recursive: true, force: true });
  }
});

test('a student backs up their progress and code, and restores them after losing them, without losing newer work', async () => {
  const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'sphinx-backup-'));
  const zip = vscode.Uri.file(path.join(folder, 'backup.zip'));
  const id = 'hello-world';
  const code = () => api.codePath(challenge(id));
  try {
    await submit(id, solution(id));
    assert.ok(api.progress.isSolved(id));
    const mine = read(code());

    // Back up.
    dialogs.answer = () => undefined;
    dialogs.saveDialog = zip;
    await vscode.commands.executeCommand('sphinx.backupProgress');
    assert.ok(fs.existsSync(zip.fsPath), 'the backup was saved');
    assert.ok(dialogs.messages.some((m) => /^info: Backup saved: \d+ solved challenge/.test(m)), dialogs.messages.slice(-3).join(' | '));

    // Lose the progress and the code, then restore: both come back.
    await api.progress.clear(id);
    fs.rmSync(code());
    assert.ok(!api.progress.isSolved(id));
    dialogs.openDialog = [zip];
    dialogs.answer = (m, buttons) => (m === 'Restore this backup?' ? buttons.find((b) => b === 'Restore') : undefined);
    await vscode.commands.executeCommand('sphinx.restoreProgress');
    assert.ok(api.progress.isSolved(id), 'the progress came back');
    assert.equal(read(code()), mine, 'the code came back');

    // Newer work on this computer: restoring keeps it when the student says so.
    fs.writeFileSync(code(), mine + '// newer\n');
    dialogs.answer = (m, buttons) => (m === 'Restore this backup?' ? 'Restore' : buttons.find((b) => b === "Keep This Computer's Files"));
    await vscode.commands.executeCommand('sphinx.restoreProgress');
    assert.match(read(code()), /\/\/ newer/);

    // Something that isn't a backup is refused.
    const notBackup = path.join(folder, 'notes.zip');
    fs.writeFileSync(notBackup, 'not a zip');
    dialogs.openDialog = [vscode.Uri.file(notBackup)];
    await vscode.commands.executeCommand('sphinx.restoreProgress');
    assert.ok(dialogs.messages.some((m) => /^error: This file is not a Sphinx backup/.test(m)));
  } finally {
    dialogs.openDialog = undefined;
    dialogs.saveDialog = undefined;
    dialogs.answer = () => undefined;
    fs.rmSync(folder, { recursive: true, force: true });
  }
});

test("VS Code's terminal gets a working 'sphinx' command, run by VS Code itself", async () => {
  assert.ok(fs.existsSync(api.cliLauncher), `no launcher at ${api.cliLauncher}`);
  const version = vscode.extensions.getExtension('lleonardogr.sphynx')!.packageJSON.version;
  const { execFile } = await import('child_process');
  const env = { ...process.env, ELECTRON_RUN_AS_NODE: undefined };
  // A .cmd file needs cmd.exe: each argument is quoted (Windows paths can't hold quotes), so spaces survive.
  const run = (args: string[]) =>
    new Promise<string>((resolve, reject) => {
      const done = (err: Error | null, stdout: string) => (err ? reject(err) : resolve(stdout));
      if (process.platform === 'win32') {
        const line = [api.cliLauncher, ...args].map((a) => `"${a}"`).join(' ');
        execFile(process.env.ComSpec ?? 'cmd.exe', ['/d', '/s', '/c', `"${line}"`], { env, windowsVerbatimArguments: true }, done);
      } else {
        execFile(api.cliLauncher, args, { env }, done);
      }
    });
  assert.equal((await run(['--version'])).trim(), version);
  const spaced = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'sphinx cli ')), 'My Solution.java');
  fs.copyFileSync(path.join(ROOT, 'challenges', 'hello-world', 'Solution.java'), spaced);
  assert.match(await run(['test', 'hello-world', spaced]), /All tests pass\./);
});

test('state saved under the old "sphynx." keys moves to "sphinx." keys, once', () => {
  const data = new Map<string, unknown>([
    ['sphynx.progress', { 'hello-world': { solved: true } }],
    ['sphynx.subject', 'cs'],
    ['sphinx.subject', 'java'],
  ]);
  const memento = {
    keys: () => [...data.keys()],
    get: (key: string, fallback?: unknown) => (data.has(key) ? data.get(key) : fallback),
    update: (key: string, value: unknown) => {
      if (value === undefined) data.delete(key);
      else data.set(key, value);
      return Promise.resolve();
    },
  } as unknown as vscode.Memento;
  migrateSphynxState(memento);
  assert.deepEqual(data.get('sphinx.progress'), { 'hello-world': { solved: true } });
  assert.equal(data.get('sphinx.subject'), 'java', 'a value already saved under the new key wins');
  assert.deepEqual([...data.keys()].filter((k) => k.startsWith('sphynx.')), [], 'old keys are removed, so a reset stays a reset');
});

test('the imported library and saved solutions move over from the old extension id', () => {
  const storageRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'sphinx-storage-'));
  const old = path.join(storageRoot, 'class-plugin.sphynx');
  fs.mkdirSync(path.join(old, 'library', 'challenges', 'x'), { recursive: true });
  fs.writeFileSync(path.join(old, 'library', 'challenges', 'x', 'challenge.json'), '{}');
  fs.mkdirSync(path.join(old, 'solutions', 'y'), { recursive: true });
  fs.writeFileSync(path.join(old, 'solutions', 'y', 'Main.java'), '// mine');
  const current = path.join(storageRoot, 'lleonardogr.sphynx');
  migrateOldStorage(current);
  assert.ok(fs.existsSync(path.join(current, 'library', 'challenges', 'x', 'challenge.json')));
  assert.equal(read(path.join(current, 'solutions', 'y', 'Main.java')), '// mine');
  assert.ok(fs.existsSync(old), 'the old folder is kept');
  fs.writeFileSync(path.join(current, 'solutions', 'y', 'Main.java'), '// newer');
  migrateOldStorage(current);
  assert.equal(read(path.join(current, 'solutions', 'y', 'Main.java')), '// newer', 'it runs only once');
  fs.rmSync(storageRoot, { recursive: true, force: true });
});
