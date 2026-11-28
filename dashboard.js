'use strict';

const crypto = require('crypto');

const STYLE = `
:root { color-scheme: light dark; }
body { margin:0; padding:12px; font-family: var(--vscode-font-family, sans-serif);
  font-size: var(--vscode-font-size, 13px); color: var(--vscode-foreground, #dde7ff);
  background: var(--vscode-editor-background, #0b1020); }
h1 { font-size:18px; margin:0; }
h2 { font-size:12px; letter-spacing:.08em; margin:0 0 8px;
  color: var(--vscode-textLink-foreground, #00e5ff); }
header { display:flex; align-items:center; gap:12px; flex-wrap:wrap;
  border-bottom:1px solid var(--vscode-panel-border, #2a3a6b); padding-bottom:10px; margin-bottom:10px; }
.badge { font-family: var(--vscode-editor-font-family, monospace); font-size:10px;
  border:1px solid #7ee2a8; color:#7ee2a8; padding:3px 6px; border-radius:3px; }
.note { color: var(--vscode-descriptionForeground, #93a3cc); font-size:11px; margin-bottom:12px; }
main { display:grid; grid-template-columns:repeat(2, minmax(320px, 1fr)); gap:12px; }
section { border:1px solid var(--vscode-panel-border, #2a3a6b); border-radius:6px;
  padding:10px; background: var(--vscode-editorWidget-background, #101730); min-width:0; overflow:hidden; }
section.wide { grid-column:1 / -1; }
table { border-collapse:collapse; width:100%; font-family: var(--vscode-editor-font-family, monospace); font-size:12px; }
th, td { text-align:left; padding:3px 6px; vertical-align:top;
  border-bottom:1px solid var(--vscode-panel-border, #2a3a6b); }
th { color: var(--vscode-descriptionForeground, #93a3cc); font-weight:600; }
@media (max-width: 900px) { main { grid-template-columns:1fr; } section.wide { grid-column:auto; } }
`;

const SCRIPT = `
(function () {
  var initial = __INITIAL_JSON__;
  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/\\\"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function fill(id, html) { document.getElementById(id).innerHTML = html; }
  function asArray(value) { return Array.isArray(value) ? value : []; }
  function table(headers, rows) {
    var out = '<table><thead><tr>';
    headers.forEach(function (header) { out += '<th>' + esc(header) + '</th>'; });
    out += '</tr></thead><tbody>';
    rows.forEach(function (row) {
      out += '<tr>';
      row.forEach(function (value) { out += '<td>' + esc(value) + '</td>'; });
      out += '</tr>';
    });
    return out + '</tbody></table>';
  }
  function render(data) {
    fill('extensions', table(['Extension', 'Version', 'Purpose'],
      asArray(data.extensions).map(function (e) { return [e.id, e.version, e.purpose]; })));
    fill('chords', table(['Chord', 'Command', 'Effect'],
      asArray(data.chords).map(function (c) { return [c.key, c.command, c.note]; })));
    fill('snippets', table(['Language', 'Count', 'Prefixes'],
      asArray(data.snippetGroups).map(function (g) {
        return [g.language, g.count, asArray(g.prefixes).join(', ')];
      })));
    fill('adapters', table(['Adapter', 'Port', 'Schema', 'Note'],
      asArray(data.adapters).map(function (a) { return [a.name, a.port, a.schema, a.note]; })));
    fill('invariants', table(['#', 'Rule'],
      asArray(data.invariants).map(function (rule, index) { return [index + 1, rule]; })));
    fill('rollback', table(['Extension', 'Directory pattern'],
      asArray(data.rollback).map(function (r) { return [r.id, r.path]; })));
    document.getElementById('meta').textContent =
      'Generated ' + (data.generatedAt || 'unknown') + '. ' + (data.note || '');
  }
  render(initial);
})();
`;

function jsonForScript(value) {
    return JSON.stringify(value)
        .replace(/</g, '\\u003c')
        .replace(/>/g, '\\u003e')
        .replace(/&/g, '\\u0026')
        .replace(/\\u2028/g, '\\u2028')
        .replace(/\\u2029/g, '\\u2029');
}

function renderDashboardHtml(data, cspSource) {
    const nonce = crypto.randomBytes(16).toString('base64');
    const source = typeof cspSource === 'string' && cspSource
        ? cspSource
        : 'vscode-webview-resource:';
    const csp = "default-src 'none'; img-src " + source + " data:; style-src 'nonce-" + nonce +
        "'; script-src 'nonce-" + nonce + "';";
    const script = SCRIPT.replace('__INITIAL_JSON__', jsonForScript(data));
    return [
        '<!DOCTYPE html>',
        '<html lang="en">',
        '<head>',
        '<meta charset="UTF-8">',
        '<meta http-equiv="Content-Security-Policy" content="' + csp + '">',
        '<title>Ops Catalog</title>',
        '<style nonce="' + nonce + '">' + STYLE + '</style>',
        '</head>',
        '<body>',
        '<header><h1>Ops Catalog</h1><span class="badge">BUNDLED REFERENCE</span></header>',
        '<div id="meta" class="note"></div>',
        '<main>',
        '<section class="wide"><h2>LOCAL EXTENSIONS</h2><div id="extensions"></div></section>',
        '<section class="wide"><h2>CHORD MAP</h2><div id="chords"></div></section>',
        '<section class="wide"><h2>SNIPPET PREFIXES</h2><div id="snippets"></div></section>',
        '<section class="wide"><h2>LOOPBACK ADAPTERS</h2><div id="adapters"></div></section>',
        '<section><h2>SAFETY INVARIANTS</h2><div id="invariants"></div></section>',
        '<section><h2>ROLLBACK PATHS</h2><div id="rollback"></div></section>',
        '</main>',
        '<script nonce="' + nonce + '">' + script + '</script>',
        '</body>',
        '</html>'
    ].join('\n');
}

module.exports = { renderDashboardHtml, jsonForScript };
