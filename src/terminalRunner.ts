// Runs a student's program in an interactive VS Code terminal, so they can type input themselves
// and see exactly what it prints. Implemented as a Pseudoterminal so it behaves the same with any
// shell and OS, and uses the same compiler flags and locale as the tests.
import { tr } from './i18n';
import { ChildProcess, spawn } from 'child_process';
import * as fs from 'fs';
import * as path from 'path';
import * as vscode from 'vscode';
import { RunOutcome, compileJava, javaCommand, javacMajorVersion } from './runner';
import { CompileMessage, compileC, explainCrash, findCCompiler, runEnvironment } from './cRunner';
import { compileCSharp, dotnetEnvironment, explainCSharpCrash, findDotnet } from './csRunner';
import { BOLD, CYAN, DIM, GREEN, RED, RESET, YELLOW, bannerLines, keyHints, seconds } from './terminalBanner';

const crlf = (s: string) => s.replace(/\r?\n/g, '\r\n');
/** Clears the current line, to replace "Compiling…" with how it went. */
const CLEAR_LINE = '\r\x1b[2K';

type Built =
  | { command: string; args: string[]; cwd: string; env?: NodeJS.ProcessEnv; warnings: CompileMessage[] }
  | { failed: Extract<RunOutcome, { kind: 'toolMissing' | 'compileError' }> };

export class ProgramTerminal implements vscode.Pseudoterminal {
  private readonly writeEmitter = new vscode.EventEmitter<string>();
  private readonly closeEmitter = new vscode.EventEmitter<number | void>();
  readonly onDidWrite = this.writeEmitter.event;
  readonly onDidClose = this.closeEmitter.event;

  private child: ChildProcess | undefined;
  private outDir: string | undefined;
  private line = '';
  private finished = false;
  private stopped = false;
  /** Set by close(): a terminal closed while its program was still compiling must not start it. */
  private closed = false;
  /** Whether the cursor is at the start of a line, where typed input gets its ❯ marker. */
  private atLineStart = true;
  /** Whether the line being typed already has its marker. */
  private marked = false;
  private startedAt = 0;

  /** The program's error output, kept to explain a C crash when it ends. */
  private stderr = '';

  constructor(
    private readonly file: string,
    private readonly options: { title?: string; javaHome?: string; cCompiler?: string; cPortableDirs?: string[]; dotnet?: string },
    private readonly onCompiled: (outcome: RunOutcome | undefined) => void,
  ) {}

  private get language(): 'java' | 'c' | 'csharp' {
    return this.file.endsWith('.cs') ? 'csharp' : this.file.endsWith('.c') ? 'c' : 'java';
  }

  /** The language and the compiler that will build it, such as "C# · .NET SDK 11.0.100", for the banner. */
  private async toolchain(): Promise<string> {
    switch (this.language) {
      case 'c': {
        const compiler = await findCCompiler(this.options.cCompiler, this.options.cPortableDirs);
        return compiler ? `C · ${compiler.version}` : 'C';
      }
      case 'csharp': {
        const sdk = await findDotnet(this.options.dotnet);
        return sdk ? `C# · .NET SDK ${sdk.version}` : 'C#';
      }
      default: {
        const major = await javacMajorVersion(this.options.javaHome);
        return major ? `Java · JDK ${major}` : 'Java';
      }
    }
  }

