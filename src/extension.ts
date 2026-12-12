import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import * as vscode from 'vscode';
import { AiHints } from './ai/hints';
import { createChallenge, createLesson, createSubject, createUnit, validateFolder } from './authoring';
import { isSphinxLauncher, launcherScript, onPath, userBinDir, writeLauncher } from './cliInstall';
import { BACKUP_KEYS, BackupState, createBackup, mergeState, planFiles, readBackup, summarize, writeFiles } from './backup';
import { ChallengePanel, PanelAction, PanelExamInfo, examStatusText } from './challengePanel';
import { Challenge, codeFileName, loadChallenges } from './challenges';
import { Progress } from './progress';
import { SafeState } from './safeState';
import { RunOutcome, javacMajorVersion, normalizeOutput, runChallengeCode } from './runner';
import { runInTerminal } from './terminalRunner';
import { ExamManager } from './examSession';
import { importContent, libraryRoots, removeImported } from './importer';
import { QuizController, QuizProgress } from './quizController';
import { QuizDefinition, loadQuizzes } from './quizzes';
import { PathItem, Requirement, TESTS_TOPIC, buildPath, nextInPath, pathItemTitle, requirementStatus, solvedToUnlock, subjectOf, unitKey, unmetRequirements } from './path';
import { DEFAULT_SUBJECT, LockRule, SubjectDef, UnitDef, addTeacherSubjects, stricterLock, allSubjects, findSubject, loadSubjects, removeUnitFromSubjectFile, setSubjects, subjectContentRoots, subjectGroup, subjectTitle } from './subjects';
import { LessonDefinition, loadLessons } from './lessons';
import { LessonPanel, LessonProgress } from './lessonPanel';
import { CONTROLLER_ID, copyLessonNotebook, lessonNotebookFile, registerNotebookController } from './notebook';
import { language, plural, setLanguage, tr } from './i18n';
import { JavaSetup } from './javaSetup';
import { clearJavaCache } from './runner';
import { clearCCompilerCache } from './cRunner';
import { CSetup } from './cSetup';
import { CSharpSetup } from './csharpSetup';
import { BonusResult, evaluateBonuses } from './bonus';
import { formatVerification, verifyResults } from './examVerify';
import { ExamDefinition, ExamQuestion, PREVIEW_SUFFIX, examChallengeId, loadExams, parseExamChallengeId, previewOf } from './exams';
import { ChallengeNode, ChallengeTreeProvider, GroupMode } from './treeView';
import { Origin, TeacherNode, TeacherTreeProvider, sourceFile } from './teacherView';
import { exportPack } from './exporter';
import { ClassReport, buildClassReport, examsInResults, findResultsFiles, readResults } from './classResults';
import { ClassResultsPanel } from './classResultsPanel';


/**
 * Until 1.0.0 the extension id was class-plugin.sphynx. VS Code gives the new id an empty storage
 * folder, so bring the old one's imported library and saved solutions along (once, best effort).
 */
export function migrateOldStorage(storage: string): void {
  const old = path.join(path.dirname(storage), 'class-plugin.sphynx');
  for (const dir of ['library', 'solutions']) {
    const from = path.join(old, dir);
    const to = path.join(storage, dir);
    if (fs.existsSync(from) && !fs.existsSync(to)) {
      try {
        fs.mkdirSync(storage, { recursive: true });
        fs.cpSync(from, to, { recursive: true });
      } catch {
        // Nothing to lose: the old folder stays where it was.
      }
    }
  }
}

/** What activate() returns. Used by the integration tests to check the extension's state. */
export interface SphinxApi {
  progress: Progress;
  lessonProgress: LessonProgress;
  lessons(): LessonDefinition[];
  teacherTree: TeacherTreeProvider;
  /** The `sphinx` launcher on the PATH of VS Code's terminals (for the integration tests). */
  cliLauncher: string;
  /** The challenge panel's current HTML (for the integration tests). */
  panelHtml: () => string | undefined;
  /** Re-grades results files (the class dashboard's "Verify all"). */
  verifyFiles(files: string[]): Promise<{ file: string; matches: boolean; recomputed?: number; error?: string }[]>;
  view(): 'student' | 'teacher';
  quizProgress: QuizProgress;
  examManager: ExamManager;
  tree: ChallengeTreeProvider;
  challenges(): Challenge[];
  quizzes(): QuizDefinition[];
  exams(): ExamDefinition[];
  codePath(c: Challenge): string;
  /** Moves a challenge's code out of the description's column, as when it is opened (for tests). */
  moveCodeBesideDescription(file: string): Promise<vscode.TextEditor | undefined>;
  /** The last Run or Submit result of a challenge (for tests). */
  lastOutcome(id: string): RunOutcome | undefined;
}

/**
 * Until 1.1.0 Sphinx was spelled "Sphynx", and its saved state used "sphynx." keys. Move them to
 * "sphinx." keys once; the old key is removed so a later reset isn't undone by copying it again.
 */
export function migrateSphynxState(state: vscode.Memento): void {
  for (const key of state.keys().filter((k) => k.startsWith('sphynx.'))) {
    const renamed = `sphinx.${key.slice('sphynx.'.length)}`;
    if (state.get(renamed) === undefined) {
      void state.update(renamed, state.get(key));
    }
    void state.update(key, undefined);
  }
}

