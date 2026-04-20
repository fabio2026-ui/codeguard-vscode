"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deactivate = exports.activate = void 0;
const vscode = __importStar(require("vscode"));
const path = __importStar(require("path"));
const axios_1 = __importDefault(require("axios"));
const API_BASE_URL = 'https://codeguard-ai-prod.yhongwb.workers.dev';
function activate(context) {
    console.log('CodeGuard AI extension is now active');
    // Register scan file command
    const scanFileDisposable = vscode.commands.registerCommand('codeguard.scanFile', async () => {
        const editor = vscode.window.activeTextEditor;
        if (!editor) {
            vscode.window.showErrorMessage('No active file to scan');
            return;
        }
        const document = editor.document;
        const filePath = document.fileName;
        const code = document.getText();
        vscode.window.withProgress({
            location: vscode.ProgressLocation.Notification,
            title: 'CodeGuard: Scanning file...',
            cancellable: false
        }, async (progress) => {
            try {
                const config = vscode.workspace.getConfiguration('codeguard');
                const apiKey = config.get('apiKey');
                if (!apiKey) {
                    vscode.window.showWarningMessage('CodeGuard API key not set. Please configure it in settings.', 'Open Settings').then(selection => {
                        if (selection === 'Open Settings') {
                            vscode.commands.executeCommand('workbench.action.openSettings', 'codeguard.apiKey');
                        }
                    });
                    return;
                }
                const response = await axios_1.default.post(`${API_BASE_URL}/api/scan`, {
                    code: code,
                    filename: path.basename(filePath),
                    language: document.languageId
                }, {
                    headers: {
                        'Authorization': `Bearer ${apiKey}`,
                        'Content-Type': 'application/json'
                    },
                    timeout: 30000
                });
                const results = response.data;
                displayResults(results, filePath);
            }
            catch (error) {
                vscode.window.showErrorMessage(`Scan failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
            }
        });
    });
    // Register scan project command
    const scanProjectDisposable = vscode.commands.registerCommand('codeguard.scanProject', async (uri) => {
        const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
        if (!workspaceFolder) {
            vscode.window.showErrorMessage('No workspace folder open');
            return;
        }
        const targetPath = uri ? uri.fsPath : workspaceFolder.uri.fsPath;
        vscode.window.withProgress({
            location: vscode.ProgressLocation.Notification,
            title: 'CodeGuard: Scanning project...',
            cancellable: false
        }, async (progress) => {
            try {
                const config = vscode.workspace.getConfiguration('codeguard');
                const apiKey = config.get('apiKey');
                if (!apiKey) {
                    vscode.window.showWarningMessage('CodeGuard API key not set. Please configure it in settings.', 'Open Settings').then(selection => {
                        if (selection === 'Open Settings') {
                            vscode.commands.executeCommand('workbench.action.openSettings', 'codeguard.apiKey');
                        }
                    });
                    return;
                }
                // Collect all relevant files
                const files = await collectFiles(targetPath);
                progress.report({ increment: 10, message: `Found ${files.length} files...` });
                // Scan files in batches
                const batchSize = 5;
                const allResults = [];
                for (let i = 0; i < files.length; i += batchSize) {
                    const batch = files.slice(i, i + batchSize);
                    const batchPromises = batch.map(async (file) => {
                        try {
                            const content = await vscode.workspace.fs.readFile(vscode.Uri.file(file));
                            const code = Buffer.from(content).toString('utf-8');
                            const response = await axios_1.default.post(`${API_BASE_URL}/api/scan`, {
                                code: code,
                                filename: path.basename(file),
                                language: path.extname(file).slice(1)
                            }, {
                                headers: {
                                    'Authorization': `Bearer ${apiKey}`,
                                    'Content-Type': 'application/json'
                                },
                                timeout: 30000
                            });
                            return { file, results: response.data };
                        }
                        catch (error) {
                            return { file, error: error instanceof Error ? error.message : 'Scan failed' };
                        }
                    });
                    const batchResults = await Promise.all(batchPromises);
                    allResults.push(...batchResults);
                    progress.report({
                        increment: (90 / Math.ceil(files.length / batchSize)),
                        message: `Scanned ${Math.min(i + batchSize, files.length)}/${files.length} files...`
                    });
                }
                displayProjectResults(allResults, targetPath);
            }
            catch (error) {
                vscode.window.showErrorMessage(`Project scan failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
            }
        });
    });
    // Register auto-scan on save if enabled
    const config = vscode.workspace.getConfiguration('codeguard');
    if (config.get('autoScan')) {
        const saveDisposable = vscode.workspace.onDidSaveTextDocument((document) => {
            const supportedLanguages = ['javascript', 'typescript', 'python', 'java', 'go', 'rust', 'cpp', 'c'];
            if (supportedLanguages.includes(document.languageId)) {
                vscode.commands.executeCommand('codeguard.scanFile');
            }
        });
        context.subscriptions.push(saveDisposable);
    }
    context.subscriptions.push(scanFileDisposable);
    context.subscriptions.push(scanProjectDisposable);
    vscode.window.showInformationMessage('CodeGuard AI is ready! Use commands to scan your code.');
}
exports.activate = activate;
async function collectFiles(dirPath) {
    const files = [];
    const supportedExts = ['.js', '.ts', '.jsx', '.tsx', '.py', '.java', '.go', '.rs', '.cpp', '.c', '.h'];
    try {
        const entries = await vscode.workspace.fs.readDirectory(vscode.Uri.file(dirPath));
        for (const [name, type] of entries) {
            const fullPath = path.join(dirPath, name);
            // Skip node_modules, .git, and other common ignore patterns
            if (name === 'node_modules' || name === '.git' || name === 'dist' || name === 'build' || name === '.vscode') {
                continue;
            }
            if (type === vscode.FileType.Directory) {
                const subFiles = await collectFiles(fullPath);
                files.push(...subFiles);
            }
            else if (type === vscode.FileType.File) {
                const ext = path.extname(name).toLowerCase();
                if (supportedExts.includes(ext)) {
                    files.push(fullPath);
                }
            }
        }
    }
    catch (error) {
        console.error(`Error reading directory ${dirPath}:`, error);
    }
    return files;
}
function displayResults(results, filePath) {
    if (!results.issues || results.issues.length === 0) {
        vscode.window.showInformationMessage(`✅ CodeGuard: No issues found in ${path.basename(filePath)}`);
        return;
    }
    // Create diagnostic collection
    const diagnosticCollection = vscode.languages.createDiagnosticCollection('codeguard');
    const diagnostics = [];
    results.issues.forEach((issue) => {
        const line = (issue.line || 1) - 1;
        const range = new vscode.Range(line, 0, line, 100);
        const severity = issue.severity === 'high'
            ? vscode.DiagnosticSeverity.Error
            : issue.severity === 'medium'
                ? vscode.DiagnosticSeverity.Warning
                : vscode.DiagnosticSeverity.Information;
        const diagnostic = new vscode.Diagnostic(range, `[CodeGuard] ${issue.message} (${issue.type})`, severity);
        diagnostic.code = issue.type;
        diagnostics.push(diagnostic);
    });
    const documentUri = vscode.Uri.file(filePath);
    diagnosticCollection.set(documentUri, diagnostics);
    vscode.window.showWarningMessage(`⚠️ CodeGuard: Found ${results.issues.length} issues in ${path.basename(filePath)}. See Problems panel for details.`, 'View Issues').then(selection => {
        if (selection === 'View Issues') {
            vscode.commands.executeCommand('workbench.actions.view.problems');
        }
    });
}
function displayProjectResults(results, projectPath) {
    const successful = results.filter(r => r.results).length;
    const failed = results.filter(r => r.error).length;
    const totalIssues = results.reduce((sum, r) => sum + (r.results?.issues?.length || 0), 0);
    const diagnosticCollection = vscode.languages.createDiagnosticCollection('codeguard');
    results.forEach(({ file, results: fileResults, error }) => {
        if (error || !fileResults?.issues)
            return;
        const diagnostics = [];
        fileResults.issues.forEach((issue) => {
            const line = (issue.line || 1) - 1;
            const range = new vscode.Range(line, 0, line, 100);
            const severity = issue.severity === 'high'
                ? vscode.DiagnosticSeverity.Error
                : issue.severity === 'medium'
                    ? vscode.DiagnosticSeverity.Warning
                    : vscode.DiagnosticSeverity.Information;
            const diagnostic = new vscode.Diagnostic(range, `[CodeGuard] ${issue.message} (${issue.type})`, severity);
            diagnostic.code = issue.type;
            diagnostics.push(diagnostic);
        });
        diagnosticCollection.set(vscode.Uri.file(file), diagnostics);
    });
    if (totalIssues === 0) {
        vscode.window.showInformationMessage(`✅ CodeGuard: Project scan complete! No issues found in ${successful} files.`);
    }
    else {
        vscode.window.showWarningMessage(`⚠️ CodeGuard: Found ${totalIssues} issues across ${successful} files. See Problems panel for details.`, 'View Issues').then(selection => {
            if (selection === 'View Issues') {
                vscode.commands.executeCommand('workbench.actions.view.problems');
            }
        });
    }
}
function deactivate() {
    console.log('CodeGuard AI extension is now deactivated');
}
exports.deactivate = deactivate;
//# sourceMappingURL=extension.js.map