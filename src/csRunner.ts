// Builds and tests a student's Main.cs with the .NET SDK, as a file-based app (.NET 10 or newer: a single .cs file
// with top-level statements, no project). The program is built once and the build is run for each test. Has no
// dependency on the vscode API, so the validator and the command line reuse it.
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { exec } from './exec';
import { language, tr } from './i18n';
import type { CompileMessage } from './cRunner';

/** The oldest .NET SDK that runs a single .cs file without a project. */
export const MIN_DOTNET_MAJOR = 10;

export interface DotnetSdk {
  /** The dotnet command (a full path when it was found outside PATH). */
  command: string;
  /** The newest SDK installed, such as "10.0.100". */
  version: string;
  major: number;
}

/** Where to look for dotnet: the setting, PATH, then the usual install folders. */
export function dotnetCandidates(setting?: string): string[] {
  const exe = process.platform === 'win32' ? 'dotnet.exe' : 'dotnet';
  const home = os.homedir();
  const dirs = [
    process.env.DOTNET_ROOT,
    path.join(home, '.dotnet'),
    process.platform === 'win32' ? path.join(process.env.ProgramFiles ?? 'C:\\Program Files', 'dotnet') : undefined,
    process.platform === 'darwin' ? '/usr/local/share/dotnet' : undefined,
    process.platform === 'linux' ? '/usr/share/dotnet' : undefined,
    process.platform === 'linux' ? '/usr/lib/dotnet' : undefined,
  ].filter((d): d is string => !!d);
  return [...(setting?.trim() ? [setting.trim()] : []), 'dotnet', ...dirs.map((d) => path.join(d, exe))];
}

/** The compiler's message language: the student's language in Sphinx (the build server may have started in another). */
function uiLanguage(): string {
  return language() === 'pt-br' ? 'pt-BR' : 'en';
}

/** The environment every dotnet command runs with: no telemetry or banners, the student's language for compiler
 * messages, and invariant culture, so a program prints 3.5 (not 3,5) and double.Parse("2.5") is 2.5 everywhere. */
export function dotnetEnvironment(): NodeJS.ProcessEnv {
  return {
    ...process.env,
    DOTNET_CLI_TELEMETRY_OPTOUT: '1',
    DOTNET_NOLOGO: '1',
    DOTNET_SKIP_FIRST_TIME_EXPERIENCE: '1',
    DOTNET_SYSTEM_GLOBALIZATION_INVARIANT: '1',
    DOTNET_CLI_UI_LANGUAGE: uiLanguage(),
  };
}

/** Added to every build: makes the program read and write UTF-8. On Windows, .NET otherwise uses the console's
 * code page (such as 437), so ✓, accents and other symbols come out as "?". */
const CONSOLE_SUPPORT = `// Added by Sphinx to every C# build, next to the student's file: read and write UTF-8 on every system.
#pragma warning disable CA2255
static class SphinxConsoleEncoding
{
    [System.Runtime.CompilerServices.ModuleInitializer]
    internal static void Init()
    {
        var utf8 = new System.Text.UTF8Encoding(false);
        try { System.Console.OutputEncoding = utf8; } catch (System.IO.IOException) { }
        try { System.Console.InputEncoding = utf8; } catch (System.IO.IOException) { }
    }
}
`;

/**
 * A Directory.Build.props that adds CONSOLE_SUPPORT to the build, passed with -p:DirectoryBuildPropsPath so the
 * student's folder and file stay untouched (and their line numbers in error messages too).
 */
export function consoleSupportProps(dir = path.join(os.tmpdir(), 'sphinx-cs-support')): string {
  const source = path.join(dir, 'SphinxConsoleEncoding.cs');
  const props = path.join(dir, 'Sphinx.Build.props');
  const xml = `<Project>\n  <ItemGroup>\n    <Compile Include="${source.replace(/&/g, '&amp;')}" Visible="false" />\n  </ItemGroup>\n</Project>\n`;
  fs.mkdirSync(dir, { recursive: true });
  for (const [file, text] of [[source, CONSOLE_SUPPORT], [props, xml]]) {
    if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== text) {
      fs.writeFileSync(file, text);
    }
  }
  return props;
}

