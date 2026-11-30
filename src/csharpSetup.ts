// "Check C# Setup": which .NET SDK C# challenges use, and whether it really builds and runs a program.
import * as vscode from 'vscode';
import { checkCSharpSetup, dotnetCandidates } from './csRunner';
import { tr } from './i18n';

const DOWNLOAD_URL = 'https://dotnet.microsoft.com/download';

export class CSharpSetup {
  constructor(
    private readonly setting: () => string | undefined,
    private readonly output: vscode.OutputChannel,
  ) {}

  /** "Check C# Setup": reports the SDK and offers the download page when it is missing or too old. */
  async check(): Promise<void> {
    const report = await vscode.window.withProgress(
      { location: vscode.ProgressLocation.Notification, title: tr('Checking the .NET SDK (building a test program)…', 'Verificando o SDK do .NET (compilando um programa de teste)…') },
      () => checkCSharpSetup(this.setting()),
    );
    this.output.appendLine(`[c#] ${tr('C# setup', 'Instalação do C#')}`);
    this.output.appendLine(`    sphinx.csharp.dotnet: ${this.setting() ?? tr('(not set: searching the PATH and the usual folders)', '(não definido: procurando no PATH e nas pastas de costume)')}`);
    this.output.appendLine(`    ${tr('places searched', 'lugares procurados')}: ${dotnetCandidates(this.setting()).join(', ')}`);
    this.output.appendLine(`    dotnet: ${report.command ?? tr('(not found)', '(não encontrado)')}${report.version ? ` (SDK ${report.version})` : ''}`);
    const details = tr('Show Details', 'Mostrar detalhes');
    if (!report.ok) {
      this.output.appendLine(`    ${tr('problem', 'problema')}: ${report.message}`);
      const download = tr('Download the .NET SDK', 'Baixar o SDK do .NET');
      const settings = tr('Open Settings', 'Abrir configurações');
      const choice = await vscode.window.showWarningMessage(report.message.split('\n')[0], download, settings, details);
      if (choice === download) {
        vscode.env.openExternal(vscode.Uri.parse(DOWNLOAD_URL));
      } else if (choice === settings) {
        vscode.commands.executeCommand('workbench.action.openSettings', 'sphinx.csharp.dotnet');
      } else if (choice === details) {
        this.output.show(true);
      }
      return;
    }
    this.output.appendLine(`    ${tr('test program', 'programa de teste')}: ${tr('built and ran', 'compilou e rodou')} (${report.seconds.toFixed(1)} s)`);
    const choice = await vscode.window.showInformationMessage(
      tr(`C# is ready: .NET SDK ${report.version}. A test program built and ran in ${report.seconds.toFixed(1)} s.`, `O C# está pronto: SDK do .NET ${report.version}. Um programa de teste compilou e rodou em ${report.seconds.toFixed(1)} s.`),
      details,
    );
    if (choice === details) {
      this.output.show(true);
    }
  }
}
