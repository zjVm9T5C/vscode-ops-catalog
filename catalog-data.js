'use strict';

// Static, bundled reference data. This is documentation, not host state.
// Nothing here is read from disk or discovered at runtime.

const CATALOG = {
    schema: 'ops-catalog/v1',
    generatedAt: '2026-11-25T12:45:00Z',
    note: 'Bundled reference only. No host state was read and no command was run.',
    extensions: [
        { id: 'local.salt-ai-pillar-intellisense', version: '0.3.2', purpose: 'Schema-first Salt completions and loopback AI bridge; useAI stays false.' },
        { id: 'local.coffee-light-theme', version: '0.3.0', purpose: 'Coffee Light / Battle Pass themes with cosmetic progression.' },
        { id: 'local.kernel-debug-dashboard', version: '0.2.0', purpose: 'All-in-one synthetic QEMU/kernel debug view with loopback adapter.' },
        { id: 'local.host-ops-dashboard', version: '0.1.0', purpose: 'Read-only hardened-host posture report with labelled sample data.' },
        { id: 'local.ops-snippets', version: '0.1.0', purpose: '32 snippets for SLS, YAML, shell, Pulumi TypeScript, systemd and Python.' },
        { id: 'local.sls-language-basics', version: '0.1.0', purpose: 'Registers the sls language so SLS snippets can fire.' },
        { id: 'local.ops-keybindings', version: '0.1.0', purpose: 'One Ctrl+Alt+Shift+O chord prefix for local commands.' },
        { id: 'local.session-log-explorer', version: '0.1.0', purpose: 'One Webview for verifier, harness, AIDE, backup, SSH and build metadata.' },
        { id: 'local.ops-catalog', version: '0.1.0', purpose: 'This bundled command, chord, snippet and safety reference.' },
        { id: 'local.ops-settings-guard', version: '0.1.0', purpose: 'Read-only posture check of all 27 local-extension settings against safe defaults.' },
        { id: 'local.k8s-deploy-assistant', version: '0.1.0', purpose: 'Static k3s/Pulumi deploy guide, loopback snapshot adapter and pulumi-demo state template button.' },
        { id: 'local.ai-chat-assistant', version: '0.1.0', purpose: 'Offline-first labelled chat for Kubernetes state and programming languages, Get Hints button, optional loopback-only installed-model adapter.' }
    ],
    chords: [
        { key: 'Ctrl+Alt+Shift+O p', command: 'coffeeLightTheme.addPoints', note: 'Award a cosmetic point' },
        { key: 'Ctrl+Alt+Shift+O g', command: 'coffeeLightTheme.showProgress', note: 'Show progression' },
        { key: 'Ctrl+Alt+Shift+O Ctrl+R', command: 'coffeeLightTheme.resetProgress', note: 'Reset progression; deliberately harder' },
        { key: 'Ctrl+Alt+Shift+O h', command: 'opsHealth.open', note: 'Open Host Ops Dashboard' },
        { key: 'Ctrl+Alt+Shift+O Shift+H', command: 'opsHealth.refresh', note: 'Refresh host snapshot' },
        { key: 'Ctrl+Alt+Shift+O k', command: 'kernelDebugView.open', note: 'Open Kernel Debug Dashboard' },
        { key: 'Ctrl+Alt+Shift+O Shift+K', command: 'kernelDebugView.refresh', note: 'Refresh kernel snapshot' },
        { key: 'Ctrl+Alt+Shift+O l', command: 'sessionLog.open', note: 'Open Session Log Explorer' },
        { key: 'Ctrl+Alt+Shift+O Shift+L', command: 'sessionLog.refresh', note: 'Refresh session snapshot' },
        { key: 'Ctrl+Alt+Shift+O i', command: 'opsCatalog.open', note: 'Open this catalog' },
        { key: 'Ctrl+Alt+Shift+O a', command: 'opsSettingsGuard.open', note: 'Open the read-only Settings Guard' },
        { key: 'Ctrl+Alt+Shift+O v', command: 'saltAiPillar.validate', note: 'Validate Salt pillar' },
        { key: 'Ctrl+Alt+Shift+O s', command: 'saltAiPillar.scan', note: 'Scan Salt configuration' },
        { key: 'Ctrl+Alt+Shift+O Shift+S', command: 'saltAiPillar.health', note: 'Bridge health check' },
        { key: 'Ctrl+Alt+Shift+O t', command: 'saltAiPillar.toggle', note: 'Toggle useAI at runtime' },
        { key: 'Ctrl+Alt+Shift+O Shift+T', command: 'saltAiPillar.createToken', note: 'Create local bridge token' },
        { key: 'Ctrl+Alt+Shift+O u', command: 'saltAiPillar.openSetup', note: 'Open Salt AI setup guide' },
        { key: 'Ctrl+Alt+Shift+O d', command: 'k8sDeploy.open', note: 'Open Kubernetes Deploy Assistant' },
        { key: 'Ctrl+Alt+Shift+O Shift+D', command: 'k8sDeploy.createStateFile', note: 'Open the labelled pulumi-demo state template' },
        { key: 'Ctrl+Alt+Shift+O c', command: 'aiChat.open', note: 'Open the offline-first AI Chat Assistant' },
        { key: 'Ctrl+Alt+Shift+O Shift+C', command: 'aiChat.getHints', note: 'Open labelled algorithm/other/framework hints' }
    ],
    snippetGroups: [
        { language: 'yaml / sls', count: 11, prefixes: ['salt-file-managed', 'salt-service-running', 'salt-pkg-installed', 'salt-cmd-run', 'salt-user-present', 'salt-key-guard', 'salt-pillar', 'salt-include', 'salt-requisites', 'k8s-deployment', 'k8s-service'] },
        { language: 'shellscript', count: 8, prefixes: ['sh-verify-run', 'sh-salt-apply', 'sh-aide-rebaseline', 'sh-backup-order', 'sh-ssh-policy', 'sh-ssh-failsafe', 'nft-list', 'nft-salt-apply'] },
        { language: 'typescript', count: 6, prefixes: ['pulumi-config', 'pulumi-namespace', 'pulumi-deployment', 'pulumi-service', 'pulumi-configmap', 'pulumi-export'] },
        { language: 'ini', count: 4, prefixes: ['systemd-service', 'systemd-timer', 'systemd-dropin', 'systemd-hardening'] },
        { language: 'python', count: 3, prefixes: ['py-loopback-get', 'py-bridge-health', 'py-bounded-json'] }
    ],
    adapters: [
        { name: 'Salt AI bridge', port: 8000, schema: 'runtime JSON', note: 'Loopback only; X-Salt-AI-Token header name is documented, no value embedded; useAI false.' },
        { name: 'Kernel Debug', port: 1234, schema: 'kernel-debug-snapshot/v1', note: 'Loopback only, no credentials, sample data by default.' },
        { name: 'Host Ops', port: 4242, schema: 'host-ops-snapshot/v1', note: 'Loopback only, no credentials, sample data by default.' },
        { name: 'Session Log', port: 5555, schema: 'session-log-snapshot/v1', note: 'Loopback only, no credentials, sample data by default.' },
        { name: 'Kubernetes Deploy', port: 6363, schema: 'k8s-deploy-snapshot/v1', note: 'Loopback only, no credentials, labelled sample data by default.' },
        { name: 'AI Chat local model', port: 11434, schema: 'ai-chat-reply/v1', note: 'Already-installed Ollama model on loopback only; off by default, no token read, /api/tags pre-flight prevents any model download.' }
    ],
    invariants: [
        'SSH stays key-only; never leave a temporary password window applied.',
        'No GRUB password is configured.',
        'Do not restart clamd; leave the daemon untouched.',
        'Do not run systemctl reload nftables; Salt owns firewall rules.',
        'Run the host backup first and the AI backup strictly afterwards.',
        'Never set BACKUP_REMOTE to a local path; off-host replication is deferred.',
        'After an intentional /etc or /usr change, re-baseline AIDE via a transient unit, then re-run aide-check.service.',
        'Keep bridge tokens out of backups; keep every bridge and local model on loopback and never trigger a model download.',
        'Sample dashboards and chat answers are labelled and never presented as verified live state.',
        'GitHub repository setup only; no Marketplace publication.',
        'No extension writes outside its own folder or changes /etc or /usr.',
        'Re-run Ops Settings Guard after changing any local-extension setting.'
    ],
    rollback: [
        { id: 'local.salt-ai-pillar-intellisense', path: '~/.vscode-server/extensions/local.salt-ai-pillar-intellisense-<version>' },
        { id: 'local.coffee-light-theme', path: '~/.vscode-server/extensions/local.coffee-light-theme-<version>' },
        { id: 'local.kernel-debug-dashboard', path: '~/.vscode-server/extensions/local.kernel-debug-dashboard-<version>' },
        { id: 'local.host-ops-dashboard', path: '~/.vscode-server/extensions/local.host-ops-dashboard-<version>' },
        { id: 'local.ops-snippets', path: '~/.vscode-server/extensions/local.ops-snippets-<version>' },
        { id: 'local.sls-language-basics', path: '~/.vscode-server/extensions/local.sls-language-basics-<version>' },
        { id: 'local.ops-keybindings', path: '~/.vscode-server/extensions/local.ops-keybindings-<version>' },
        { id: 'local.session-log-explorer', path: '~/.vscode-server/extensions/local.session-log-explorer-<version>' },
        { id: 'local.ops-catalog', path: '~/.vscode-server/extensions/local.ops-catalog-<version>' },
        { id: 'local.ops-settings-guard', path: '~/.vscode-server/extensions/local.ops-settings-guard-<version>' },
        { id: 'local.k8s-deploy-assistant', path: '~/.vscode-server/extensions/local.k8s-deploy-assistant-<version>' },
        { id: 'local.ai-chat-assistant', path: '~/.vscode-server/extensions/local.ai-chat-assistant-<version>' }
    ]
};

function createCatalog() {
    return JSON.parse(JSON.stringify(CATALOG));
}

module.exports = { CATALOG, createCatalog };
