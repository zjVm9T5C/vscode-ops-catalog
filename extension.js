'use strict';

const vscode = require('vscode');
const { createCatalog } = require('./catalog-data');
const { renderDashboardHtml } = require('./dashboard');

const PANEL_TYPE = 'opsCatalog';

let currentPanel = null;

function openPanel(context) {
    if (currentPanel) {
        currentPanel.reveal(vscode.ViewColumn.Active);
        return currentPanel;
    }

    const panel = vscode.window.createWebviewPanel(
        PANEL_TYPE,
        'Ops Catalog',
        vscode.ViewColumn.Active,
        {
            enableScripts: true,
            retainContextWhenHidden: true,
            localResourceRoots: []
        }
    );
    currentPanel = panel;
    panel.webview.html = renderDashboardHtml(createCatalog(), panel.webview.cspSource);
    panel.onDidDispose(() => {
        if (currentPanel === panel) {
            currentPanel = null;
        }
    });
    context.subscriptions.push(panel);
    return panel;
}

function activate(context) {
    context.subscriptions.push(
        vscode.commands.registerCommand('opsCatalog.open', () => openPanel(context)),
        vscode.commands.registerCommand('opsCatalog.reloadWindow', () =>
            vscode.commands.executeCommand('workbench.action.reloadWindow'))
    );
    const status = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Right, 100);
    status.text = '$(sync) Reload Catalog';
    status.tooltip = 'Reload the VS Code window (opsCatalog.reloadWindow)';
    status.command = 'opsCatalog.reloadWindow';
    status.show();
    context.subscriptions.push(status);
}

function deactivate() {
    currentPanel = null;
}

module.exports = {
    activate,
    deactivate,
    openPanel,
    PANEL_TYPE,
    __reset: () => { currentPanel = null; }
};