  /** Compiles the student's file: the command that runs it, or the outcome when it doesn't compile. */
  private async build(): Promise<Built> {
    if (this.language === 'c') {
      const compiler = await findCCompiler(this.options.cCompiler, this.options.cPortableDirs);
      const compiled = await compileC(this.file, compiler);
      if (!compiled.ok) {
        return { failed: compiled.kind === 'toolMissing' ? { kind: 'toolMissing', tool: 'c', message: compiled.message } : { kind: 'compileError', errors: compiled.errors, raw: compiled.raw } };
      }
      this.outDir = compiled.outDir;
      return { command: compiled.exe, args: [], cwd: compiled.outDir, env: runEnvironment(compiler!), warnings: compiled.warnings };
    }
    if (this.language === 'csharp') {
      const sdk = await findDotnet(this.options.dotnet);
      const compiled = await compileCSharp(this.file, sdk);
      if (!compiled.ok) {
        return { failed: compiled.kind === 'toolMissing' ? { kind: 'toolMissing', tool: 'csharp', message: compiled.message } : { kind: 'compileError', errors: compiled.errors, raw: compiled.raw } };
      }
      this.outDir = compiled.outDir;
      return { command: sdk!.command, args: [compiled.dll], cwd: compiled.outDir, env: dotnetEnvironment(), warnings: compiled.warnings };
    }
    const compiled = await compileJava(this.file, this.options.javaHome);
    if (!compiled.ok) {
      return { failed: compiled.outcome };
    }
    this.outDir = compiled.outDir;
    return { ...javaCommand(compiled.outDir, this.options.javaHome), cwd: compiled.outDir, warnings: [] };
  }

  private write(text: string): void {
    this.writeEmitter.fire(text);
  }

  /** Writes the program's own output, keeping track of whether it ended its line. */
  private output(text: string): void {
    if (text) {
      this.atLineStart = text.endsWith('\n');
      this.marked = false;
      this.write(text);
    }
  }

  private finish(mark: string, message: string): void {
    this.finished = true;
    this.cleanup();
    const took = this.startedAt ? ` ${DIM}· ${seconds(Date.now() - this.startedAt)}${RESET}` : '';
    this.write(`${this.atLineStart ? '' : '\r\n'}\r\n${mark} ${message}${took}\r\n${DIM}${tr('Press any key to close this terminal.', 'Aperte qualquer tecla para fechar este terminal.')}${RESET}\r\n`);
  }

  private cleanup(): void {
    if (this.outDir) {
      fs.rmSync(this.outDir, { recursive: true, force: true });
      this.outDir = undefined;
    }
  }

  async open(initialDimensions?: vscode.TerminalDimensions): Promise<void> {
    const columns = initialDimensions?.columns ?? 80;
    const name = path.basename(this.file);
    const banner = bannerLines({ title: this.options.title ?? name, toolchain: await this.toolchain() }, columns);
    this.write(banner.join('\r\n') + '\r\n\r\n');
    this.write(`${DIM}◌ ${tr(`Compiling ${name}…`, `Compilando ${name}…`)}${RESET}`);
    const compileStarted = Date.now();
    const built = await this.build();
    if (this.closed) {
      this.cleanup();
      return;
    }
    if ('failed' in built) {
      this.onCompiled(built.failed);
      const o = built.failed;
      this.write(`${CLEAR_LINE}${RED}✗ ${o.kind === 'compileError' ? tr(`${name} did not compile:`, `${name} não compilou:`) : tr('Could not compile.', 'Não foi possível compilar.')}${RESET}\r\n\r\n`);
      this.write(RED + crlf(o.kind === 'compileError' ? o.raw : o.message) + RESET + '\r\n');
      if (o.kind === 'compileError' && o.hint) {
        this.write(`\r\n${crlf(o.hint)}\r\n`);
      }
      this.finished = true;
      this.write(`\r\n${DIM}${tr('Fix the errors above and run again.', 'Corrija os erros acima e rode de novo.')} ${tr('Press any key to close this terminal.', 'Aperte qualquer tecla para fechar este terminal.')}${RESET}\r\n`);
      return;
    }
    this.onCompiled(built.warnings.length ? { kind: 'tests', results: [], warnings: built.warnings } : undefined);
    this.write(`${CLEAR_LINE}${GREEN}✓${RESET} ${tr(`${name} compiled in ${seconds(Date.now() - compileStarted)}`, `${name} compilado em ${seconds(Date.now() - compileStarted)}`)}\r\n`);
    for (const w of built.warnings) {
      this.write(`${YELLOW}⚠ ${tr(`Warning, line ${w.line}`, `Aviso, linha ${w.line}`)}: ${crlf(w.message)}${RESET}\r\n`);
    }
    this.write(keyHints().join('\r\n') + '\r\n');
    this.write(`${DIM}${'─'.repeat(Math.max(10, Math.min(columns, banner.length > 2 ? 72 : columns)))}${RESET}\r\n`);

    this.startedAt = Date.now();
    const child = spawn(built.command, built.args, { cwd: built.cwd, windowsHide: true, env: built.env ?? process.env });
    this.child = child;
    child.stdout.setEncoding('utf8');
    child.stderr.setEncoding('utf8');
    child.stdout.on('data', (d: string) => this.output(crlf(d)));
    child.stderr.on('data', (d: string) => {
      this.stderr = (this.stderr + d).slice(-64 * 1024);
      this.atLineStart = d.endsWith('\n');
      this.marked = false;
      this.write(RED + crlf(d) + RESET);
    });
    child.stdin.on('error', () => undefined);
    child.on('error', (e) => this.finish(`${RED}✗${RESET}`, tr(`Could not start the program: ${e.message}.`, `Não foi possível iniciar o programa: ${e.message}.`)));
    child.on('close', (code, signal) => {
      const crash = this.stopped
        ? undefined
        : this.language === 'c'
          ? explainCrash(this.stderr, code, signal, name)
          : this.language === 'csharp'
            ? explainCSharpCrash(this.stderr, code, name)
            : undefined;
      if (crash && !this.finished) {
        this.write(`${this.atLineStart ? '' : '\r\n'}\r\n${RED}✗ ${crlf(crash)}${RESET}\r\n`);
        this.atLineStart = true;
      }
      if (!this.finished) {
        if (signal || this.stopped) {
          this.finish(`${YELLOW}■${RESET}`, tr('Program stopped.', 'Programa parado.'));
        } else {
          this.finish(code === 0 ? `${GREEN}✓${RESET}` : `${RED}✗${RESET}`, tr(`Program exited with code ${code}.`, `O programa terminou com código ${code}.`));
        }
      }
    });
  }

