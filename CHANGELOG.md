# Changelog

## 3.1.3 — GitHub & Search Discoverability

- Accessible GitHub repository link beside the theme toggle.
- Build generates 118 tool-specific HTML entry points and a crawlable home directory, with canonical URLs, titles, descriptions, structured data and sitemap.
- Real HTML anchors preserve in-workspace navigation on ordinary clicks; direct links open the corresponding tool.
- Service worker uses the repository root and handles direct tool routes and cached navigation without serving the wrong home HTML.
- Added SEO, routing and offline-navigation regression tests. Google Search Console setup documented.

## 3.1.2 — Workspace Backup & Restore

- Direct restore on the Storage & data overview, next to export.
- Shared backup panel retained in Projects & files.
- Preview project, saved file and settings/draft record counts after validation; require confirmation and reset it when the file changes.
- Reject malformed backup base64 and transient reset markers; preserve original v3 schema and replacement semantics.
- Added four automated validation/gating tests and a browser round-trip script.

## 3.1.1 — Consistent Reset & Drafts

- Standard tool-local reset controls and 118-route control inventory.
- Local saved draft libraries for nine document editors, four resume templates and five diagram editors; migrate previous drafts without overwriting legacy keys.
- New/clear/switch/rename/delete actions, confirmation on destructive actions, scoped diagram undo history and preserved document style/profile settings.
- Clear QA forms, developer/text/calculator/data inputs and results, note bodies and unsaved task/flashcard entries.
- Guard active processing jobs against reset and stop device tests on remount.
- Added draft-state and reset-policy tests and browser regression script.

## 3.1.0 — Quality of Life Update
- Retained all 113 v3.0 utilities; 5 new Document Studio utilities (118 total).
- Improved collection navigation, tool sizing, search filters and sidebar.
- Persistent viewport-fitted whiteboard and responsive diagram canvas without forced fullscreen.
- Document preview, templates, profiles, line-item tables, local Word/HTML/text and print/PDF export.
- Expanded mask comparison and refinement.
- Storage overview, files, optional downloads, reset with typed confirmation and owned-data scope.
- New unit coverage and a live browser acceptance script; see TEST_RESULTS.md.

## 3.0.0 — The Workspace Update
Foundation: exact public GitHub tag v2.0.0, commit a0bc90c96e871f4424421e5baca721b2a8fc52b7.
- Retains the 113 existing utility IDs across 18 collections; no placeholder utility registrations. Adds three working workspace surfaces.
- Persistent tab strip and active in-memory tool components, keyboard searchable commands, online state, and per-tool lazy load error boundary.
- Project-specific saved records, IndexedDB files, compatible file and text selection, opt-in download capture, local backup and restore.
- Sequential batch checksum and image conversion/compression with ZIP report.
- Versioned, selective offline pack generation and storage inventory; installable PWA icons/manifest; model-caches kept separate.
- Model install/remove status synchronized across open tools.
- Focus indicators, reduced motion, dialog keyboard navigation, mobile tab strip, storage error messages.
- Added migration, backup-validation, compatibility and service worker tests; added optional browser workspace regression script.
- Production build and automated checks verified; live browser validation blocked in this environment. See TEST_RESULTS.md before release.

## 2.0.0 / 1.1.0
The retrieved v2.0.0 tag internally declared version 1.1.0, and registered 113 tools; v3 updates package version metadata to 3.0.0. Legacy documentation and model verification are retained for reference. No claim that prior observations are fresh v3 browser evidence.