const sdkCache = new Map<string, Promise<DotnetSdk | undefined>>();

export function clearDotnetCache(): void {
  sdkCache.clear();
}

/** The newest SDK a dotnet command reports, from "10.0.100 [/usr/local/share/dotnet/sdk]" lines. */
export function newestSdk(listSdks: string): { version: string; major: number } | undefined {
  const versions = listSdks
    .split('\n')
    .map((line) => /^(\d+)\.(\d+)\.(\d+)\S*\s/.exec(line.trim() + ' '))
    .filter((m): m is RegExpExecArray => !!m)
    .map((m) => ({ version: m[0].trim(), key: [+m[1], +m[2], +m[3]] }));
  versions.sort((a, b) => a.key[0] - b.key[0] || a.key[1] - b.key[1] || a.key[2] - b.key[2]);
  const newest = versions[versions.length - 1];
  return newest && { version: newest.version, major: newest.key[0] };
}

/** A candidate that exists but could not start (no permission, a broken file…), kept for the "missing" message. */
let startupProblem: string | undefined;

async function probe(command: string): Promise<DotnetSdk | undefined> {
  const r = await exec(command, ['--list-sdks'], { cwd: os.tmpdir(), timeoutMs: 30_000, env: dotnetEnvironment() });
  if (r.spawnError) {
    // ENOENT means "not here"; anything else (EACCES, EPERM…) means it is here but can't run, which installing
    // the SDK again won't fix.
    if ((r.spawnError as NodeJS.ErrnoException).code !== 'ENOENT') {
      startupProblem ??= `${command}: ${r.spawnError.message}`;
    }
    return undefined;
  }
  if (r.code !== 0) {
    return undefined;
  }
  const newest = newestSdk(r.stdout);
  return newest && { command, ...newest };
}

/** True for a candidate written as a path (checked on disk first), false for a command name found through PATH. */
function isPath(candidate: string): boolean {
  return path.isAbsolute(candidate) || /[\\/]/.test(candidate);
}

/**
 * The first dotnet with an SDK new enough (MIN_DOTNET_MAJOR), preferring the setting. When there is none, the first
 * older SDK found (for the message), or undefined. Only a supported SDK is remembered, so installing one during
 * the session is picked up on the next run.
 */
export function findDotnet(setting?: string): Promise<DotnetSdk | undefined> {
  const key = setting?.trim() ?? '';
  let found = sdkCache.get(key);
  if (!found) {
    found = (async () => {
      startupProblem = undefined;
      let outdated: DotnetSdk | undefined;
      for (const candidate of dotnetCandidates(setting)) {
        if (isPath(candidate) && !fs.existsSync(candidate)) {
          continue;
        }
        const sdk = await probe(candidate);
        if (sdk && sdk.major >= MIN_DOTNET_MAJOR) {
          return sdk;
        }
        outdated ??= sdk;
      }
      sdkCache.delete(key);
      return outdated;
    })();
    sdkCache.set(key, found);
  }
  return found;
}