  handleInput(data: string): void {
    if (this.finished) {
      this.closeEmitter.fire();
      return;
    }
    const stdin = this.child?.stdin;
    if (!stdin || stdin.writableEnded) {
      return;
    }
    // Drop arrow keys and other escape sequences; treat pasted newlines like Enter.
    const input = data.replace(/\x1b\[[0-9;?]*[A-Za-z~]/g, '').replace(/\x1b./g, '').replace(/\r\n|\n/g, '\r');
    for (const ch of input) {
      if (ch === '\r') {
        this.write('\r\n');
        stdin.write(this.line + '\n');
        this.line = '';
        this.atLineStart = true;
        this.marked = false;
      } else if (ch === '\x7f' || ch === '\b') {
        if (this.line.length > 0) {
          this.line = Array.from(this.line).slice(0, -1).join('');
          this.write('\b \b');
        }
      } else if (ch === '\x03') {
        this.write('^C');
        this.stopped = true;
        this.child?.kill();
        return;
      } else if (ch === '\x04') {
        if (this.line) {
          stdin.write(this.line);
          this.line = '';
        }
        stdin.end();
        return;
      } else if (ch >= ' ') {
        // Input typed at the start of a line gets a marker, so it stands apart from what the program prints.
        if (!this.marked && this.atLineStart) {
          this.write(`${CYAN}❯${RESET} `);
        }
        this.marked = true;
        this.line += ch;
        this.write(`${CYAN}${BOLD}${ch}${RESET}`);
      }
    }
  }

  close(): void {
    this.closed = true;
    this.child?.kill();
    this.cleanup();
  }
}

let current: vscode.Terminal | undefined;

/** Opens a terminal that compiles and runs `file` interactively, replacing any previous one. */
export function runInTerminal(options: {
  title: string;
  file: string;
  javaHome?: string;
  cCompiler?: string;
  cPortableDirs?: string[];
  dotnet?: string;
  onCompiled: (outcome: RunOutcome | undefined) => void;
}): void {
  current?.dispose();
  current = vscode.window.createTerminal({
    name: `▶ ${options.title}`,
    pty: new ProgramTerminal(options.file, options, options.onCompiled),
    iconPath: new vscode.ThemeIcon('play'),
  });
  current.show();
}