export function activate(context: vscode.ExtensionContext): SphinxApi {
  migrateOldStorage(context.globalStorageUri.fsPath);
  // Progress, quiz scores and exam sessions share one guarded view of the global state.
  const store = new SafeState(context.globalState);
  migrateSphynxState(store);
  const progress = new Progress(store);
  const output = vscode.window.createOutputChannel('Sphinx');
  const diagnostics = vscode.languages.createDiagnosticCollection('sphinx');
  let challenges: Challenge[] = [];
  let exams: ExamDefinition[] = [];
  let quizzes: QuizDefinition[] = [];
  let lessons: LessonDefinition[] = [];
  const quizProgress = new QuizProgress(store);
  const lessonProgress = new LessonProgress(store);
  const running = new Set<string>();
  /** Last (redacted) Run/Submit result per challenge, used as context for AI hints. */
  const lastOutcome = new Map<string, RunOutcome>();
  /** The last bonus check of each challenge, for AI hints. */
  const lastBonus = new Map<string, BonusResult[]>();
  const ai = new AiHints(context);

  const examManager = new ExamManager(context, (examId) => examCodeDir(examId), (exam, q) => gradeExamQuestion(exam, q), store);
  const javaSetup = new JavaSetup(output, () => javaHome(), () => javaStyle());
  // Teachers' preview attempts (see previewOf) are listed in the teacher view only.
  const tree = new ChallengeTreeProvider(
    () => challenges,
    progress,
    () => exams.filter((e) => !e.preview),
    examManager,
    () => quizzes,
    quizProgress,
    () => javaSetup.problems(),
    () => lessons,
    lessonProgress,
    (subject) => context.workspaceState.get<string>(`sphinx.resume.${subject}`),
  );
  javaSetup.onDidChange(() => tree.refresh());
  const GROUP_KEY = 'sphinx.groupBy';
  tree.mode = context.globalState.get<GroupMode>(GROUP_KEY, 'path');
  const SUBJECT_KEY = 'sphinx.subject';
  tree.subject = store.get<string>(SUBJECT_KEY, DEFAULT_SUBJECT);
  /** The units an item needs, with the student's progress in each. */
  const requirementsOf = (requires: string[]) => requirementStatus(requires, challenges, (id) => progress.isSolved(id));
  tree.locks = { lockedBy: (item, done) => lockedBy(item, done), rule: (item) => lockRuleFor(item) };
  async function rememberPractice(item: Challenge | LessonDefinition | QuizDefinition): Promise<void> {
    if (currentView() === 'teacher') {
      return;
    }
    await context.workspaceState.update(`sphinx.resume.${subjectOf(item)}`, item.id);
    tree.refresh();
  }
  async function clearResumeItems(): Promise<void> {
    const keys = context.workspaceState.keys().filter((key) => key.startsWith('sphinx.resume.'));
    await Promise.all(keys.map((key) => context.workspaceState.update(key, undefined)));
    tree.refresh();
  }
  const quizController = new QuizController(context.extensionUri, quizProgress, examManager, () => quizzes, () => exams, requirementsOf, (quiz) =>
    allowedToOpen(quiz, quiz.title, !!quizProgress.get(quiz.id)), rememberPractice,
  );
  const lessonPanel = new LessonPanel(context.extensionUri, (msg, lesson) => void onLessonMessage(msg.type, lesson));
  const treeView = vscode.window.createTreeView('sphinx.list', { treeDataProvider: tree, showCollapseAll: true });

  // Student or teacher view. Both live in the Sphinx sidebar; a context key shows one of them.
  const VIEW_KEY = 'sphinx.view';
  /** Where an item comes from, shown in the teacher view. */
  const origin = (dir: string): Origin => {
    const inside = (parent: string) => path.resolve(dir).startsWith(path.resolve(parent) + path.sep);
    if (inside(context.extensionPath)) {
      return 'builtIn';
    }
    return inside(libraryDir()) ? 'imported' : 'folder';
  };
  /** The folders of the lessons, challenges, quizzes and tests that belong to a unit. */
  const unitItemDirs = (key: string): string[] => [
    ...challenges.filter((c) => (c.topic === TESTS_TOPIC ? c.unit : c.topic) === key).map((c) => c.dir),
    ...quizzes.filter((q) => q.topic === key).map((q) => q.dir),
    ...lessons.filter((l) => l.topic === key).map((l) => l.dir),
  ];
  const teacherTree = new TeacherTreeProvider(
    () => challenges,
    () => quizzes,
    () => exams,
    origin,
    examManager,
    (exam) => exams.find((e) => e.id === exam.id + PREVIEW_SUFFIX),
    () => lessons,
    (key) => unitItemDirs(key).length,
  );
  /** Re-grades results files for the class dashboard's "Verify all". */
  async function verifyFiles(files: string[]): Promise<{ file: string; matches: boolean; recomputed?: number; error?: string }[]> {
    const out: { file: string; matches: boolean; recomputed?: number; error?: string }[] = [];
    for (const file of files) {
      try {
        const { javaHome: jh, ...cOptions } = runnerOptions();
        const report = await verifyResults(file, exams, jh, cOptions);
        out.push({ file, matches: report.matches, recomputed: report.recomputed });
      } catch (e) {
        out.push({ file, matches: false, error: (e as Error).message });
      }
    }
    return out;
  }
  const classPanel = new ClassResultsPanel(context.extensionUri, verifyFiles);
  context.subscriptions.push({ dispose: () => classPanel.dispose() });
  /** Exams whose preview was started in this session (later sessions find them through their saved state). */
  const previewing = new Set<string>();
  const teacherView = vscode.window.createTreeView('sphinx.teacher', { treeDataProvider: teacherTree, showCollapseAll: true });
  const currentView = (): 'student' | 'teacher' => (store.get<string>(VIEW_KEY) === 'teacher' ? 'teacher' : 'student');
  async function setView(view: 'student' | 'teacher'): Promise<void> {
    await store.update(VIEW_KEY, view);
    await vscode.commands.executeCommand('setContext', 'sphinx.view', view);
    await vscode.commands.executeCommand(view === 'teacher' ? 'sphinx.teacher.focus' : 'sphinx.list.focus');
  }
  void vscode.commands.executeCommand('setContext', 'sphinx.view', currentView());
  const panel = new ChallengePanel(context.extensionUri, progress, (action, c) => handlePanelAction(action, c));
  const status = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Left, 100);
  status.command = 'sphinx.list.focus';
  status.tooltip = tr('Sphinx: open the challenge list', 'Sphinx: abrir a lista de desafios');
  status.show();

  panel.examInfo = (c) => panelExamInfo(c);
  panel.requirements = (c) => requirementsOf(c.requires);
  context.subscriptions.push(output, diagnostics, treeView, teacherView, status, examManager, quizController, { dispose: () => panel.dispose() }, { dispose: () => lessonPanel.dispose() });

  const config = () => vscode.workspace.getConfiguration('sphinx');
  void migrateLegacySettings();
  const javaHome = () => config().get<string>('java.home', '').trim() || undefined;
  const javaStyle = () => config().get<'modern' | 'classic'>('java.style', 'modern');
  const starterFor = (c: Challenge) => (c.language === 'java' && javaStyle() === 'classic' ? c.starterCodeClassic : c.starterCode);
  /** The C compiler: the sphinx.c.compiler setting and the portable compilers Sphinx downloaded (see cSetup.ts). */
  const cCompilerSetting = () => config().get<string>('c.compiler', '').trim() || undefined;
  const cSetup = new CSetup(path.join(context.globalStorageUri.fsPath, 'compilers'), cCompilerSetting, output, () => refreshCli());
  const dotnetSetting = () => config().get<string>('csharp.dotnet', '').trim() || undefined;
  const runnerOptions = () => ({ javaHome: javaHome(), cCompiler: cCompilerSetting(), cPortableDirs: cSetup.portableDirs(), dotnet: dotnetSetting() });
  const csharpSetup = new CSharpSetup(dotnetSetting, output);

  function notebookLesson(notebook?: vscode.NotebookDocument): LessonDefinition | undefined {
    if (!notebook || notebook.uri.scheme !== 'file') {
      return undefined;
    }
    const relative = path.relative(path.join(codeRoot(), 'notebooks'), notebook.uri.fsPath);
    const parts = relative.split(path.sep);
    if (parts.length === 1) {
      return lessons.find((item) => `${item.id}.ipynb` === relative);
    }
    if (parts.length === 3 && /^lesson(?:\.[\w-]+)?\.ipynb$/.test(parts[2])) {
      return lessons.find((item) => item.id === parts[0] && item.notebookRevision && parts[1] === `v${item.notebookRevision}`);
    }
    return undefined;
  }

  const notebookController = registerNotebookController({
    findChallenge: (id) => findChallenge(id),
    runnerOptions,
    onChallengeResult: (c, solved) => progress.recordAttempt(c.id, solved),
  });
  const lessonAction = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Left, 101);
  lessonAction.command = 'sphinx.finishNotebookLesson';

  function lessonActionText(lesson: LessonDefinition): string {
    const next = nextItem(lesson);
    if (!next && lessonProgress.isRead(lesson.id)) {
      return tr('Lesson complete', 'Lição concluída');
    }
    const label = lessonProgress.isRead(lesson.id) ? tr('Continue', 'Continuar') : tr('Finish lesson', 'Concluir lição');
    return next ? `${label} → ${pathItemTitle(next)}` : label;
  }

  function updateLessonAction(): void {
    const lesson = notebookLesson(vscode.window.activeNotebookEditor?.notebook);
    if (lesson) {
      lessonAction.text = `$(check) ${lessonActionText(lesson)}`;
      lessonAction.show();
    } else {
      lessonAction.hide();
    }
  }

  function notebookOpened(editor?: vscode.NotebookEditor): void {
    const lesson = notebookLesson(editor?.notebook);
    if (lesson) {
      void lessonProgress.markStarted(lesson.id);
    }
    updateLessonAction();
  }

  context.subscriptions.push(
    notebookController,
    lessonAction,
    vscode.window.onDidChangeActiveNotebookEditor(notebookOpened),
    lessonProgress.onDidChange(updateLessonAction),
    vscode.notebooks.registerNotebookCellStatusBarItemProvider('jupyter-notebook', {
      onDidChangeCellStatusBarItems: lessonProgress.onDidChange,
      provideCellStatusBarItems(cell) {
        if (cell.index !== cell.notebook.cellCount - 1) {
          return undefined;
        }
        const lesson = notebookLesson(cell.notebook);
        if (lesson) {
          const action = new vscode.NotebookCellStatusBarItem(lessonActionText(lesson), vscode.NotebookCellStatusBarAlignment.Left);
          action.command = { command: 'sphinx.finishNotebookLesson', title: action.text, arguments: [cell.notebook.uri] };
          return action;
        }
        return undefined;
      },
    }),
    vscode.commands.registerCommand('sphinx.finishNotebookLesson', async (uri?: vscode.Uri) => {
      const notebook = uri ? vscode.workspace.notebookDocuments.find((doc) => doc.uri.toString() === uri.toString()) : vscode.window.activeNotebookEditor?.notebook;
      const lesson = notebookLesson(notebook);
      if (!lesson) {
        return;
      }
      await lessonProgress.markRead(lesson.id);
      const next = nextItem(lesson);
      if (next) {
        await openPathItem(next);
      }
    }),
  );

  // The `sphinx` command line (cli.ts). A launcher in Sphinx's storage is on the PATH of VS Code's terminals;
  // "Install 'sphinx' Command" copies it to a folder on the user's PATH. Both are rewritten on every start and
  // when settings change, so they follow updates (the extension's folder changes with each version).
  const CLI_KEY = 'sphinx.cliInstalledAt';
  const cliDir = path.join(context.globalStorageUri.fsPath, 'cli');
  const cliScript = () =>
    launcherScript(process.platform, process.execPath, path.join(context.extensionPath, 'out', 'cli.js'), {
      SPHINX_JAVA_HOME: javaHome(),
      SPHINX_C_COMPILER: cCompilerSetting(),
      SPHINX_C_PORTABLE_DIRS: cSetup.portableDirs().join(path.delimiter),
      SPHINX_DOTNET: dotnetSetting(),
      SPHINX_LANG: config().get<string>('language', 'en'),
    });
  function refreshCli(): void {
    try {
      const script = cliScript();
      writeLauncher(cliDir, process.platform, script);
      const installed = context.globalState.get<string>(CLI_KEY);
      if (installed && isSphinxLauncher(installed)) {
        writeLauncher(path.dirname(installed), process.platform, script);
      }
    } catch (e) {
      output.appendLine(`[cli] ${(e as Error).message}`);
    }
    const env = context.environmentVariableCollection;
    env.clear();
    if (config().get<boolean>('terminalCommand', true)) {
      env.description = tr('Adds the `sphinx` command to the terminal.', 'Acrescenta o comando `sphinx` ao terminal.');
      env.prepend('PATH', cliDir + path.delimiter);
    }
  }
  refreshCli();

  /** "Install 'sphinx' Command": copies the launcher to a folder on the user's PATH, so any terminal has it. */
  async function installCli(): Promise<void> {
    const dir = userBinDir(process.platform, os.homedir(), process.env.LOCALAPPDATA);
    const target = path.join(dir, process.platform === 'win32' ? 'sphinx.cmd' : 'sphinx');
    if (fs.existsSync(target) && !isSphinxLauncher(target)) {
      vscode.window.showWarningMessage(tr(`${target} already exists and wasn't written by Sphinx, so it was left alone.`, `${target} já existe e não foi escrito pelo Sphinx, então foi deixado como está.`));
      return;
    }
    const install = tr('Install', 'Instalar');
    const answer = await vscode.window.showInformationMessage(
      tr("Install the 'sphinx' command for every terminal?", "Instalar o comando 'sphinx' para todos os terminais?"),
      {
        modal: true,
        detail: tr(
          `A small launcher is written to ${target}. It runs Sphinx with VS Code itself, so nothing else is installed, and no admin rights are needed. VS Code's own terminal already has the command. "Uninstall 'sphinx' Command" removes it.`,
          `Um pequeno lançador é escrito em ${target}. Ele roda o Sphinx com o próprio VS Code, então nada mais é instalado, e não é preciso permissão de administrador. O terminal do próprio VS Code já tem o comando. "Desinstalar o comando 'sphinx'" o remove.`,
        ),
      },
      install,
    );
    if (answer !== install) {
      return;
    }
    try {
      const file = writeLauncher(dir, process.platform, cliScript());
      await context.globalState.update(CLI_KEY, file);
      output.appendLine(`[cli] installed ${file}`);
    } catch (e) {
      vscode.window.showErrorMessage(tr(`Could not install the command: ${(e as Error).message}`, `Não foi possível instalar o comando: ${(e as Error).message}`));
      return;
    }
    if (process.platform !== 'win32' && !onPath(dir, process.env.PATH, process.platform)) {
      const line = 'export PATH="$HOME/.local/bin:$PATH"';
      const copy = tr('Copy the Line', 'Copiar a linha');
      const choice = await vscode.window.showWarningMessage(
        tr(
          `Installed in ${dir}, which isn't on your PATH yet. Add this line to ~/.zshrc (or ~/.bashrc), then open a new terminal: ${line}`,
          `Instalado em ${dir}, que ainda não está no seu PATH. Acrescente esta linha ao ~/.zshrc (ou ~/.bashrc) e abra um terminal novo: ${line}`,
        ),
        copy,
      );
      if (choice === copy) {
        await vscode.env.clipboard.writeText(line);
      }
      return;
    }
    vscode.window.showInformationMessage(tr("Installed. Open a new terminal and run 'sphinx help'.", "Instalado. Abra um terminal novo e rode 'sphinx help'."));
  }

  async function uninstallCli(): Promise<void> {
    const installed = context.globalState.get<string>(CLI_KEY);
    if (!installed || !isSphinxLauncher(installed)) {
      await context.globalState.update(CLI_KEY, undefined);
      vscode.window.showInformationMessage(tr("The 'sphinx' command isn't installed outside VS Code.", "O comando 'sphinx' não está instalado fora do VS Code."));
      return;
    }
    fs.rmSync(installed, { force: true });
    await context.globalState.update(CLI_KEY, undefined);
    output.appendLine(`[cli] removed ${installed}`);
    vscode.window.showInformationMessage(tr(`Removed ${installed}. VS Code's own terminal still has the command.`, `${installed} foi removido. O terminal do próprio VS Code continua com o comando.`));
  }
  let jdkChecked = false;

  /** Modern starter code needs JDK 25+. Offer to switch to classic once per session if the JDK is older. */
  async function checkJdkForStyle(): Promise<void> {
    if (jdkChecked || javaStyle() !== 'modern') {
      return;
    }
    jdkChecked = true;
    const major = await javacMajorVersion(javaHome());
    if (major === undefined || major >= 25) {
      return;
    }
    const classicLabel = tr('Use Classic Java', 'Usar Java clássico');
    const downloadLabel = tr('Download JDK 25+', 'Baixar o JDK 25+');
    const choice = await vscode.window.showWarningMessage(
      tr(
        `Your JDK is version ${major}, but the modern Java starter code (void main(), IO.println) needs JDK 25 or newer.`,
        `Seu JDK é a versão ${major}, mas o código inicial em Java moderno (void main(), IO.println) precisa do JDK 25 ou mais novo.`,
      ),
      classicLabel,
      downloadLabel,
    );
    if (choice === classicLabel) {
      await config().update('java.style', 'classic', vscode.ConfigurationTarget.Global);
      vscode.window.showInformationMessage(
        tr(
          'Classic Java starter code will be used for new challenges. Use "Reset Code to Starter" to switch a challenge you already opened.',
          'O código inicial em Java clássico será usado nos novos desafios. Use "Restaurar código" para trocar um desafio que você já abriu.',
        ),
      );
    } else if (choice === downloadLabel) {
      vscode.env.openExternal(vscode.Uri.parse('https://adoptium.net/temurin/releases/'));
    }
  }

  function reload(): void {
    // Subjects first: they define the units the rest of the content is sorted into. Teachers' folders
    // and imported packs can add subjects, or units to a built-in subject.
    const extra = config().get<string[]>('extraChallengePaths', []);
    const builtInSubjects = loadSubjects([path.join(context.extensionPath, 'subjects')]);
    const teacherSubjects = addTeacherSubjects(builtInSubjects.subjects, [...extra, path.join(libraryDir(), 'subjects')]);
    const subjectLoad = { errors: [...builtInSubjects.errors, ...teacherSubjects.errors] };
    setSubjects(teacherSubjects.subjects);
    if (!findSubject(tree.subject)) {
      tree.subject = DEFAULT_SUBJECT;
    }
    const builtIn = [
      ...['challenges', 'custom', 'tests', 'exams', 'quizzes'].map((dir) => path.join(context.extensionPath, dir)),
      ...allSubjects().flatMap(subjectContentRoots),
      ...libraryRoots(libraryDir()),
    ];
    const result = loadChallenges([...builtIn, ...extra]);
    challenges = result.challenges;
    const quizResult = loadQuizzes([...builtIn, ...extra]);
    quizzes = quizResult.quizzes;
    const lessonResult = loadLessons([...builtIn, ...extra]);
    lessons = lessonResult.lessons;
    const examResult = loadExams([...builtIn, ...extra], challenges, quizzes);
    const previews = examResult.exams.filter((e) => previewing.has(e.id) || examManager.state(e.id + PREVIEW_SUFFIX)).map(previewOf);
    exams = [...examResult.exams, ...previews];
    const errors = [...subjectLoad.errors, ...result.errors.filter((e) => !e.endsWith('folder not found')), ...quizResult.errors, ...lessonResult.errors, ...examResult.errors];
    if (errors.length) {
      errors.forEach((e) => output.appendLine(`[challenges] ${e}`));
      vscode.window.showWarningMessage(
        tr('Some challenges, quizzes or exams could not be loaded. See the "Sphinx" output for details.', 'Alguns desafios, quizzes ou provas não puderam ser carregados. Veja os detalhes na saída "Sphinx".'),
      );
    }
    updateLessonAction();
    examManager.setExams(exams);
    tree.refresh();
    teacherTree.refresh();
    updateStatus();
  }

  function updateStatus(): void {
    // Progress of the subject shown in the sidebar.
    const mine = challenges.filter((c) => subjectOf(c) === tree.subject);
    const solved = progress.solvedCount(mine.map((c) => c.id));
    const subject = findSubject(tree.subject);
    status.text = `$(mortar-board) ${solved}/${mine.length} ${tr('solved', 'resolvidos')}`;
    status.tooltip = tr(`Sphinx: ${subject ? subjectTitle(subject) : ''}. Click to open the list.`, `Sphinx: ${subject ? subjectTitle(subject) : ''}. Clique para abrir a lista.`);
    // With several subjects, the header names the one shown ("Sphinx: CS Fundamentals").
    treeView.title = allSubjects().length > 1 && subject ? subjectTitle(subject) : tr('Challenges', 'Desafios');
    treeView.message = challenges.length ? undefined : 'No challenges found.';
  }

  /** Folder holding one sub-folder (with a Main.java or main.c) per challenge. */
  function codeRoot(): string {
    const configured = config().get<string>('codeFolder', '').trim();
    if (configured) {
      return configured.replace(/^~(?=$|[\\/])/, process.env.HOME ?? process.env.USERPROFILE ?? '~');
    }
    const ws = vscode.workspace.workspaceFolders?.[0];
    if (ws) {
      // Code used to be saved in sphynx/ (the old spelling) and, before that, tech-challenges/.
      // Keep using an old folder if it exists and sphinx/ doesn't.
      const current = path.join(ws.uri.fsPath, 'sphinx');
      const legacy = ['sphynx', 'tech-challenges'].map((dir) => path.join(ws.uri.fsPath, dir)).find((dir) => fs.existsSync(dir));
      return !fs.existsSync(current) && legacy ? legacy : current;
    }
    return path.join(context.globalStorageUri.fsPath, 'solutions');
  }

  /** Where imported challenges, tests and exams are copied. */
  function libraryDir(): string {
    return path.join(context.globalStorageUri.fsPath, 'library');
  }

  function examCodeDir(examId: string): string {
    return path.join(codeRoot(), 'exams', examId);
  }

  function codePath(c: Challenge): string {
    const t = parseExamChallengeId(c.id);
    const name = codeFileName(c.language);
    return t ? path.join(examCodeDir(t.examId), t.questionId, name) : path.join(codeRoot(), c.id, name);
  }

  /** Practice challenges plus every exam question. */
  function findChallenge(id: string): Challenge | undefined {
    for (const q of exams.flatMap((t) => t.questions)) {
      if (q.kind === 'challenge' && q.challenge.id === id) {
        return q.challenge;
      }
    }
    return challenges.find((c) => c.id === id);
  }

  function examFor(c: Challenge): { exam: ExamDefinition; question: ExamQuestion } | undefined {
    const ids = parseExamChallengeId(c.id);
    const exam = ids && exams.find((t) => t.id === ids.examId);
    const question = exam?.questions.find((q) => q.id === ids!.questionId);
    return exam && question ? { exam, question } : undefined;
  }

  function panelExamInfo(c: Challenge): PanelExamInfo | undefined {
    const tq = examFor(c);
    if (!tq) {
      return undefined;
    }
    const s = examManager.state(tq.exam.id);
    return {
      examTitle: tq.exam.title,
      mode: tq.exam.mode,
      points: tq.question.points,
      earned: s?.questions[tq.question.id]?.bestEarned ?? 0,
      submissionsLeft: examManager.submissionsLeft(tq.exam, tq.question.id),
      maxSubmissions: tq.exam.maxSubmissions,
      started: !!s,
      finished: !!s?.finishedAt,
      noCopy: tq.exam.restrictions.blockCopy,
    };
  }

  function postExamStatus(c: Challenge): void {
    const info = panelExamInfo(c);
    if (info && panel.current?.id === c.id) {
      panel.post({ type: 'examStatus', text: examStatusText(info), ...info });
    }
  }

  function challengeForFile(file: string): Challenge | undefined {
    if (path.basename(file) !== codeFileName('java') && path.basename(file) !== codeFileName('c')) {
      return undefined;
    }
    const rel = path.relative(codeRoot(), path.dirname(file));
    if (!rel || rel.startsWith('..') || path.isAbsolute(rel)) {
      return undefined;
    }
    const parts = rel.split(path.sep);
    if (parts.length === 3 && parts[0] === 'exams') {
      return findChallenge(`exam:${parts[1]}:${parts[2]}`);
    }
    return parts.length === 1 ? challenges.find((c) => c.id === rel) : undefined;
  }

  /** Grades an exam question's current code against all its tests (used when an exam is finished). */
  async function gradeExamQuestion(_exam: ExamDefinition, q: ExamQuestion): Promise<RunOutcome | undefined> {
    if (q.kind !== 'challenge') {
      return undefined;
    }
    const file = codePath(q.challenge);
    if (!fs.existsSync(file)) {
      return undefined;
    }
    const outcome = await runChallengeCode({
      file,
      tests: q.challenge.tests,
      mustContain: q.challenge.mustContain,
      mustNotContain: q.challenge.mustNotContain,
      timeLimitMs: q.challenge.timeLimitMs,
      ...runnerOptions(),
    });
    return outcome.kind === 'toolMissing' ? undefined : outcome;
  }

  function ensureCodeFile(c: Challenge): string {
    const file = codePath(c);
    if (!fs.existsSync(file)) {
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, starterFor(c));
    }
    return file;
  }

  /** Accepts a challenge id (tree click), a tree node (context menu), or nothing (current/active/quick pick). */
  async function resolveChallenge(arg: unknown): Promise<Challenge | undefined> {
    if (typeof arg === 'string') {
      return findChallenge(arg);
    }
    if (arg && typeof arg === 'object' && (arg as ChallengeNode).kind === 'examQuestion') {
      const q = (arg as { question: ExamQuestion }).question;
      return q.kind === 'challenge' ? q.challenge : undefined;
    }
    if (arg && typeof arg === 'object' && (arg as ChallengeNode).kind === 'challenge') {
      return (arg as { challenge: Challenge }).challenge;
    }
    const editor = vscode.window.activeTextEditor;
    const fromEditor = editor && challengeForFile(editor.document.uri.fsPath);
    if (fromEditor) {
      return fromEditor;
    }
    if (panel.current) {
      return panel.current;
    }
    const pick = await vscode.window.showQuickPick(
      challenges.map((c) => ({
        label: `${progress.isSolved(c.id) ? '$(pass-filled)' : '$(circle-large-outline)'} ${c.title}`,
        description: `${c.topic} · ${c.difficulty}`,
        challenge: c,
      })),
      { placeHolder: tr('Choose a challenge', 'Escolha um desafio') },
    );
    return pick?.challenge;
  }

  /** How strictly an item's prerequisites lock it: the stricter of the setting and its subject's subject.json. */
  function lockRuleFor(item: { topic?: string; unit?: string; subject?: string }): LockRule {
    const setting = config().get<string>('lockPrerequisites', 'off');
    return stricterLock(setting === 'half' || setting === 'all' ? setting : 'off', findSubject(subjectOf(item))?.lock ?? 'off');
  }

  /** The required units an item still needs before it opens: none when it isn't locked. Items already done never lock. */
  function lockedBy(item: { requires?: string[]; topic?: string; unit?: string; subject?: string }, done: boolean): Requirement[] {
    return done ? [] : unmetRequirements(item.requires ?? [], challenges, (id) => progress.isSolved(id), lockRuleFor(item));
  }

  /**
   * Whether a practice item may open. A locked one says what to finish first and offers the next
   * challenge there. The teacher view opens everything.
   */
  async function allowedToOpen(item: { requires?: string[]; topic?: string; unit?: string; subject?: string }, title: string, done: boolean): Promise<boolean> {
    const unmet = currentView() === 'teacher' ? [] : lockedBy(item, done);
    if (!unmet.length) {
      return true;
    }
    const rule = lockRuleFor(item);
    const needs = unmet.map((r) => tr(`${r.label} (${r.solved} of ${solvedToUnlock(r, rule)} challenges solved)`, `${r.label} (${r.solved} de ${solvedToUnlock(r, rule)} desafios resolvidos)`));
    const inUnit = (c: Challenge) => unitKey(c.topic === TESTS_TOPIC ? c.unit : c.topic) === unmet[0].unit;
    const next = challenges.filter((c) => inUnit(c) && !progress.isSolved(c.id)).sort((a, b) => Number(a.topic === TESTS_TOPIC) - Number(b.topic === TESTS_TOPIC) || a.order - b.order)[0];
    const go = next && tr(`Open ${next.title}`, `Abrir ${next.title}`);
    const choice = await vscode.window.showInformationMessage(
      tr(`🔒 "${title}" opens once you have practised what it needs: ${needs.join('; ')}.`, `🔒 "${title}" abre quando você praticar o que ele precisa: ${needs.join('; ')}.`),
      ...(go ? [go] : []),
    );
    if (go && choice === go) {
      if (subjectOf(next) !== tree.subject) {
        await vscode.commands.executeCommand('sphinx.switchSubject', subjectOf(next));
      }
      await openChallenge(next);
    }
    return false;
  }

  async function openChallenge(c: Challenge): Promise<void> {
    if (c.language === 'java') {
      void checkJdkForStyle();
    }
    const tq = examFor(c);
    if (!tq && !(await allowedToOpen(c, c.title, progress.isSolved(c.id)))) {
      return;
    }
    if (tq && !examManager.state(tq.exam.id) && !(await examManager.start(tq.exam))) {
      return;
    }
    await panel.show(c);
    postExamStatus(c);
    await showCodeBeside(ensureCodeFile(c));
    if (!tq) {
      await rememberPractice(c);
    }
  }

  /** Opens the code in the second column, beside the description. */
  async function showCodeBeside(file: string): Promise<vscode.TextEditor> {
    const editor = await vscode.window.showTextDocument(vscode.Uri.file(file), { viewColumn: vscode.ViewColumn.Two, preview: false });
    return (await moveCodeBesideDescription(file)) ?? editor;
  }

  /**
   * Some editors built on VS Code (seen in Cursor) open the code as a tab in the description's
   * column instead of a second one. Move it to a column on the right, which is created if needed.
   */
  async function moveCodeBesideDescription(file: string): Promise<vscode.TextEditor | undefined> {
    const isCode = (t: vscode.Tab) => t.input instanceof vscode.TabInputText && t.input.uri.fsPath === vscode.Uri.file(file).fsPath;
    const isDescription = (t: vscode.Tab) => t.input instanceof vscode.TabInputWebview && t.input.viewType.endsWith('javaChallenge');
    const shared = vscode.window.tabGroups.all.find((g) => g.tabs.some(isCode) && g.tabs.some(isDescription));
    if (!shared || vscode.window.tabGroups.all.some((g) => g !== shared && g.tabs.some(isCode))) {
      return undefined;
    }
    await vscode.window.showTextDocument(vscode.Uri.file(file), { viewColumn: shared.viewColumn, preview: false });
    await vscode.commands.executeCommand('workbench.action.moveEditorToRightGroup');
    return vscode.window.activeTextEditor;
  }

  async function revealCode(c: Challenge, line?: number, column?: number): Promise<void> {
    const editor = await showCodeBeside(ensureCodeFile(c));
    if (line) {
      const pos = new vscode.Position(Math.max(0, line - 1), Math.max(0, column ?? 0));
      editor.selection = new vscode.Selection(pos, pos);
      editor.revealRange(new vscode.Range(pos, pos), vscode.TextEditorRevealType.InCenterIfOutsideViewport);
    }
  }

  function updateDiagnostics(file: string, outcome: RunOutcome): void {
    const uri = vscode.Uri.file(file);
    // Errors when it doesn't compile; for C, the compiler's warnings too when it does.
    const problems =
      outcome.kind === 'compileError'
        ? outcome.errors.map((e) => ({ ...e, severity: vscode.DiagnosticSeverity.Error }))
        : outcome.kind === 'tests'
          ? (outcome.warnings ?? []).map((e) => ({ ...e, severity: vscode.DiagnosticSeverity.Warning }))
          : [];
    if (!problems.length) {
      diagnostics.delete(uri);
      return;
    }
    diagnostics.set(
      uri,
      problems.map((e) => {
        const pos = new vscode.Position(Math.max(0, e.line - 1), e.column);
        const d = new vscode.Diagnostic(new vscode.Range(pos, pos.translate(0, 1)), e.message, e.severity);
        d.source = file.endsWith('.c') ? 'C' : 'javac';
        return d;
      }),
    );
  }

  /** Hidden tests must not leak their input/expected output to the webview. */
  function redact(outcome: RunOutcome): RunOutcome {
    if (outcome.kind !== 'tests') {
      return outcome;
    }
    return {
      ...outcome,
      results: outcome.results.map((r) => (r.hidden ? { ...r, input: '', expected: '', actual: '' } : r)),
    };
  }

  /** The challenge, quiz or test after `c` in the learning path. */
  function nextItem(item: { id: string; topic?: string; unit?: string; subject?: string }): PathItem | undefined {
    return nextInPath(buildPath(challenges, quizzes, lessons, subjectOf(item)), item.id);
  }

  async function openPathItem(item: PathItem): Promise<void> {
    if (item.kind === 'quiz') {
      await quizController.open(item.quiz.id);
    } else if (item.kind === 'lesson') {
      await openLesson(item.lesson);
    } else {
      await openChallenge(item.challenge);
    }
  }

  const itemTitle = pathItemTitle;

  async function openLesson(lesson: LessonDefinition): Promise<void> {
    const notebook = config().get<boolean>('notebookLessons', true) ? lessonNotebookFile(lesson.dir, language()) : undefined;
    if (notebook) {
      await openLessonNotebook(lesson, notebook);
      await rememberPractice(lesson);
      return;
    }
    const next = nextItem(lesson);
    await lessonPanel.show(lesson, {
      read: lessonProgress.isRead(lesson.id),
      next: next && { title: pathItemTitle(next), kind: next.kind },
      requirements: requirementsOf(lesson.requires),
      bonus: unitChallenges(lesson.topic)
        .filter((c) => c.bonus.length)
        .map((c) => ({ challenge: c.title, goals: c.bonus.map((b) => ({ title: b.title, earned: progress.bonusEarned(c.id).includes(b.id) })) })),
    });
    await rememberPractice(lesson);
  }

  /** Opens the student's copy of a lesson's notebook, with Sphinx's Java runner chosen for it. */
  async function openLessonNotebook(lesson: LessonDefinition, source: string): Promise<void> {
    const root = path.join(codeRoot(), 'notebooks');
    const folder = lesson.notebookRevision ? path.join(root, lesson.id, `v${lesson.notebookRevision}`) : root;
    const name = lesson.notebookRevision ? path.basename(source, '.ipynb') : lesson.id;
    const file = copyLessonNotebook(source, folder, name);
    const doc = await vscode.workspace.openNotebookDocument(vscode.Uri.file(file));
    notebookController.updateNotebookAffinity(doc, vscode.NotebookControllerAffinity.Preferred);
    const editor = await vscode.window.showNotebookDocument(doc, { viewColumn: vscode.ViewColumn.One });
    try {
      await vscode.commands.executeCommand('notebook.selectKernel', { notebookEditor: editor, id: CONTROLLER_ID, extension: context.extension.id });
    } catch {
      // Older VS Code: the student picks "Sphinx: Java" from the kernel picker.
    }
  }

  /** The challenges and tests of a unit, in path order. */
  function unitChallenges(unit: string): Challenge[] {
    const group = buildPath(challenges, quizzes, lessons, subjectOf({ topic: unit })).find((g) => g.key === unit);
    return group ? [...group.challenges, ...group.tests] : [];
  }

  async function onLessonMessage(type: 'done' | 'next', lesson: LessonDefinition): Promise<void> {
    await lessonProgress.markRead(lesson.id);
    lessonPanel.post({ type: 'read' });
    if (type === 'next') {
      const next = nextItem(lesson);
      if (next) {
        await openPathItem(next);
      }
    }
  }

  async function runChallenge(c: Challenge, mode: 'run' | 'submit'): Promise<void> {
    if (running.has(c.id)) {
      return;
    }
    const tq = examFor(c);
    if (tq) {
      const s = examManager.state(tq.exam.id);
      if (!s) {
        vscode.window.showInformationMessage(tr(`Start "${tq.exam.title}" from the Exams group in the sidebar first.`, `Primeiro comece "${tq.exam.title}" no grupo Provas da barra lateral.`));
        return;
      }
      if (s.finishedAt) {
        vscode.window.showInformationMessage(tr(`"${tq.exam.title}" is finished. Your answers are locked.`, `"${tq.exam.title}" terminou. Suas respostas estão bloqueadas.`));
        return;
      }
      if (mode === 'submit') {
        const left = examManager.submissionsLeft(tq.exam, tq.question.id);
        if (left === 0) {
          vscode.window.showWarningMessage(tr('You have no submissions left for this question.', 'Você não tem mais envios para esta questão.'));
          return;
        }
        const submitLabel = tr('Submit', 'Enviar');
        const ok = await vscode.window.showWarningMessage(
          tr(`Submit your answer to "${c.title}"?`, `Enviar sua resposta para "${c.title}"?`),
          {
            modal: true,
            detail: tr(
              `This uses 1 of your ${left} remaining submission${left === 1 ? '' : 's'} for this question. Your best submission counts.`,
              `Isso usa 1 dos seus ${left} envio${left === 1 ? '' : 's'} restante${left === 1 ? '' : 's'} para esta questão. Vale o seu melhor envio.`,
            ),
          },
          submitLabel,
        );
        if (ok !== submitLabel) {
          return;
        }
      }
    }
    running.add(c.id);
    try {
      const file = ensureCodeFile(c);
      const doc = vscode.workspace.textDocuments.find((d) => d.uri.fsPath === file);
      if (doc?.isDirty) {
        await doc.save();
      }
      await panel.show(c);
      panel.post({ type: 'running', mode });

      const version = doc?.version;
      const tests = mode === 'run' ? c.tests.filter((t) => !t.hidden) : c.tests;
      const outcome = await vscode.window.withProgress(
        { location: vscode.ProgressLocation.Window, title: mode === 'run' ? tr('Running sample tests…', 'Rodando os testes de exemplo…') : tr('Submitting…', 'Enviando…') },
        () =>
          runChallengeCode({
            file,
            tests,
            mustContain: c.mustContain,
            mustNotContain: c.mustNotContain,
            timeLimitMs: c.timeLimitMs,
            ...runnerOptions(),
          }),
      );

      updateDiagnostics(file, outcome);
      cSetup.offerAfter(outcome);
      lastOutcome.set(c.id, redact(outcome));
      panel.post({ type: 'result', mode, outcome: redact(outcome), currentCode: doc?.version === version }, c.id);

      if (outcome.kind === 'toolMissing') {
        // For C, the panel shows how to get a compiler (and cSetup offers the portable one on Windows).
        if (outcome.tool === 'csharp') {
          await showDotnetMissing(outcome.message);
        } else if (outcome.tool !== 'c') {
          await showToolMissing(outcome.message);
        }
        return;
      }

      if (tq) {
        if (mode === 'submit') {
          const score = await examManager.recordSubmission(tq.exam, tq.question, outcome, fs.readFileSync(file, 'utf8'));
          panel.post({ type: 'examScore', ...score, points: tq.question.points }, c.id);
        }
        postExamStatus(c);
        return; // exam questions don't count towards practice progress
      }

      const allPassed = outcome.kind === 'tests' && outcome.results.every((r) => r.passed);
      const solvedNow = mode === 'submit' && allPassed;
      const firstSolve = solvedNow && !progress.isSolved(c.id);
      await progress.recordAttempt(c.id, solvedNow);
      updateStatus();

      // Bonus goals: checked once the challenge's own tests pass; they never change whether it is solved.
      let newStars: string[] = [];
      if (solvedNow && c.bonus.length) {
        panel.post({ type: 'bonusRunning' }, c.id);
        const results = await vscode.window.withProgress({ location: vscode.ProgressLocation.Window, title: tr('Checking bonus goals…', 'Verificando os objetivos bônus…') }, () =>
          evaluateBonuses(c, file, runnerOptions()),
        );
        const fresh = await progress.recordBonus(c.id, results.filter((r) => r.achieved).map((r) => r.id));
        newStars = c.bonus.filter((b) => fresh.includes(b.id)).map((b) => b.title);
        panel.post({ type: 'bonus', results, earned: progress.bonusEarned(c.id) }, c.id);
        lastBonus.set(c.id, results);
      }

      const next = solvedNow ? nextItem(c) : undefined;
      if (solvedNow) {
        panel.post({ type: 'solved', next: next && { title: itemTitle(next), quiz: next.kind === 'quiz' } }, c.id);
      }
      if (!firstSolve && newStars.length) {
        vscode.window.showInformationMessage(tr(`⭐ Bonus goal earned on "${c.title}": ${newStars.join(', ')}!`, `⭐ Objetivo bônus conquistado em "${c.title}": ${newStars.join(', ')}!`));
      }
      if (firstSolve) {
        const solved = progress.solvedCount(challenges.map((x) => x.id));
        const stars = newStars.length ? tr(` ⭐ Bonus: ${newStars.join(', ')}.`, ` ⭐ Bônus: ${newStars.join(', ')}.`) : '';
        // Not awaited: the notification can stay open indefinitely and must not block further runs.
        vscode.window
          .showInformationMessage(
            tr(`🎉 "${c.title}" solved! (${solved}/${challenges.length})`, `🎉 "${c.title}" resolvido! (${solved}/${challenges.length})`) + stars,
            ...(next ? [tr(`Next: ${itemTitle(next)}`, `Próximo: ${itemTitle(next)}`)] : []),
          )
          .then((choice) => (choice && next ? openPathItem(next) : undefined));
      }
    } catch (e) {
      output.appendLine(`[run] ${(e as Error).stack ?? e}`);
      vscode.window.showErrorMessage(`Sphinx: ${(e as Error).message}`);
    } finally {
      running.delete(c.id);
    }
  }

  /** The .NET SDK is missing or too old: offer its download page. */
  async function showDotnetMissing(message: string): Promise<void> {
    const downloadLabel = tr('Download the .NET SDK', 'Baixar o SDK do .NET');
    const checkLabel = tr('Check C# Setup', 'Verificar o C#');
    const choice = await vscode.window.showErrorMessage(message, downloadLabel, checkLabel);
    if (choice === downloadLabel) {
      vscode.env.openExternal(vscode.Uri.parse('https://dotnet.microsoft.com/download'));
    } else if (choice === checkLabel) {
      await csharpSetup.check();
    }
  }

  async function showToolMissing(message: string): Promise<void> {
    const downloadLabel = tr('Download JDK', 'Baixar o JDK');
    const checkLabel = tr('Check Java Setup', 'Verificar o Java');
    const chooseLabel = tr('Choose JDK Folder…', 'Escolher a pasta do JDK…');
    const choice = await vscode.window.showErrorMessage(message, downloadLabel, checkLabel, chooseLabel);
    if (choice === downloadLabel) {
      vscode.env.openExternal(vscode.Uri.parse('https://adoptium.net/temurin/releases/'));
    } else if (choice === checkLabel) {
      await javaSetup.checkInteractively();
    } else if (choice === chooseLabel) {
      await javaSetup.chooseJdkFolder();
    }
  }

  /**
   * Runs the student's code once with input they typed in the panel. For experimenting: rules
   * are not checked and it does not count as an attempt.
   */
  async function runCustomInput(c: Challenge, input: string): Promise<void> {
    if (running.has(c.id)) {
      return;
    }
    running.add(c.id);
    try {
      const file = ensureCodeFile(c);
      const doc = vscode.workspace.textDocuments.find((d) => d.uri.fsPath === file);
      if (doc?.isDirty) {
        await doc.save();
      }
      panel.post({ type: 'running', mode: 'custom' });
      const outcome = await vscode.window.withProgress(
        { location: vscode.ProgressLocation.Window, title: tr('Running with your input…', 'Executando com a sua entrada…') },
        () => runChallengeCode({ file, tests: [{ input, output: '' }], timeLimitMs: c.timeLimitMs, ...runnerOptions() }),
      );
      updateDiagnostics(file, outcome);
      cSetup.offerAfter(outcome);
      // When the input is one of the visible examples, we know what the output should be.
      const example = c.tests.find((t) => !t.hidden && normalizeOutput(t.input) === normalizeOutput(input));
      panel.post({ type: 'customResult', outcome, expected: example?.output }, c.id);
      if (outcome.kind === 'toolMissing') {
        await showToolMissing(outcome.message);
      }
    } catch (e) {
      output.appendLine(`[custom] ${(e as Error).stack ?? e}`);
      vscode.window.showErrorMessage(`Sphinx: ${(e as Error).message}`);
    } finally {
      running.delete(c.id);
    }
  }

  async function resetCode(c: Challenge): Promise<void> {
    const resetLabel = tr('Reset', 'Restaurar');
    const answer = await vscode.window.showWarningMessage(
      tr(`Reset "${c.title}" to the starter code? Your current code will be lost.`, `Restaurar "${c.title}" para o código inicial? Seu código atual será perdido.`),
      { modal: true },
      resetLabel,
    );
    if (answer !== resetLabel) {
      return;
    }
    ensureCodeFile(c);
    await restoreStarter(c);
    await revealCode(c);
  }

  /** Puts the starter code back in a challenge's code file, if the student ever opened it. */
  async function restoreStarter(c: Challenge): Promise<boolean> {
    const file = codePath(c);
    const doc = vscode.workspace.textDocuments.find((d) => d.uri.fsPath === file);
    if (doc) {
      const edit = new vscode.WorkspaceEdit();
      edit.replace(doc.uri, new vscode.Range(0, 0, doc.lineCount, 0), starterFor(c));
      await examManager.withoutPasteCheck(() => vscode.workspace.applyEdit(edit));
      await doc.save();
    } else if (!fs.existsSync(file)) {
      return false;
    }
    // Also covers an open editor that hasn't caught up with changes made on disk.
    if (fs.readFileSync(file, 'utf8') !== starterFor(c)) {
      fs.writeFileSync(file, starterFor(c));
    }
    diagnostics.delete(vscode.Uri.file(file));
    return true;
  }

  /** Starter code and no progress, as if the challenge had never been opened. */
  async function resetChallenge(c: Challenge): Promise<void> {
    if (parseExamChallengeId(c.id)) {
      vscode.window.showInformationMessage(tr('Exam questions can\'t be reset.', 'Questões de prova não podem ser restauradas.'));
      return;
    }
    const resetLabel = tr('Reset Challenge', 'Restaurar desafio');
    const answer = await vscode.window.showWarningMessage(
      tr(`Reset "${c.title}"?`, `Restaurar "${c.title}"?`),
      {
        modal: true,
        detail: tr(
          'Your code goes back to the starter code and the challenge\'s progress (solved mark and attempts) is cleared. Your current code will be lost.',
          'Seu código volta para o código inicial e o progresso do desafio (marca de resolvido e tentativas) é apagado. Seu código atual será perdido.',
        ),
      },
      resetLabel,
    );
    if (answer !== resetLabel) {
      return;
    }
    await restoreStarter(c);
    await progress.clear(c.id);
    updateStatus();
    if (panel.current?.id === c.id) {
      await panel.show(c);
    }
  }

  async function resetQuiz(arg: unknown): Promise<void> {
    const id = typeof arg === 'string' ? arg : (arg as { quiz?: QuizDefinition } | undefined)?.quiz?.id;
    const quiz = id ? quizzes.find((q) => q.id === id) : undefined;
    if (!quiz) {
      return;
    }
    const resetLabel = tr('Reset Quiz', 'Restaurar quiz');
    const answer = await vscode.window.showWarningMessage(
      tr(`Reset "${quiz.title}"?`, `Restaurar "${quiz.title}"?`),
      { modal: true, detail: tr('Its best score and attempts are cleared.', 'A melhor nota e as tentativas são apagadas.') },
      resetLabel,
    );
    if (answer !== resetLabel) {
      return;
    }
    await quizProgress.clear(quiz.id);
    if (quizController.isOpen(quiz.id)) {
      await quizController.refresh();
    }
  }

  /** Resets every practice challenge and quiz: progress only, or progress and code. Exams are not touched. */
  async function resetAllChallenges(): Promise<void> {
    const everything = tr('Progress and Code', 'Progresso e código');
    const progressOnly = tr('Progress Only', 'Só o progresso');
    const answer = await vscode.window.showWarningMessage(
      tr('Reset all challenges and quizzes?', 'Restaurar todos os desafios e quizzes?'),
      {
        modal: true,
        detail: tr(
          '"Progress and Code" clears every solved mark, attempt and quiz score, and puts every challenge\'s code back to the starter code: all your code will be lost.\n\n"Progress Only" clears the progress and keeps your code files.\n\nExams are not affected.',
          '"Progresso e código" apaga todas as marcas de resolvido, tentativas e notas de quiz, e volta o código de todos os desafios para o código inicial: todo o seu código será perdido.\n\n"Só o progresso" apaga o progresso e mantém seus arquivos de código.\n\nAs provas não são afetadas.',
        ),
      },
      everything,
      progressOnly,
    );
    if (answer !== everything && answer !== progressOnly) {
      return;
    }
    let restored = 0;
    if (answer === everything) {
      for (const c of challenges) {
        if (await restoreStarter(c)) {
          restored++;
        }
      }
    }
    await progress.reset();
    await quizProgress.reset();
    await lessonProgress.reset();
    await clearResumeItems();
    updateStatus();
    const current = panel.current;
    if (current && !parseExamChallengeId(current.id)) {
      await panel.show(current);
    }
    vscode.window.showInformationMessage(
      answer === everything
        ? tr(`All progress was reset, and ${plural(restored, ['challenge', 'challenges'], ['desafio', 'desafios'])} went back to the starter code.`, `Todo o progresso foi zerado, e o código de ${plural(restored, ['challenge', 'challenges'], ['desafio', 'desafios'])} voltou para o código inicial.`)
        : tr('All progress was reset. Your code files were kept.', 'Todo o progresso foi zerado. Seus arquivos de código foram mantidos.'),
    );
  }

  async function runChallengeInTerminal(c: Challenge): Promise<void> {
    const file = ensureCodeFile(c);
    const doc = vscode.workspace.textDocuments.find((d) => d.uri.fsPath === file);
    if (doc?.isDirty) {
      await doc.save();
    }
    runInTerminal({
      title: c.title,
      file,
      ...runnerOptions(),
      onCompiled: (outcome) => {
        updateDiagnostics(file, outcome ?? { kind: 'tests', results: [] });
        cSetup.offerAfter(outcome);
        if (outcome?.kind === 'toolMissing' && outcome.tool === 'csharp') {
          void showDotnetMissing(outcome.message);
        }
      },
    });
  }

  /** The challenge's bonus goals for the AI tutor: earned ones, and why the last try missed the others. */
  function bonusContext(c: Challenge): { title: string; description: string; achieved: boolean; reason?: string }[] {
    const earned = new Set(progress.bonusEarned(c.id));
    const last = lastBonus.get(c.id) ?? [];
    return c.bonus.map((b) => ({ title: b.title, description: b.description, achieved: earned.has(b.id), reason: last.find((r) => r.id === b.id)?.reason }));
  }

  async function askAiHint(c: Challenge): Promise<void> {
    if (!c.aiHints) {
      vscode.window.showInformationMessage(
        examFor(c)
          ? tr('AI hints are turned off during this closed exam.', 'As dicas de IA ficam desativadas nesta prova fechada.')
          : tr('AI hints are disabled for this challenge.', 'As dicas de IA estão desativadas neste desafio.'),
      );
      return;
    }
    await panel.show(c);
    const file = ensureCodeFile(c);
    const doc = vscode.workspace.textDocuments.find((d) => d.uri.fsPath === file);
    const code = doc ? doc.getText() : fs.readFileSync(file, 'utf8');
    await ai.requestHint(c, code, lastOutcome.get(c.id), {
      onStart: (label) => panel.post({ type: 'aiStart', label }),
      onText: (text) => panel.post({ type: 'aiText', text }),
      onDone: () => panel.post({ type: 'aiDone' }),
      onError: (message) => panel.post({ type: 'aiError', message }),
    }, bonusContext(c));
  }

  function handlePanelAction(action: PanelAction, c: Challenge): void {
    switch (action.type) {
      case 'run':
      case 'submit':
        runChallenge(c, action.type);
        break;
      case 'terminal':
        runChallengeInTerminal(c);
        break;
      case 'custom':
        runCustomInput(c, action.input);
        break;
      case 'aiHint':
        askAiHint(c);
        break;
      case 'aiSetup':
        ai.setup();
        break;
      case 'reset':
        resetCode(c);
        break;
      case 'openCode':
        revealCode(c);
        break;
      case 'goto':
        revealCode(c, action.line, action.column);
        break;
      case 'next': {
        const next = nextItem(c);
        if (next) {
          void openPathItem(next);
        }
        break;
      }
    }
  }

  function updateContextKey(): void {
    const editor = vscode.window.activeTextEditor;
    const isChallenge = !!editor && !!challengeForFile(editor.document.uri.fsPath);
    vscode.commands.executeCommand('setContext', 'sphinx.isChallengeFile', isChallenge);
  }

  const authoringDeps = {
    extensionPath: context.extensionPath,
    output,
    challenges: () => challenges,
    lessons: () => lessons,
    subject: () => tree.subject,
    javaHome,
    reload,
  };

  const importDeps = {
    libraryDir: libraryDir(),
    output,
    challenges: () => challenges,
    exams: () => exams,
    quizzes: () => quizzes,
    lessons: () => lessons,
    reload,
  };

  async function resolveExam(arg: unknown, placeHolder: string, filter: (t: ExamDefinition) => boolean): Promise<ExamDefinition | undefined> {
    if (typeof arg === 'string') {
      return exams.find((t) => t.id === arg);
    }
    if (arg && typeof arg === 'object' && 'exam' in (arg as object)) {
      return (arg as { exam: ExamDefinition }).exam;
    }
    const candidates = exams.filter((t) => !t.preview || examManager.state(t.id)).filter(filter);
    if (candidates.length === 0) {
      vscode.window.showInformationMessage(tr('No matching exam.', 'Nenhuma prova encontrada.'));
      return undefined;
    }
    if (candidates.length === 1) {
      return candidates[0];
    }
    const pick = await vscode.window.showQuickPick(
      candidates.map((t) => ({ label: t.title, description: `${t.durationMinutes} min · ${t.mode}`, exam: t })),
      { placeHolder },
    );
    return pick?.exam;
  }

  /** Clears a teacher's preview attempt (state and answers) after asking. Real attempts are never cleared. */
  async function restartPreview(preview: ExamDefinition): Promise<boolean> {
    if (!preview.preview || !preview.id.endsWith(PREVIEW_SUFFIX)) {
      return false;
    }
    const restartLabel = tr('Restart Preview', 'Recomeçar prévia');
    const answer = await vscode.window.showWarningMessage(
      tr(`Restart your preview of "${preview.title}"?`, `Recomeçar sua prévia de "${preview.title}"?`),
      { modal: true, detail: tr('Its answers and score are cleared. Real attempts are not affected.', 'As respostas e a nota dela são apagadas. Tentativas de verdade não são afetadas.') },
      restartLabel,
    );
    if (answer !== restartLabel) {
      return false;
    }
    await examManager.reset(preview);
    fs.rmSync(examCodeDir(preview.id), { recursive: true, force: true });
    teacherTree.refresh();
    return true;
  }

  /** The file to edit for a teacher's own item; built-in content is part of the extension and can't be edited. */
  function ownFile(node: TeacherNode): string | undefined {
    const file = sourceFile(node);
    if (file && origin(file) === 'builtIn') {
      vscode.window.showInformationMessage(
        tr(
          'Built-in content is part of the extension and can\'t be edited: changes would be lost on the next update. You can try it, use it in exams and see its class results.',
          'O conteúdo incluído faz parte da extensão e não pode ser editado: as mudanças se perderiam na próxima atualização. Você pode testá-lo, usá-lo em provas e ver os resultados da turma.',
        ),
      );
      return undefined;
    }
    return file;
  }

  /**
   * Teachers: deletes one of their own exams, challenges, tests, quizzes or lessons. Imported items are removed
   * from the library (a copy); items from the teacher's own folders go to the Trash. Built-in content can't be deleted.
   */
  async function deleteItem(node?: TeacherNode): Promise<void> {
    if (node?.kind === 'subject') {
      return deleteSubject(node.subject);
    }
    if (node?.kind === 'unit') {
      return deleteUnit(node.subject, node.unit);
    }
    const item =
      node?.kind === 'exam'
        ? { dir: node.exam.dir, title: node.exam.title }
        : node?.kind === 'challenge'
          ? { dir: node.challenge.dir, title: node.challenge.title }
          : node?.kind === 'quiz'
            ? { dir: node.quiz.dir, title: node.quiz.title }
            : node?.kind === 'lesson'
              ? { dir: node.lesson.dir, title: node.lesson.title }
              : undefined;
    if (!item || origin(item.dir) === 'builtIn') {
      return;
    }
    const imported = origin(item.dir) === 'imported';
    // Exams that use this challenge or quiz by id stop loading without it.
    const usedBy = exams
      .filter((e) => !e.preview && e.dir !== item.dir && e.questions.some((q) => (q.kind === 'quiz' ? q.quiz.dir : q.challenge.dir) === item.dir))
      .map((e) => `"${e.title}"`);
    const detail = [
      imported
        ? tr("It's removed from Sphinx's library. The pack you imported it from isn't changed.", 'Ele é removido da biblioteca do Sphinx. O pacote de onde você o importou não muda.')
        : tr(`Its folder is moved to the Trash:\n${item.dir}`, `A pasta dele vai para a Lixeira:\n${item.dir}`),
      ...(usedBy.length
        ? [tr(`It's a question in ${usedBy.join(', ')}, which won't load until you remove that question.`, `Ele é uma questão de ${usedBy.join(', ')}, que não vai carregar até você remover essa questão.`)]
        : []),
      tr("Students' code and results files are kept.", 'O código e os arquivos de resultado dos alunos são mantidos.'),
    ].join('\n\n');
    const deleteLabel = tr('Delete', 'Excluir');
    const answer = await vscode.window.showWarningMessage(tr(`Delete "${item.title}"?`, `Excluir "${item.title}"?`), { modal: true, detail }, deleteLabel);
    if (answer !== deleteLabel) {
      return;
    }
    try {
      if (imported) {
        fs.rmSync(item.dir, { recursive: true, force: true });
      } else {
        await vscode.workspace.fs.delete(vscode.Uri.file(item.dir), { recursive: true, useTrash: true });
      }
      output.appendLine(`[teacher] deleted ${item.dir}`);
    } catch (e) {
      vscode.window.showErrorMessage(tr(`Could not delete "${item.title}": ${(e as Error).message}`, `Não foi possível excluir "${item.title}": ${(e as Error).message}`));
    }
    reload();
  }

  /** Removes a teacher's folder: from Sphinx's library when it was imported, otherwise to the Trash. */
  async function removeFolder(dir: string): Promise<void> {
    if (origin(dir) === 'imported') {
      fs.rmSync(dir, { recursive: true, force: true });
    } else {
      // The integration tests set SPHINX_DELETE_WITHOUT_TRASH so they don't fill the Trash.
      await vscode.workspace.fs.delete(vscode.Uri.file(dir), { recursive: true, useTrash: !process.env.SPHINX_DELETE_WITHOUT_TRASH });
    }
    output.appendLine(`[teacher] deleted ${dir}`);
  }

  /** Teachers: deletes one of their own subjects, with everything in its folder. Built-in subjects can't be deleted. */
  async function deleteSubject(subject: SubjectDef): Promise<void> {
    if (!subject.own || origin(subject.dir) === 'builtIn') {
      vscode.window.showInformationMessage(tr(`${subjectTitle(subject)} is built into Sphinx and can't be deleted.`, `${subjectTitle(subject)} vem com o Sphinx e não pode ser excluída.`));
      return;
    }
    const inside = (dir: string) => path.resolve(dir).startsWith(path.resolve(subject.dir) + path.sep);
    const items = [...challenges.map((c) => c.dir), ...quizzes.map((q) => q.dir), ...lessons.map((l) => l.dir)].filter(inside).length;
    const imported = origin(subject.dir) === 'imported';
    const detail = [
      tr(
        `Its ${plural(subject.units.length, ['unit', 'units'], ['unidade', 'unidades'])} and ${plural(items, ['lesson, challenge, quiz or test', 'lessons, challenges, quizzes and tests'], ['lição, desafio, quiz ou teste', 'lições, desafios, quizzes e testes'])} are deleted with it.`,
        `As ${plural(subject.units.length, ['unit', 'units'], ['unidade', 'unidades'])} e ${plural(items, ['lesson, challenge, quiz or test', 'lessons, challenges, quizzes and tests'], ['lição, desafio, quiz ou teste', 'lições, desafios, quizzes e testes'])} dela são excluídas junto.`,
      ),
      imported
        ? tr("It's removed from Sphinx's library. The pack you imported it from isn't changed.", 'Ela é removida da biblioteca do Sphinx. O pacote de onde você a importou não muda.')
        : tr(`Its folder is moved to the Trash:\n${subject.dir}`, `A pasta dela vai para a Lixeira:\n${subject.dir}`),
      tr("Students' code and results files are kept.", 'O código e os arquivos de resultado dos alunos são mantidos.'),
    ].join('\n\n');
    const deleteLabel = tr('Delete Subject', 'Excluir matéria');
    const answer = await vscode.window.showWarningMessage(tr(`Delete the subject "${subjectTitle(subject)}"?`, `Excluir a matéria "${subjectTitle(subject)}"?`), { modal: true, detail }, deleteLabel);
    if (answer !== deleteLabel) {
      return;
    }
    try {
      await removeFolder(subject.dir);
    } catch (e) {
      vscode.window.showErrorMessage(tr(`Could not delete "${subjectTitle(subject)}": ${(e as Error).message}`, `Não foi possível excluir "${subjectTitle(subject)}": ${(e as Error).message}`));
    }
    reload();
  }

  /**
   * Teachers: deletes a unit they created, in their own subject or added to a built-in one, with its lessons,
   * challenges, quizzes and tests. Built-in units can't be deleted, and neither can a subject's only unit.
   */
  async function deleteUnit(subject: SubjectDef, unit: UnitDef): Promise<void> {
    const name = unit.titles[language()] ?? unit.titles.en;
    if (!unit.dir || origin(unit.dir) === 'builtIn') {
      vscode.window.showInformationMessage(tr(`"${name}" is a built-in unit of ${subjectTitle(subject)} and can't be deleted.`, `"${name}" é uma unidade incluída de ${subjectTitle(subject)} e não pode ser excluída.`));
      return;
    }
    if (subject.own && subject.units.length === 1) {
      vscode.window.showInformationMessage(
        tr(`"${name}" is the only unit of ${subjectTitle(subject)}. Delete the subject instead.`, `"${name}" é a única unidade de ${subjectTitle(subject)}. Exclua a matéria.`),
      );
      return;
    }
    const dirs = unitItemDirs(unit.key).filter((d) => origin(d) !== 'builtIn');
    const detail = [
      dirs.length
        ? tr(
            `Its ${plural(dirs.length, ['lesson, challenge, quiz or test', 'lessons, challenges, quizzes and tests'], ['lição, desafio, quiz ou teste', 'lições, desafios, quizzes e testes'])} go to the Trash (imported ones are removed from Sphinx's library):\n${dirs.join('\n')}`,
            `As ${plural(dirs.length, ['lesson, challenge, quiz or test', 'lessons, challenges, quizzes and tests'], ['lição, desafio, quiz ou teste', 'lições, desafios, quizzes e testes'])} dela vão para a Lixeira (as importadas são removidas da biblioteca do Sphinx):\n${dirs.join('\n')}`,
          )
        : tr('It has no lessons, challenges, quizzes or tests.', 'Ela não tem lições, desafios, quizzes nem testes.'),
      tr(`It's removed from ${path.join(unit.dir, 'subject.json')}.`, `Ela é removida de ${path.join(unit.dir, 'subject.json')}.`),
    ].join('\n\n');
    const deleteLabel = tr('Delete Unit', 'Excluir unidade');
    const answer = await vscode.window.showWarningMessage(tr(`Delete the unit "${name}" from ${subjectTitle(subject)}?`, `Excluir a unidade "${name}" de ${subjectTitle(subject)}?`), { modal: true, detail }, deleteLabel);
    if (answer !== deleteLabel) {
      return;
    }
    try {
      for (const dir of dirs) {
        await removeFolder(dir);
      }
      const left = removeUnitFromSubjectFile(unit.dir, unit.key);
      // A folder that only added units to a built-in subject stops being one when its last unit goes.
      if (left === 0 && !subject.own) {
        fs.rmSync(path.join(unit.dir, 'subject.json'), { force: true });
      }
      output.appendLine(`[teacher] deleted unit ${unit.key} from ${unit.dir}`);
    } catch (e) {
      vscode.window.showErrorMessage(tr(`Could not delete "${name}": ${(e as Error).message}`, `Não foi possível excluir "${name}": ${(e as Error).message}`));
    }
    reload();
  }

  /** Students: saves their progress, code and imported packs in one .zip, to restore on another computer. */
  async function backupProgress(): Promise<void> {
    const date = new Date().toISOString().slice(0, 10);
    const target = await vscode.window.showSaveDialog({
      defaultUri: vscode.Uri.file(path.join(os.homedir(), `sphinx-backup-${date}.zip`)),
      filters: { [tr('Sphinx backup', 'Backup do Sphinx')]: ['zip'] },
      saveLabel: tr('Save Backup', 'Salvar backup'),
      title: tr('Back up your Sphinx progress', 'Fazer backup do seu progresso no Sphinx'),
    });
    if (!target) {
      return;
    }
    try {
      const state: BackupState = Object.fromEntries(BACKUP_KEYS.map((key) => [key, store.get<Record<string, unknown>>(key, {})]));
      const name = store.get<string>('sphinx.studentName', '');
      const backup = createBackup(
        { createdAt: new Date().toISOString(), extensionVersion: String(context.extension.packageJSON.version ?? ''), ...(name ? { student: name } : {}), state },
        codeRoot(),
        libraryDir(),
      );
      fs.writeFileSync(target.fsPath, backup.zip);
      const counts = summarize(readBackup(backup.zip).manifest, []);
      const reveal = tr('Show File', 'Mostrar arquivo');
      const choice = await vscode.window.showInformationMessage(
        tr(
          `Backup saved: ${plural(counts.solved, ['solved challenge', 'solved challenges'], ['desafio resolvido', 'desafios resolvidos'])}, ${plural(backup.codeFiles, ['code file', 'code files'], ['arquivo de código', 'arquivos de código'])} and ${plural(backup.libraryFiles, ['imported file', 'imported files'], ['arquivo importado', 'arquivos importados'])}. Keep it somewhere safe, such as a USB drive or cloud storage.`,
          `Backup salvo: ${plural(counts.solved, ['solved challenge', 'solved challenges'], ['desafio resolvido', 'desafios resolvidos'])}, ${plural(backup.codeFiles, ['code file', 'code files'], ['arquivo de código', 'arquivos de código'])} e ${plural(backup.libraryFiles, ['imported file', 'imported files'], ['arquivo importado', 'arquivos importados'])}. Guarde-o num lugar seguro, como um pen drive ou um armazenamento na nuvem.`,
        ),
        reveal,
      );
      if (choice === reveal) {
        await vscode.commands.executeCommand('revealFileInOS', target);
      }
    } catch (e) {
      vscode.window.showErrorMessage(tr(`Could not save the backup: ${(e as Error).message}`, `Não foi possível salvar o backup: ${(e as Error).message}`));
    }
  }

  /** Students: restores a backup, merging it with this computer's progress so nothing is lost. */
  async function restoreProgress(): Promise<void> {
    const picked = await vscode.window.showOpenDialog({
      canSelectMany: false,
      filters: { [tr('Sphinx backup', 'Backup do Sphinx')]: ['zip'] },
      openLabel: tr('Restore', 'Restaurar'),
      title: tr('Choose a Sphinx backup', 'Escolha um backup do Sphinx'),
    });
    if (!picked?.length) {
      return;
    }
    let parsed: ReturnType<typeof readBackup>;
    try {
      parsed = readBackup(new Uint8Array(fs.readFileSync(picked[0].fsPath)));
    } catch (e) {
      vscode.window.showErrorMessage((e as Error).message);
      return;
    }
    const { manifest, files } = parsed;
    const counts = summarize(manifest, files);
    const plan = planFiles(files, codeRoot(), libraryDir());
    const when = manifest.createdAt ? new Date(manifest.createdAt).toLocaleString(language() === 'pt-br' ? 'pt-BR' : 'en') : '?';
    const detail = [
      tr(
        `Made on ${when}${manifest.student ? ` by ${manifest.student}` : ''}, with Sphinx ${manifest.extensionVersion || '?'}.`,
        `Feito em ${when}${manifest.student ? ` por ${manifest.student}` : ''}, com o Sphinx ${manifest.extensionVersion || '?'}.`,
      ),
      tr(
        `It has ${plural(counts.solved, ['solved challenge', 'solved challenges'], ['desafio resolvido', 'desafios resolvidos'])}, ${plural(counts.quizzes, ['quiz', 'quizzes'], ['quiz', 'quizzes'])}, ${plural(counts.lessons, ['lesson read', 'lessons read'], ['lição lida', 'lições lidas'])}, ${plural(counts.exams, ['exam', 'exams'], ['prova', 'provas'])}, ${plural(counts.codeFiles, ['code file', 'code files'], ['arquivo de código', 'arquivos de código'])} and ${plural(counts.libraryFiles, ['imported file', 'imported files'], ['arquivo importado', 'arquivos importados'])}.`,
        `Ele tem ${plural(counts.solved, ['solved challenge', 'solved challenges'], ['desafio resolvido', 'desafios resolvidos'])}, ${plural(counts.quizzes, ['quiz', 'quizzes'], ['quiz', 'quizzes'])}, ${plural(counts.lessons, ['lesson read', 'lessons read'], ['lição lida', 'lições lidas'])}, ${plural(counts.exams, ['exam', 'exams'], ['prova', 'provas'])}, ${plural(counts.codeFiles, ['code file', 'code files'], ['arquivo de código', 'arquivos de código'])} e ${plural(counts.libraryFiles, ['imported file', 'imported files'], ['arquivo importado', 'arquivos importados'])}.`,
      ),
      tr(
        "It is merged with this computer's progress: nothing here is lost. Solved stays solved, the best quiz scores are kept, and an exam already on this computer is never replaced.",
        'Ele é juntado ao progresso deste computador: nada daqui se perde. Resolvido continua resolvido, as melhores notas dos quizzes ficam, e uma prova que já está neste computador nunca é substituída.',
      ),
    ].join('\n\n');
    const restoreLabel = tr('Restore', 'Restaurar');
    if ((await vscode.window.showWarningMessage(tr('Restore this backup?', 'Restaurar este backup?'), { modal: true, detail }, restoreLabel)) !== restoreLabel) {
      return;
    }
    let overwrite = false;
    if (plan.conflicts.length) {
      const keep = tr("Keep This Computer's Files", 'Manter os arquivos deste computador');
      const take = tr("Use the Backup's Files", 'Usar os arquivos do backup');
      const answer = await vscode.window.showWarningMessage(
        tr(
          `${plural(plan.conflicts.length, ['file is different', 'files are different'], ['arquivo está diferente', 'arquivos estão diferentes'])} here and in the backup. Which version should stay?`,
          `${plural(plan.conflicts.length, ['file is different', 'files are different'], ['arquivo está diferente', 'arquivos estão diferentes'])} aqui e no backup. Qual versão deve ficar?`,
        ),
        { modal: true, detail: plan.conflicts.slice(0, 10).map((c) => c.target).join('\n') + (plan.conflicts.length > 10 ? '\n…' : '') },
        keep,
        take,
      );
      if (!answer) {
        return;
      }
      overwrite = answer === take;
    }
    try {
      writeFiles(overwrite ? [...plan.add, ...plan.conflicts] : plan.add);
      const local: BackupState = Object.fromEntries(BACKUP_KEYS.map((key) => [key, store.get<Record<string, unknown>>(key, {})]));
      const merged = mergeState(local, manifest.state);
      for (const key of BACKUP_KEYS) {
        await store.update(key, merged[key]);
      }
      if (manifest.student && !store.get<string>('sphinx.studentName', '')) {
        await store.update('sphinx.studentName', manifest.student);
      }
      output.appendLine(`[backup] restored ${picked[0].fsPath}: ${plan.add.length} new files, ${overwrite ? plan.conflicts.length : 0} replaced, ${plan.same} identical`);
    } catch (e) {
      vscode.window.showErrorMessage(tr(`Could not restore the backup: ${(e as Error).message}`, `Não foi possível restaurar o backup: ${(e as Error).message}`));
      return;
    }
    reload();
    const solved = progress.solvedCount(challenges.map((c) => c.id));
    vscode.window.showInformationMessage(
      tr(`Backup restored. You have ${solved} of ${challenges.length} challenges solved.`, `Backup restaurado. Você tem ${solved} de ${challenges.length} desafios resolvidos.`),
    );
  }

  /** Teachers: re-grade one or more results files and compare with the scores they claim. */
  async function verifyExamResultsCommand(): Promise<void> {
    const files = await vscode.window.showOpenDialog({
      canSelectMany: true,
      filters: { [tr('Exam results', 'Resultado da prova')]: ['json'] },
      openLabel: tr('Verify', 'Verificar'),
      title: tr('Choose the results files your students handed in', 'Escolha os arquivos de resultado que seus alunos entregaram'),
    });
    if (!files?.length) {
      return;
    }
    output.clear();
    output.show(true);
    let mismatches = 0;
    let failed = 0;
    await vscode.window.withProgress({ location: vscode.ProgressLocation.Notification, title: tr('Verifying exam results', 'Verificando resultados'), cancellable: false }, async (progress) => {
      for (const f of files) {
        progress.report({ message: path.basename(f.fsPath) });
        try {
          const { javaHome: jh, ...cOptions } = runnerOptions();
          const report = await verifyResults(f.fsPath, exams, jh, cOptions);
          if (!report.matches) {
            mismatches++;
          }
          output.appendLine(`${path.basename(f.fsPath)}`);
          formatVerification(report).forEach((line) => output.appendLine(line));
        } catch (e) {
          failed++;
          output.appendLine(`${path.basename(f.fsPath)}: ✗ ${(e as Error).message}`);
        }
        output.appendLine('');
      }
    });
    const ok = files.length - mismatches - failed;
    const summary = tr(
      `Verified ${files.length} results file(s): ${ok} OK${mismatches ? `, ${mismatches} with a score that doesn't match the code` : ''}${failed ? `, ${failed} unreadable` : ''}. See the "Sphinx" output.`,
      `${files.length} arquivo(s) verificado(s): ${ok} OK${mismatches ? `, ${mismatches} com nota que não confere com o código` : ''}${failed ? `, ${failed} ilegível(is)` : ''}. Veja a saída "Sphinx".`,
    );
    (mismatches || failed ? vscode.window.showWarningMessage : vscode.window.showInformationMessage)(summary);
  }

  const withChallenge = (fn: (c: Challenge) => unknown) => async (arg?: unknown) => {
    const c = await resolveChallenge(arg);
    if (c) {
      await fn(c);
    }
  };

  context.subscriptions.push(
    vscode.workspace.onDidChangeTextDocument(({ document, contentChanges }) => {
      const c = panel.current;
      if (contentChanges.length && c && document.uri.fsPath === codePath(c)) {
        panel.post({ type: 'codeChanged' });
      }
    }),
    vscode.commands.registerCommand('sphinx.open', withChallenge(openChallenge)),
    vscode.commands.registerCommand('sphinx.openQuiz', (arg?: unknown) => quizController.open(arg)),
    vscode.commands.registerCommand('sphinx.run', withChallenge((c) => runChallenge(c, 'run'))),
    vscode.commands.registerCommand('sphinx.submit', withChallenge((c) => runChallenge(c, 'submit'))),
    vscode.commands.registerCommand('sphinx.runInTerminal', withChallenge(runChallengeInTerminal)),
    vscode.commands.registerCommand('sphinx.resetCode', withChallenge(resetCode)),
    vscode.commands.registerCommand('sphinx.resetChallenge', withChallenge(resetChallenge)),
    vscode.commands.registerCommand('sphinx.resetQuiz', resetQuiz),
    vscode.commands.registerCommand('sphinx.resetAllChallenges', resetAllChallenges),
    vscode.commands.registerCommand('sphinx.backupProgress', backupProgress),
    vscode.commands.registerCommand('sphinx.installCli', installCli),
    vscode.commands.registerCommand('sphinx.uninstallCli', uninstallCli),
    vscode.commands.registerCommand('sphinx.restoreProgress', restoreProgress),
    vscode.commands.registerCommand('sphinx.askAiHint', withChallenge(askAiHint)),
    vscode.commands.registerCommand('sphinx.setupAi', () => ai.setup()),
    vscode.commands.registerCommand('sphinx.clearAiKeys', () => ai.clearApiKeys()),
    vscode.commands.registerCommand('sphinx.refresh', reload),
    vscode.commands.registerCommand('sphinx.checkJava', () => javaSetup.checkInteractively()),
    vscode.commands.registerCommand('sphinx.checkCSetup', () => cSetup.check()),
    vscode.commands.registerCommand('sphinx.checkCSharpSetup', () => csharpSetup.check()),
    vscode.commands.registerCommand('sphinx.installCCompiler', () => cSetup.install()),
    vscode.commands.registerCommand('sphinx.removeCCompiler', () => cSetup.remove()),
    vscode.commands.registerCommand('sphinx.groupBy', async () => {
      const options: { mode: GroupMode; label: string; detail: string }[] = [
        { mode: 'path', label: tr('$(list-tree) Learning path', '$(list-tree) Trilha de aprendizado'), detail: tr('Units in teaching order, each with its quiz and tests (default).', 'Unidades na ordem de ensino, cada uma com seu quiz e testes (padrão).') },
        { mode: 'difficulty', label: tr('$(flame) Difficulty', '$(flame) Dificuldade'), detail: tr('Easy, Medium and Hard, then the quizzes.', 'Fácil, Médio e Difícil, e depois os quizzes.') },
        { mode: 'progress', label: tr('$(pass) Progress', '$(pass) Progresso'), detail: tr('Not started, in progress and solved.', 'Não iniciados, em andamento e resolvidos.') },
      ];
      const pick = await vscode.window.showQuickPick(
        options.map((o) => ({ ...o, description: o.mode === tree.mode ? tr('(current)', '(atual)') : '' })),
        { title: tr('Group challenges by', 'Agrupar desafios por') },
      );
      if (pick) {
        tree.mode = pick.mode;
        await context.globalState.update(GROUP_KEY, pick.mode);
        tree.refresh();
      }
    }),
    vscode.commands.registerCommand('sphinx.openLesson', async (arg?: unknown) => {
      const id = typeof arg === 'string' ? arg : (arg as { lesson?: LessonDefinition } | undefined)?.lesson?.id;
      const lesson = lessons.find((l) => l.id === id);
      if (lesson) {
        await openLesson(lesson);
      }
    }),
    vscode.commands.registerCommand('sphinx.switchSubject', async (arg?: string) => {
      let id = typeof arg === 'string' ? arg : undefined;
      if (!id) {
        // Subjects of one group (versions of a course in different languages) are listed together under its title.
        const item = (s: SubjectDef) => {
          const mine = challenges.filter((c) => subjectOf(c) === s.id);
          return {
            label: `${s.kind === 'theory' ? '$(book)' : '$(code)'} ${subjectTitle(s)}`,
            description: s.id === tree.subject ? tr('(current)', '(atual)') : '',
            detail: `${plural(s.units.length, ['unit', 'units'], ['unidade', 'unidades'])} · ${progress.solvedCount(mine.map((c) => c.id))}/${mine.length} ${tr('challenges solved', 'desafios resolvidos')}`,
            id: s.id,
          };
        };
        const items: (vscode.QuickPickItem & { id?: string })[] = [];
        const done = new Set<string>();
        let lastGroup: string | undefined;
        for (const s of allSubjects()) {
          if (done.has(s.id)) {
            continue;
          }
          const group = subjectGroup(s);
          const members = group ? allSubjects().filter((o) => subjectGroup(o) === group) : [s];
          // A group gets its title; the subjects after a group get one "Other subjects" title.
          const title = group ?? (lastGroup ? tr('Other subjects', 'Outras matérias') : undefined);
          if (title && title !== lastGroup) {
            items.push({ label: title, kind: vscode.QuickPickItemKind.Separator });
          }
          lastGroup = title;
          for (const m of members) {
            items.push(item(m));
            done.add(m.id);
          }
        }
        const pick = await vscode.window.showQuickPick(items, { title: tr('Choose a subject', 'Escolha uma matéria') });
        id = pick?.id;
      }
      if (id && findSubject(id)) {
        tree.subject = id;
        await store.update(SUBJECT_KEY, id);
        tree.refresh();
        updateStatus();
      }
    }),
    vscode.commands.registerCommand('sphinx.copyBlocked', () => examManager.copyBlocked()),
    vscode.commands.registerCommand('sphinx.chooseJdk', () => javaSetup.chooseJdkFolder()),
    vscode.commands.registerCommand('sphinx.startExam', async (arg?: unknown) => {
      const exam = await resolveExam(arg, tr('Which exam do you want to start?', 'Qual prova você quer começar?'), (t) => !examManager.state(t.id));
      if (exam && (await examManager.start(exam))) {
        const first = exam.questions[0];
        await (first.kind === 'quiz' ? quizController.open(first.quiz.id) : openChallenge(first.challenge));
      }
    }),
    vscode.commands.registerCommand('sphinx.retakeExam', async (arg?: unknown) => {
      const exam = await resolveExam(arg, tr('Which exam do you want to take again?', 'Qual prova você quer fazer de novo?'), (t) => examManager.canRetake(t));
      if (exam && (await examManager.start(exam))) {
        const first = exam.questions[0];
        await (first.kind === 'quiz' ? quizController.open(first.quiz.id) : openChallenge(first.challenge));
      }
    }),
    vscode.commands.registerCommand('sphinx.finishExam', async (arg?: unknown) => {
      const exam = await resolveExam(arg, tr('Which exam do you want to finish?', 'Qual prova você quer terminar?'), (t) => examManager.isActive(t.id));
      if (exam) {
        await examManager.confirmFinish(exam);
      }
    }),
    vscode.commands.registerCommand('sphinx.openExamResults', async (arg?: unknown) => {
      const exam = await resolveExam(arg, tr('Results of which exam?', 'Resultado de qual prova?'), (t) => !!examManager.state(t.id)?.finishedAt);
      if (exam) {
        await examManager.openResults(exam);
      }
    }),
    vscode.commands.registerCommand('sphinx.saveExamResults', async (arg?: unknown) => {
      const exam = await resolveExam(arg, tr('Results of which exam?', 'Resultado de qual prova?'), (t) => !!examManager.state(t.id)?.finishedAt);
      if (exam) {
        await examManager.saveResultsCopy(exam);
      }
    }),
    vscode.commands.registerCommand('sphinx.verifyExamResults', verifyExamResultsCommand),
    vscode.commands.registerCommand('sphinx.switchToTeacherView', () => setView('teacher')),
    vscode.commands.registerCommand('sphinx.previewExam', async (node?: { exam?: ExamDefinition }) => {
      const exam = node?.exam;
      if (!exam || exam.preview) {
        return;
      }
      previewing.add(exam.id);
      reload();
      const preview = exams.find((e) => e.id === exam.id + PREVIEW_SUFFIX)!;
      if (examManager.state(preview.id)?.finishedAt && !(await restartPreview(preview))) {
        return;
      }
      if (!examManager.state(preview.id) && !(await examManager.start(preview))) {
        return;
      }
      const first = preview.questions[0];
      const id = examChallengeId(preview.id, first.id);
      await vscode.commands.executeCommand(first.kind === 'quiz' ? 'sphinx.openQuiz' : 'sphinx.open', id);
    }),
    vscode.commands.registerCommand('sphinx.classResults', async (node?: { exam?: ExamDefinition }): Promise<ClassReport | undefined> => {
      const picked = await vscode.window.showOpenDialog({
        title: tr("Class results: choose the folder (or files) with your students' results", 'Resultados da turma: escolha a pasta (ou os arquivos) com os resultados dos alunos'),
        openLabel: tr('Open', 'Abrir'),
        canSelectFiles: true,
        canSelectFolders: true,
        canSelectMany: true,
        filters: { [tr('Exam results', 'Resultados de prova')]: ['json'] },
      });
      if (!picked?.length) {
        return undefined;
      }
      const { results, errors } = readResults(findResultsFiles(picked.map((u) => u.fsPath)));
      if (results.length === 0) {
        vscode.window.showInformationMessage(tr('No exam results files were found there.', 'Nenhum arquivo de resultado de prova foi encontrado ali.'));
        return undefined;
      }
      const found = examsInResults(results);
      let examId = node?.exam && !node.exam.preview ? node.exam.id : undefined;
      if (!examId || !found.some((e) => e.id === examId)) {
        if (examId) {
          vscode.window.showWarningMessage(tr(`None of these files are results of "${node!.exam!.title}".`, `Nenhum destes arquivos é resultado de "${node!.exam!.title}".`));
          return undefined;
        }
        const pick =
          found.length === 1
            ? found[0]
            : await vscode.window.showQuickPick(
                found.map((e) => ({ label: e.title, description: plural(e.count, ['results file', 'results files'], ['arquivo', 'arquivos']), ...e })),
                { title: tr('Which exam?', 'Qual prova?') },
              );
        examId = pick?.id;
      }
      if (!examId) {
        return undefined;
      }
      const report = buildClassReport(results, examId, errors);
      classPanel.show(report);
      return report;
    }),
    vscode.commands.registerCommand('sphinx.exportPack', (node?: TeacherNode) =>
      exportPack({ challenges: () => challenges, quizzes: () => quizzes, exams: () => exams, lessons: () => lessons, origin, extensionPath: context.extensionPath }, node),
    ),
    vscode.commands.registerCommand('sphinx.restartPreview', async (node?: { exam?: ExamDefinition }) => {
      if (node?.exam?.preview) {
        await restartPreview(node.exam);
      }
    }),
    vscode.commands.registerCommand('sphinx.switchToStudentView', () => setView('student')),
    vscode.commands.registerCommand('sphinx.editItem', async (node?: TeacherNode) => {
      const file = node && ownFile(node);
      if (file) {
        await vscode.window.showTextDocument(vscode.Uri.file(file), { preview: false });
      }
    }),
    vscode.commands.registerCommand('sphinx.revealItem', async (node?: TeacherNode) => {
      const file = node && ownFile(node);
      if (file) {
        await vscode.commands.executeCommand('revealFileInOS', vscode.Uri.file(file));
      }
    }),
    vscode.commands.registerCommand('sphinx.deleteItem', (node?: TeacherNode) => deleteItem(node)),
    vscode.commands.registerCommand('sphinx.createChallenge', () => createChallenge(authoringDeps)),
    vscode.commands.registerCommand('sphinx.createLesson', () => createLesson(authoringDeps)),
    vscode.commands.registerCommand('sphinx.createSubject', () => createSubject(authoringDeps)),
    vscode.commands.registerCommand('sphinx.createUnit', () => createUnit(authoringDeps)),
    vscode.commands.registerCommand('sphinx.importContent', () => importContent(importDeps)),
    vscode.commands.registerCommand('sphinx.removeImported', () => removeImported(importDeps)),
    vscode.commands.registerCommand('sphinx.validateChallenges', () => validateFolder(authoringDeps)),
    vscode.commands.registerCommand('sphinx.resetProgress', async () => {
      const resetLabel = tr('Reset Progress', 'Zerar progresso');
      const answer = await vscode.window.showWarningMessage(
        tr('Reset progress for all challenges and quizzes? Your code files are kept.', 'Zerar o progresso de todos os desafios e quizzes? Seus arquivos de código são mantidos.'),
        { modal: true },
        resetLabel,
      );
      if (answer === resetLabel) {
        await progress.reset();
        await quizProgress.reset();
        await lessonProgress.reset();
        await clearResumeItems();
        updateStatus();
      }
    }),
    vscode.window.onDidChangeActiveTextEditor(updateContextKey),
    examManager.onDidChange(() => {
      if (panel.current) {
        postExamStatus(panel.current);
      }
      quizController.refreshExamStatus();
    }),
    vscode.workspace.onDidChangeConfiguration((e) => {
      if (['sphinx.java.home', 'sphinx.c.compiler', 'sphinx.language', 'sphinx.terminalCommand'].some((k) => e.affectsConfiguration(k))) {
        refreshCli();
      }
      if (e.affectsConfiguration('sphinx.c')) {
        clearCCompilerCache();
      }
      if (e.affectsConfiguration('sphinx.java')) {
        // A new JDK folder or style: re-check quietly, so the sidebar notice stays accurate.
        clearJavaCache();
        void javaSetup.checkQuietly();
      }
      if (e.affectsConfiguration('sphinx')) {
        const languageChanged = e.affectsConfiguration('sphinx.language');
        setLanguage(config().get<string>('language'));
        reload();
        updateContextKey();
        if (languageChanged) {
          // Show the open challenge and quiz in the new language.
          const current = panel.current && findChallenge(panel.current.id);
          if (current) {
            void panel.show(current).then(() => postExamStatus(current));
          }
          void quizController.refresh();
          const lesson = lessonPanel.current && lessons.find((l) => l.id === lessonPanel.current!.id);
          if (lesson) {
            void openLesson(lesson);
          }
        }
      }
    }),
  );

  setLanguage(config().get<string>('language'));
  reload();
  notebookOpened(vscode.window.activeNotebookEditor);
  context.subscriptions.push(javaSetup);
  void javaSetup.checkQuietly();
  updateContextKey();
  return { progress, lessonProgress, lessons: () => lessons, teacherTree, panelHtml: () => panel.html(), cliLauncher: path.join(cliDir, process.platform === 'win32' ? 'sphinx.cmd' : 'sphinx'), verifyFiles, view: currentView, quizProgress, examManager, tree, challenges: () => challenges, quizzes: () => quizzes, exams: () => exams, codePath, moveCodeBesideDescription, lastOutcome: (id) => lastOutcome.get(id) };
}

