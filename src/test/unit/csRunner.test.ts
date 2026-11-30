import { strict as assert } from 'assert';
import * as fs from 'fs';
import * as path from 'path';
import { describe, it } from 'node:test';
import { challengeLanguage, codeFileName, loadChallenge } from '../../challenges';
import { MIN_DOTNET_MAJOR, checkCSharpSetup, clearDotnetCache, compileCSharp, explainCSharpCrash, findDotnet, newestSdk, parseDotnetOutput } from '../../csRunner';
import { notebookProblems } from '../../notebookCells';
import { quizProgram } from '../../quizzes';
import { runChallengeCode } from '../../runner';
import { validateChallenges } from '../../validator';
import { tempDir } from './helpers';

const sdk = findDotnet();
async function needsDotnet(t: { skip: (message: string) => void }): Promise<boolean> {
  const found = await sdk;
  if (!found || found.major < 10) {
    t.skip('no .NET 10 SDK on this machine');
    return false;
  }
  return true;
}

function writeFile(dir: string, name: string, text: string): string {
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, name), text);
  return path.join(dir, name);
}

describe('C# runner', () => {
  it('picks the newest SDK from dotnet --list-sdks', () => {
    assert.deepEqual(newestSdk('8.0.404 [/sdk]\n10.0.100 [/sdk]\n9.0.300 [/sdk]\n'), { version: '10.0.100', major: 10 });
    assert.deepEqual(newestSdk('11.0.100-preview.3.25 [/sdk]\n10.0.200 [/sdk]\n'), { version: '11.0.100-preview.3.25', major: 11 });
    assert.equal(newestSdk(''), undefined);
  });

  it('reads the compiler\'s errors and warnings for the student\'s file only, once each', () => {
    const raw = [
      '/tmp/x/Main.cs(4,23): error CS0103: The name \'y\' does not exist in the current context [/tmp/x/Main.csproj]',
      '/tmp/x/Main.cs(1,5): warning CS0219: The variable \'unused\' is assigned but its value is never used [/tmp/x/Main.csproj]',
      '/tmp/x/Main.cs(4,23): error CS0103: The name \'y\' does not exist in the current context [/tmp/x/Main.csproj]',
      '/tmp/x/Other.cs(1,1): error CS1002: ; expected',
    ].join('\n');
    const { errors, warnings } = parseDotnetOutput(raw, 'Main.cs');
    assert.deepEqual(errors, [{ line: 4, column: 23, message: 'CS0103: The name \'y\' does not exist in the current context' }]);
    assert.deepEqual(warnings.map((w) => w.line), [1]);
  });

  it('explains an unhandled exception, with its line', () => {
    const stderr = 'Unhandled exception. System.FormatException: The input string \'x\' was not in a correct format.\n   at Program.<Main>$(String[] args) in /tmp/a/Main.cs:line 3';
    assert.match(explainCSharpCrash(stderr, null)!, /FormatException: The input string 'x' was not in a correct format\. \((line|linha) 3\)/);
    assert.equal(explainCSharpCrash('', 0), undefined);
  });

  it('knows a C# challenge by its files, and its student file is Main.cs', () => {
    const dir = tempDir();
    writeFile(dir, 'Starter.cs', '// TODO\n');
    assert.equal(challengeLanguage(dir, {}), 'csharp');
    assert.equal(challengeLanguage(tempDir(), { language: 'csharp' }), 'csharp');
    assert.equal(codeFileName('csharp'), 'Main.cs');
  });

  it('builds once and runs every test: output, a crash explained, and a decimal point on every computer', async (t) => {
    if (!(await needsDotnet(t))) return;
    const file = writeFile(tempDir(), 'Main.cs', 'int n = int.Parse(Console.ReadLine());\nConsole.WriteLine(n * 2);\nConsole.WriteLine(n / 4.0);\n');
    const outcome = await runChallengeCode({
      file,
      tests: [
        { input: '10\n', output: '20\n2.5\n' },
        { input: 'ten\n', output: '' },
      ],
    });
    assert.equal(outcome.kind, 'tests');
    if (outcome.kind !== 'tests') return;
    assert.equal(outcome.results[0].passed, true, outcome.results[0].actual);
    assert.equal(outcome.results[1].passed, false);
    assert.match(outcome.results[1].crash ?? '', /FormatException/);
    assert.equal(outcome.warnings, undefined, 'no nullable warnings for Console.ReadLine()');
  });

  it('reports compile errors with their line, and warnings when it compiles', async (t) => {
    if (!(await needsDotnet(t))) return;
    const broken = await runChallengeCode({ file: writeFile(tempDir(), 'Main.cs', 'Console.WriteLine(y);\n'), tests: [] });
    assert.equal(broken.kind, 'compileError');
    if (broken.kind === 'compileError') {
      assert.equal(broken.errors[0].line, 1);
      assert.match(broken.errors[0].message, /^CS0103/);
    }
    const warned = await runChallengeCode({ file: writeFile(tempDir(), 'Main.cs', 'int unused = 1;\nConsole.WriteLine("hi");\n'), tests: [{ input: '', output: 'hi\n' }] });
    assert.equal(warned.kind, 'tests');
    if (warned.kind === 'tests') {
      assert.equal(warned.results[0].passed, true);
      assert.match(warned.warnings?.[0].message ?? '', /^CS0219/);
    }
  });

  it('validates a C# challenge, filling in the expected outputs from Solution.cs', async (t) => {
    if (!(await needsDotnet(t))) return;
    const root = tempDir();
    const dir = path.join(root, 'double-it');
    writeFile(dir, 'challenge.json', JSON.stringify({
      title: 'Double It', topic: 'Basics', difficulty: 'Easy', order: 1, hints: ['Multiply by 2.', 'int.Parse reads a number.'],
      tests: [{ input: '2\n', output: '' }, { input: '5\n', output: '' }, { input: '0\n', output: '', hidden: true }, { input: '-3\n', output: '', hidden: true }, { input: '100\n', output: '', hidden: true }],
    }));
    writeFile(dir, 'description.md', `# Double It\n\n${'Read a whole number and print it doubled. '.repeat(8)}`);
    writeFile(dir, 'Starter.cs', 'int n = int.Parse(Console.ReadLine());\n// TODO: print n doubled\n');
    writeFile(dir, 'Solution.cs', 'int n = int.Parse(Console.ReadLine());\nConsole.WriteLine(n * 2);\n');
    const report = await validateChallenges([root], { generate: true });
    assert.equal(report.challenges[0].ok, true, report.challenges[0].problems.join('\n'));
    assert.deepEqual(loadChallenge(dir).tests.map((x) => x.output), ['4\n', '10\n', '0\n', '-6\n', '200\n']);
  });

  it('runs C# notebook cells, with shared definitions placed after the statements', async (t) => {
    if (!(await needsDotnet(t))) return;
    const dir = tempDir();
    const cell = (text: string) => ({ cell_type: 'code', execution_count: null, metadata: { vscode: { languageId: 'csharp' } }, outputs: [], source: [text] });
    writeFile(dir, 'lesson.ipynb', JSON.stringify({
      cells: [
        cell('// shared\nint Twice(int x) => 2 * x;\nrecord Point(int X, int Y);\n'),
        cell('Console.WriteLine(Twice(21));\nConsole.WriteLine(new Point(1, 2));\n'),
        cell('Console.WriteLine(Nope());\n'),
      ],
      metadata: { language_info: { name: 'csharp' } }, nbformat: 4, nbformat_minor: 5,
    }));
    const { problems, cellsRun } = await notebookProblems(dir, undefined, () => undefined);
    assert.equal(cellsRun, 3, 'C# cells run without a JDK');
    assert.ok(problems.some((p) => /cell 3 does not compile/.test(p)), problems.join('\n'));
    assert.ok(!problems.some((p) => /cell [12]\b/.test(p)), problems.join('\n'));
  });

  it('runs a quiz snippet as it is: top-level statements are already a program', () => {
    assert.equal(quizProgram('Console.WriteLine(7 / 2);', 'csharp'), 'Console.WriteLine(7 / 2);\n');
  });

  it('checks the C# setup by building and running a test program', async (t) => {
    const sdk = await findDotnet();
    if (!sdk || sdk.major < MIN_DOTNET_MAJOR) return t.skip('no .NET 10 SDK on this machine');
    const report = await checkCSharpSetup(undefined);
    assert.ok(report.ok, report.ok ? '' : report.message);
    assert.equal(report.ok && report.version, sdk.version);
  });

  it('builds every program with Sphinx\'s UTF-8 console setup, without touching the student\'s file', async (t) => {
    const sdk = await findDotnet();
    if (!sdk || sdk.major < MIN_DOTNET_MAJOR) return t.skip('no .NET 10 SDK on this machine');
    const dir = fs.mkdtempSync(path.join(require('os').tmpdir(), 'sphinx-cs-utf8-'));
    const file = path.join(dir, 'Main.cs');
    const code = 'Console.WriteLine(typeof(SphinxConsoleEncoding).Name);\n';
    fs.writeFileSync(file, code);
    const built = await compileCSharp(file, sdk);
    assert.ok(built.ok, built.ok ? '' : JSON.stringify(built));
    assert.equal(fs.readFileSync(file, 'utf8'), code);
    assert.deepEqual(fs.readdirSync(dir), ['Main.cs'], 'nothing is added to the student\'s folder');
    if (built.ok) fs.rmSync(built.outDir, { recursive: true, force: true });
    fs.rmSync(dir, { recursive: true, force: true });
  });

  it('keeps looking past an SDK older than 10, and says why a dotnet that exists cannot start', async (t) => {
    const real = await findDotnet();
    if (process.platform === 'win32' || !real || real.major < MIN_DOTNET_MAJOR) return t.skip('needs a .NET 10 SDK and a Unix shell');
    const dir = fs.mkdtempSync(path.join(require('os').tmpdir(), 'sphinx-fake-dotnet-'));
    const old = path.join(dir, 'dotnet-old');
    fs.writeFileSync(old, '#!/bin/sh\necho "8.0.100 [/fake/sdk]"\n', { mode: 0o755 });
    clearDotnetCache();
    assert.equal((await findDotnet(old))?.version, real.version, 'an SDK 8 in the setting does not stop the search');
    const broken = path.join(dir, 'dotnet-broken');
    fs.writeFileSync(broken, 'not a program', { mode: 0o644 });
    clearDotnetCache();
    assert.equal((await findDotnet(broken))?.version, real.version, 'a dotnet that cannot start is skipped');
    fs.rmSync(dir, { recursive: true, force: true });
    clearDotnetCache();
  });
});

