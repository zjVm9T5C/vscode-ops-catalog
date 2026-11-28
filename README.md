# Ops Catalog

A standalone VS Code extension that opens **one Webview window** containing a
bundled reference to all local extensions: command IDs, chord map, snippet
prefixes, loopback adapter contracts, safety invariants and rollback paths.

It is documentation, not host state. The data is compiled into the extension;
nothing is discovered or read at runtime.

## Why this exists

With twelve local extensions, twenty-one commands, thirty-two snippets and six
loopback-only integrations, the useful information was spread across several
README files and adapter contracts. This extension puts the index in the editor.

## Views

| View | Contents |
| --- | --- |
| LOCAL EXTENSIONS | All twelve local ids, versions and one-line purposes |
| CHORD MAP | All twenty-one `Ctrl+Alt+Shift+O` chords with command IDs and effects |
| SNIPPET PREFIXES | Five language groups covering all 32 unique snippets |
| LOOPBACK ADAPTERS | Ports, schema names and the no-credential rule for each bridge |
| SAFETY INVARIANTS | SSH, GRUB, clamd, nftables, backup, AIDE, token and publication rules |
| ROLLBACK PATHS | Versioned extension directories to remove if an extension is withdrawn |

## What it is not

- No host reads: it does not inspect `extensions.json`, settings, logs, `/etc`,
  `/usr`, journals or any file outside the bundled data module.
- No network access, no adapter, no credentials and no tokens.
- Only `opsCatalog.open` and the manual `opsCatalog.reloadWindow`; no settings
  and no background work. Startup activation only shows the status-bar button.
- It does not enable, disable, install or remove any extension. Rollback paths
  are shown as text only.

## Reload

`opsCatalog.reloadWindow` reloads the VS Code window after a tools restart. The
extension also activates on startup (`onStartupFinished`) and shows a
`$(sync) Reload Catalog` status-bar button. It still reads no host state and
starts no background work.

## Install from a local VSIX

```bash
cd /home/marootiyiy/vscode-ops-catalog
./build-vsix.sh
sha256sum -c local.ops-catalog-0.1.0.vsix.sha256
```

There is no `code` CLI on this host, so installation is the same manual extract
and registration used for the other local extensions. After installing,
**reload the window**, then:

`Ctrl+Shift+P` → **Ops Catalog: Open Ops Catalog**

Or use `Ctrl+Alt+Shift+O` then `i` once Ops Keybindings is updated. A second
open reveals the existing panel instead of duplicating it.

## Security properties

- CSP `default-src 'none'` with per-load nonces for style and script.
- No remote CSS, JavaScript, image or font; no `fetch` in the webview.
- No `/etc` or `/usr` change, so no AIDE re-baseline is required.
- No backup change and no file outside the extension folder.
- Publisher is `local`; no GitHub or Marketplace action was taken.

## Rollback

Uninstall `local.ops-catalog` and remove its versioned directory under
`~/.vscode-server/extensions`. The VSIX and checksum sidecar are kept for
reinstallation. No state is written elsewhere.
