# Change Log

## 0.1.0

- Added `onStartupFinished`, a manual `opsCatalog.reloadWindow` command and a
  `$(sync) Reload Catalog` status-bar button. Startup activation adds no host
  reads or background work; reload is an explicit owner action.
- Initial release: one bundled Webview catalog of local extensions, chords,
  snippet prefixes, loopback adapters, safety invariants and rollback paths.
- Updated for eleven extensions, nineteen chords and five loopback adapters
  after the Kubernetes Deploy Assistant was added.
- Updated for twelve extensions, twenty-one chords and six loopback-only
  integrations after the AI Chat Assistant was added.
- No host reads, no network, no credentials, no settings and no background work.