export function deactivate(): void {}

/** Settings that were called techChallenges.* before the rename to Sphynx. */
const TECH_CHALLENGES_SETTINGS = ['java.home', 'java.style', 'codeFolder', 'extraChallengePaths', 'ai.provider', 'ai.model', 'ai.baseUrl', 'ai.responseLanguage'];
/** Settings that were called sphynx.* before the spelling was fixed to Sphinx. */
const SPHYNX_SETTINGS = ['language', ...TECH_CHALLENGES_SETTINGS];

/** Copies old sphynx.* and techChallenges.* settings to sphinx.* once, where the new setting isn't set yet. */
async function migrateLegacySettings(): Promise<void> {
  const current = vscode.workspace.getConfiguration('sphinx');
  const targets: [keyof NonNullable<ReturnType<typeof current.inspect>>, vscode.ConfigurationTarget][] = [
    ['globalValue', vscode.ConfigurationTarget.Global],
    ['workspaceValue', vscode.ConfigurationTarget.Workspace],
  ];
  // The newer name first, so it wins over the older one.
  for (const [section, keys] of [['sphynx', SPHYNX_SETTINGS], ['techChallenges', TECH_CHALLENGES_SETTINGS]] as const) {
    const legacy = vscode.workspace.getConfiguration(section);
    for (const key of keys) {
      const old = legacy.inspect(key);
      for (const [scope, target] of targets) {
        if (old?.[scope] !== undefined && current.inspect(key)?.[scope] === undefined) {
          try {
            await current.update(key, old[scope], target);
          } catch {
            // No workspace open, or the setting can't be written there.
          }
        }
      }
    }
  }
}