/** What to tell a student with no SDK, or with one older than .NET 10. */
export function dotnetMissing(sdk?: DotnetSdk): string {
  if (!sdk && startupProblem) {
    return tr(
      `Found dotnet, but it could not start (${startupProblem}). Check that the file can be run, or point "sphinx.csharp.dotnet" in Settings to a dotnet that works.`,
      `O dotnet foi encontrado, mas não conseguiu iniciar (${startupProblem}). Confira se o arquivo pode ser executado, ou aponte "sphinx.csharp.dotnet" nas configurações para um dotnet que funcione.`,
    );
  }
  return sdk
    ? tr(
        `C# challenges need the .NET ${MIN_DOTNET_MAJOR} SDK or newer, but the newest one installed is ${sdk.version}. Install a newer SDK from https://dotnet.microsoft.com/download, then restart VS Code.`,
        `Os desafios de C# precisam do SDK do .NET ${MIN_DOTNET_MAJOR} ou mais novo, mas o mais novo instalado é o ${sdk.version}. Instale um SDK mais novo em https://dotnet.microsoft.com/download e reinicie o VS Code.`,
      )
    : tr(
        `Could not find the .NET SDK, which C# challenges need (version ${MIN_DOTNET_MAJOR} or newer). Install it from https://dotnet.microsoft.com/download (the SDK, not only the runtime), then restart VS Code, or set "sphinx.csharp.dotnet" in Settings to your dotnet command.`,
        `Não foi possível encontrar o SDK do .NET, que os desafios de C# precisam (versão ${MIN_DOTNET_MAJOR} ou mais nova). Instale em https://dotnet.microsoft.com/download (o SDK, não só o runtime) e reinicie o VS Code, ou defina "sphinx.csharp.dotnet" nas configurações com o seu comando dotnet.`,
      );
}

/** Errors and warnings for `fileName`, from lines such as "…/Main.cs(4,23): error CS0103: The name 'x' … [project]". */
export function parseDotnetOutput(raw: string, fileName: string): { errors: CompileMessage[]; warnings: CompileMessage[] } {
  const errors: CompileMessage[] = [];
  const warnings: CompileMessage[] = [];
  const seen = new Set<string>();
  for (const line of raw.split(/\r?\n/)) {
    const m = /([^\s(]+)\((\d+),(\d+)\): (error|warning) (\w+): (.*?)(?: \[[^\]]*\])?\s*$/.exec(line.trim());
    if (!m || path.basename(m[1]) !== fileName || seen.has(line.trim())) {
      continue;
    }
    seen.add(line.trim());
    (m[4] === 'error' ? errors : warnings).push({ line: +m[2], column: +m[3], message: `${m[5]}: ${m[6]}` });
  }
  return { errors, warnings };
}

export type CSharpBuild =
  | { ok: true; outDir: string; dll: string; warnings: CompileMessage[] }
  | { ok: false; kind: 'toolMissing'; message: string }
  | { ok: false; kind: 'compileError'; errors: CompileMessage[]; raw: string };

/**
 * Builds a single .cs file into a fresh temp folder. Nullable warnings are off: `string s = Console.ReadLine();`
 * is how beginners start, and warnings about it would only get in the way. On success the caller deletes `outDir`.
 */
export async function compileCSharp(file: string, sdk: DotnetSdk | undefined): Promise<CSharpBuild> {
  if (!sdk || sdk.major < MIN_DOTNET_MAJOR) {
    return { ok: false, kind: 'toolMissing', message: dotnetMissing(sdk) };
  }
  const outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sphinx-cs-'));
  const name = path.basename(file);
  const build = await exec(
    sdk.command,
    ['build', path.resolve(file), '-o', outDir, '-nologo', '-v', 'q', '-clp:NoSummary', '-p:Nullable=disable', `-p:PreferredUILang=${uiLanguage()}`, `-p:DirectoryBuildPropsPath=${consoleSupportProps()}`],
    // From Sphinx's own folder: the dotnet command picks its SDK from a global.json in the working folder or above,
    // and one above the student's folder could pin an SDK older than the one checked here.
    { cwd: outDir, timeoutMs: 180_000, env: dotnetEnvironment() },
  );
  const raw = (build.stdout + build.stderr).trim();
  const { errors, warnings } = parseDotnetOutput(raw, name);
  if (build.spawnError || build.code !== 0) {
    fs.rmSync(outDir, { recursive: true, force: true });
    if (build.spawnError) {
      return { ok: false, kind: 'toolMissing', message: dotnetMissing() };
    }
    // A file with no statements has no entry point: say so plainly instead of "no suitable static Main method".
    if (!errors.length && /\bCS5001\b/.test(raw)) {
      const message = tr(
        'CS5001: the program has no statements to run yet. Write at least one line of code, such as Console.WriteLine("Hi");',
        'CS5001: o programa ainda não tem nenhuma instrução para rodar. Escreva pelo menos uma linha de código, como Console.WriteLine("Oi");',
      );
      return { ok: false, kind: 'compileError', errors: [{ line: 1, column: 1, message }], raw: `${name}(1,1): ${message}` };
    }
    return { ok: false, kind: 'compileError', errors, raw: errors.length ? errors.map((e) => `${name}(${e.line},${e.column}): ${e.message}`).join('\n') : raw };
  }
  return { ok: true, outDir, dll: path.join(outDir, `${path.parse(name).name}.dll`), warnings };
}

