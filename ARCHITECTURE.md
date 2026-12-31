# Architecture — ToolKits 3.0

## Runtime
React + TypeScript + Vite. Existing tool modules remain lazy imported by collection. A shared application frame handles hash routes, bookmarks, palette and tabs. Tool components remain mounted while their tab is open (max eight); device tools unmount when inactive to release hardware. Existing media, PDF, canvas, crypto, regex and AI engines continue to process locally. No API server, remote inference, account, database server, telemetry or collaboration. No additional npm runtime dependency.

## Client storage
- localStorage: existing `ToolKits:*` keys remain intact in the default Personal workspace. New projects scope existing saved tools under `ToolKits:project:<id>:<key>`. Global theme/bookmarks/recent/project index remain shared. Project switching is a page reload, so only data saved by a tool or explicit imports survives.
- IndexedDB: `ToolKits-workspace`, schema 1, assets store keyed by UUID (project ID, name, type, source, timestamp, Blob). Files imported or captured with explicit opt-in, max 100 MiB total. Browser quota may be smaller. No encryption at rest; same-origin device users can access the data.
- CacheStorage: content-derived `ToolKits-app-v3-<hash>` shell and selected code/assets; separate pre-existing model and OCR caches. Activation deletes obsolete ToolKits app caches, never model caches or unrelated caches. Wait for old client tabs to close before an update activates.
- Backup version 3: JSON settings + base64 file bytes; validates version, key prefix, project list, asset metadata and size. IDB replacement is transactional; settings rollback attempted on failure. Not a fully atomic cross-storage transaction across a browser crash. No models or cache, and no arbitrary React in-memory data. Avoid editing the backup by hand; protect it as private data.

## Chaining
Exports via shared download helper optionally write a project-scoped Blob while preserving ordinary downloads. Shared file input selects stored assets with MIME/extension acceptance checks and existing file-size constraints; text fields accept text-like files up to 4 MiB. A user directs each step. Custom input controls or browser print that bypass the shared download/FileDrop helpers may still require ordinary export/import. A stored ZIP is not automatically unzipped into project assets.

## Offline build
Vite manifest maps runtime chunks. The post-build script derives content hash from built static assets and build generator. The shell includes entry JS/CSS, icons, manifest and offline pack index. Each collection includes static/dynamic dependencies, worker and examples/runtime assets where needed. Shared chunks may appear in multiple packs and are deduplicated in CacheStorage. Cache installations are HTTPS/localhost-only, and no offline package automatically downloads optional AI runtime or model weights. Incompatible/unavailable chunks show a recoverable message instead of blank app.

## Batch
Sequential iteration bounds concurrent processing and validates operation settings. SHA-256 uses SubtleCrypto. Image conversions use ImageBitmap and canvas with pixel limits, encoding format validation, and bitmap cleanup. JSZip aggregates results and a report; errors per file don't block other files. This is not generic batching for every tool, nor a background persistent job queue. Existing batch resize and rename remain.

## Security and privacy
Static security headers retain same-origin CSP and permissions policy. Camera/mic/screen require user grants. Data is never sent to a processing API. Fetches are for static same-origin assets/model downloads. Browser storage/backup is not encrypted; users can choose not to capture exports and remove project files. Cloudflare Pages serves static files; do not enable Workers/Functions/D1 for this app. Pulse resources remain separate. Static hosting still consumes normal static asset bandwidth/build allocations.

## Performance and accessibility
Initial route loads entry and CSS only; large PDF and OCR payloads remain optional. Eight live tabs bound normal UI memory; large inputs still depend on available device RAM. Cached file-list reads are shared across controls. Keyboard search, close controls, skip link, focus outlines, reduced motion and live status are provided. This is not a certified WCAG audit or a measured cross-browser performance benchmark.

## v3.1 UI and storage
- App route class fit-app fixes its height to the visual viewport for whiteboard and diagram tools, with flexible canvas content and retained chrome. Whiteboard vectors and metadata use existing project-scoped local settings; snapshots are bounded.
- Document Studio uses project-scoped existing draft keys and adds style/profile keys. Exports use local JSZip and native browser printing.
- Offline pack selection metadata is global; shared pack dependencies are retained during cleanup. New reset module restricts deletion to ToolKits keys/cache names/database and matching worker scope, requests confirmation, broadcasts a reset-in-progress key and asks the worker to stop caching before removal. No server-side services or new dependencies.

## 3.1.1 scoped resets and saved drafts
Each transient tool is wrapped by a tool-local reset revision. Changing the revision unmounts only that lazy tool instance; other tabs, saved projects, models and caches remain intact. The shared job context disables resets during jobs. Persistent editors implement their own content operations. Draft libraries use a single project-scoped localStorage record per tool with active ID and saved content; writes are committed before UI state changes, and storage errors are surfaced. Legacy single-draft keys are retained for recovery; document appearance remains a separate per-tool setting and sender profiles a separate project setting. The full website reset covers both the new and legacy keys.

## 3.1.2 backup UI
StorageManager and WorkspaceHome share BackupPanel. Export uses the existing workspace snapshot and an object URL (not captureExport). The selected file is read locally for structural validation and summary; replacement is enabled only for a validated selection with explicit acknowledgement and no active page job. Restore reuses the existing validation and replaceAssets transaction, then reloads the same page. The JSON schema remains version 3. Caches and model assets are not included; the UI warns about replacement, unencrypted backups and active tabs.

## 3.1.3 crawlable tool entry points
The Vite output is post-processed by prepare-seo.mjs using the existing tool registry. Home HTML includes the tool directory; per-tool HTML contains its own canonical URL, description and readable headings. The nested entry points set a relative base URL to the app root and declare the initial tool ID in a data attribute. React replaces the fallback content with the same interactive workspace, and existing hash navigation works within the session. The service worker registers at the document base URL, handles known direct tool HTML navigations network-first with a visited-page cache, and keeps the original home shell behavior. The sitemap is generated before the offline manifest so the build hash includes SEO assets without pre-caching every tool HTML page. Canonical host can be overridden by ToolKits_SITE_URL.