/** "The program stopped with FormatException: … (line 3)", from an unhandled exception's report. */
export function explainCSharpCrash(stderr: string, code: number | null, fileName = 'Main.cs'): string | undefined {
  // An unhandled exception ends the process with an error code, or (on macOS and Linux) with SIGABRT, when the
  // code is null: the report in stderr says which.
  if (code === 0) {
    return undefined;
  }
  const m = /Unhandled exception\.\s*(?:[\w.]+\.)?(\w+): ([^\r\n]*)/.exec(stderr);
  if (!m) {
    return undefined;
  }
  const where = new RegExp(`${fileName.replace('.', '\\.')}:line (\\d+)`).exec(stderr);
  const line = where ? tr(` (line ${where[1]})`, ` (linha ${where[1]})`) : '';
  return tr(`The program stopped with ${m[1]}: ${m[2]}${line}`, `O programa parou com ${m[1]}: ${m[2]}${line}`);
}

/** The result of building and running a one-line program with the SDK that was found. */
export type CSharpSetupReport =
  | { ok: true; command: string; version: string; seconds: number }
  | { ok: false; message: string; command?: string; version?: string };

/**
 * Finds the SDK (the setting, then PATH, then the usual folders), then builds and runs a tiny program, since an
 * SDK can be present but broken (a missing workload, no write access to the temp folder…). No vscode dependency,
 * so a test can call it.
 */
export async function checkCSharpSetup(setting: string | undefined): Promise<CSharpSetupReport> {
  clearDotnetCache();
  const sdk = await findDotnet(setting);
  if (!sdk || sdk.major < MIN_DOTNET_MAJOR) {
    return { ok: false, message: dotnetMissing(sdk), command: sdk?.command, version: sdk?.version };
  }
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sphinx-cs-check-'));
  const started = Date.now();
  try {
    const file = path.join(dir, 'Main.cs');
    fs.writeFileSync(file, 'Console.WriteLine(2.5);\n');
    const built = await compileCSharp(file, sdk);
    if (!built.ok) {
      const detail = built.kind === 'compileError' ? built.raw : built.message;
      return { ok: false, command: sdk.command, version: sdk.version, message: tr(`The .NET SDK ${sdk.version} was found but could not build a test program:\n${detail}`, `O SDK do .NET ${sdk.version} foi encontrado, mas não conseguiu compilar um programa de teste:\n${detail}`) };
    }
    try {
      const run = await exec(sdk.command, [built.dll], { cwd: built.outDir, timeoutMs: 30_000, env: dotnetEnvironment() });
      if (run.code !== 0 || run.stdout.trim() !== '2.5') {
        return { ok: false, command: sdk.command, version: sdk.version, message: tr(`The test program built but did not run as expected: ${(run.stdout + run.stderr).trim() || `exit code ${run.code}`}`, `O programa de teste compilou mas não rodou como esperado: ${(run.stdout + run.stderr).trim() || `código de saída ${run.code}`}`) };
      }
    } finally {
      fs.rmSync(built.outDir, { recursive: true, force: true });
    }
    return { ok: true, command: sdk.command, version: sdk.version, seconds: (Date.now() - started) / 1000 };
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}
