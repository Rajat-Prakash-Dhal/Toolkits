# ToolKits v3.1.3 — GitHub & Search Discoverability

A browser-only utility workspace by Rajat Prakash Dhal. 118 registered tools and utilities across 18 collections, delivered as a React + TypeScript single-page application. Files are processed on the user's device; no accounts, database, application backend, paid API or third-party processing service.

## What's new in 3.1.3
- GitHub source link next to the theme toggle on desktop/mobile.
- Search-friendly static HTML for the home page and all 118 working tools. Individual URLs like `tools/pdf-merge.html` open the real tool in the same workspace, not a placeholder.
- Unique titles, descriptions, canonical URLs, social metadata, WebApplication structured data, crawlable internal links and a generated 119-URL XML sitemap.
- Existing hash navigation remains intact; the service worker uses the repository root and caches visited direct tool pages on navigation. First visits to a direct tool URL need a network connection unless already cached.
- GitHub Pages URL is the default canonical origin. Set `ToolKits_SITE_URL` at build time to an HTTPS directory URL ending in / if the domain changes.
- No tracking, external processing, dependencies or backend.

## GitHub Pages and Google Search
Keep your existing `.github/workflows/deploy.yml` and `.git` files when applying this release. The normal workflow uses `npm ci`, `npm run build`, `npm test` and publishes `dist`. No workflow changes are needed. After deploying, confirm the homepage, `https://rajat-prakash-dhal.github.io/Toolkits/tools/pdf-merge.html` and `https://rajat-prakash-dhal.github.io/Toolkits/sitemap.xml` return successfully.

1. Open [Google Search Console](https://search.google.com/search-console/).
2. Add a URL-prefix property: `https://rajat-prakash-dhal.github.io/Toolkits/`.
3. Choose HTML-file verification; place the exact Google-provided file in `public/`, commit and push it, wait for deployment, then verify in Search Console. Keep the file in the repository.
4. Submit `sitemap.xml` in Sitemaps. Use URL Inspection to request indexing for the home page and a few important tool pages.
5. Link the live site from the GitHub repository About section and your own portfolio. Monitor indexing and search queries in Search Console.

A sitemap is a discovery hint, not a guarantee of indexing or ranking. GitHub project paths cannot control the origin-wide robots.txt file, so this release does not create a misleading subdirectory robots.txt. It explicitly allows indexing through page-level meta tags. Search engines decide whether to index/rank each page. No indexing request has been submitted on the user's behalf.

## What's new in 3.1.2
- Open **Storage & data → Overview → Workspace backup & restore** to export or restore in one place. The same shared controls remain available under **Projects & files**.
- Export saves `ToolKits-workspace.json` directly to your device, including saved files, project records, drafts and preferences, without capturing the backup itself as a project asset.
- Select a JSON backup, inspect the validated project/file/record counts, then explicitly confirm replacement of the current workspace. Invalid backups are rejected before restore; changing or clearing the selected file resets confirmation.
- Restore replaces rather than merges data, reloads the current page, and leaves downloaded models and cache files alone. The v3 backup schema and all previous tools remain unchanged. Backups are unencrypted; keep them private, and finish processing/close other ToolKits tabs before restoring.
- Restore is limited to a 140 MB selected file and the existing backup format validation limits. No new dependencies, backend or network services.

## What's new in 3.1.1
- Every registered tool has a deliberate reset/clear policy; see [the 118-route audit](RESET_AUDIT.md). Transient tools reset only their own in-memory state. File tools clear files and results and restore settings to defaults. Active shared processing jobs disable the generic reset control until completion.
- All nine Document Studio editors now have Clear document, New document, Saved documents, Rename and Delete draft. The prior draft is imported on first opening a tool. Appearance settings and sender profiles are shared per their existing scope; clear does not remove them.
- Resume and diagram editors now have project-local saved draft selectors, new/clear/rename/delete controls. Resume clear preserves the selected template and formatting options. Diagram clear can be undone; switching drafts isolates undo history.
- Clear controls for QA forms, text utilities, data analysis, notes and flashcard/task entry. Device resets release test resources; recorder reset asks before discarding a recording.
- The original draft keys remain as migration recovery copies. The new draft-library keys are authoritative. Full website reset removes both; exported and project-captured files are not removed by a tool reset. The draft selector supports up to 50 drafts per tool, subject to browser storage availability.
- No new backend, dependencies, APIs or model downloads.

## What's new in 3.1
- Compact shared navigation, collapsible desktop sidebar, collection search/favorites/recent filters and continue-working shortcuts. No offline availability labels in normal tool cards.
- Whiteboard: viewport-fitting canvas in normal webpage chrome, multiple saved boards, per-project autosaving, pen/eraser, zoom/pan, undo/redo, clear with confirmation, rename/delete and PNG export. Boards are bounded to 50 and 1.7 million serialized characters to keep localStorage use reasonable.
- Diagram editors: viewport-fitting canvas, compact toolbars, optional properties pane, internal zoom/pan, keyboard handling scoped to visible tool.
- Document Studio: live document layout, edit/preview/split views, three templates, font, margin and text size choices, reusable sender profiles, editable commercial line items, currency and calculated totals, print/Save PDF, editable DOCX with tables, HTML, Markdown, and plain text. Existing four document drafts retain their legacy keys. Five additional document tools: receipt, certificate, minutes, report and proposal.
- Image segmentation: larger mask workspace, original-vs-mask slider, zoom, pan and fit, continuous brush strokes, existing models/worker processing and cancel controls preserved.
- Storage & data: measured project/draft/model/cache sizes, file search and sorting, selective offline downloads, cleanup of unselected cache files, backup shortcut and a confirmed full ToolKits data reset. Offline functionality stays exclusively in Storage & data. Existing v3.0 caches may need to be downloaded again after version activation.
- Reset: close other tabs and finish processing first, export backup if needed, check acknowledgement and type RESET. Removes owned localStorage/sessionStorage keys, the ToolKits IndexedDB database, ToolKits cache names and the matching service worker. Other websites and ordinary downloaded files remain untouched. App defaults/cache can be recreated when reopening.
- Single-page editing and scrolling behavior: canvas editors use normal viewport-fit chrome, not browser fullscreen. Their toolbars may scroll horizontally on very narrow windows, properties panes/zoomed drawings scroll internally. Longer forms and documents still scroll when needed. Document Print/Save PDF uses the browser print dialog, not a cloud service.

**Limits:** Document Studio does not yet have arbitrary rich-text editing, editable floating images or digital signatures. Print pagination is browser-controlled; DOCX is a structured editable document, not a pixel-identical PDF. Browser validation of viewport fit, drawing persistence, preview layout, export and reset must be rerun on a machine with Chromium.

## What's new in 3.0
- Workspace tab strip: open up to eight tools, switch between them without losing in-memory state, and close individual tools. Open tool IDs persist per project across reloads. Transient inputs and results do not survive a reload; existing saved records do. Device tools are unmounted on switch to release hardware.
- Projects & files: create, switch, rename or remove local projects; import and remove files; optional per-project capture of downloads; compatible workspace file picker in shared file and text controls.
- Storage & offline: estimated origin usage, persistent storage request, cache inventory, versioned cache, 19 selective packs, clear optional app assets without deleting files/models.
- PWA: installable manifest and icons, offline shell, error recovery for unavailable uncached tools, pending updates activate after old tabs close.
- Batch processing: multi-file image conversion/compression and SHA-256 checksums, sequential processing, ZIP output and per-file error report. Existing batch pixel resizer and batch rename retained.
- Global search/command palette: Ctrl/Cmd+K, category and purpose search, up/down arrows, Enter, Escape, and workspace commands.
- Local AI: existing MIT lightweight segmentation and Apache-2.0 English OCR retained; model status synchronization across open tabs.
- Workspace backup: JSON snapshot of all ToolKits settings and project assets; explicit replacement confirmation. Models and cached code are excluded and can be downloaded again.

## Try the workspace
1. Open **Projects & files**. The Personal workspace retains old preferences, notes, diagrams and resumes without a destructive migration. Create or switch to a separate project if needed.
2. Add a file, or opt into saving downloads to the project. In a compatible file tool, select the saved file from the picker. For text tools use a compatible text/CSV/JSON file selector. This is intentional, user-driven chaining, not an unattended workflow engine.
3. Open a second tool from the command palette. Switch tabs to retain live input. Close a tab to release its resources.
4. In **Storage & offline**, download the desired collections while online. Wait until they read Ready offline; reload once if the service worker is not controlling the page. Install AI models separately. Test offline before travelling.
5. Back up periodically. Restore replaces this origin's ToolKits settings and project assets; it is not an import/merge operation.

See [ARCHITECTURE.md](ARCHITECTURE.md), [OFFLINE_COMPATIBILITY.md](OFFLINE_COMPATIBILITY.md), [CHANGELOG.md](CHANGELOG.md) and [TEST_RESULTS.md](TEST_RESULTS.md). This package passes build and automated tests, including simulated offline service worker tests. Real browser end-to-end checks could not run in the execution environment; run the supplied browser scripts before public release.

## Start locally (macOS, Linux, Windows)

Use Node.js 22.19+ and npm. Open this folder in VS Code and run:

```sh
npm install
npm run dev
```

Open the localhost URL printed by Vite. To verify and build:

```sh
npm test
npm run build
npm run preview
```

The ZIP also includes the production build in `dist/` for immediate preview without installing npm packages. From the project folder:

```sh
python3 -m http.server 8080 --directory dist
```

Visit http://localhost:8080. Do not open index.html by double-clicking; modules and workers require an HTTP origin. Camera and microphone access requires localhost or HTTPS. A fresh registry install was not performed in the restricted build environment; the supplied build and tests used the versions in package.json with preinstalled dependencies. 

## Collections

| Collection | Tools |
|---|---|
| Diagram Studio (5) | Flowchart, mind map, org chart, UML class diagram, ER diagram |
| Resume Studio (1) | Local resume builder, 4 templates, measured A4 pagination, print/save PDF |
| Image Studio (8) | Compress, resize, crop, convert (PNG/JPEG/WebP), adjustments, watermark, palette, metadata removal |
| PDF Studio (8) | Merge, extract, reorder/delete, rotate, images to PDF, PDF to PNG ZIP, text extract, raster compression |
| Video Studio (6) | Compress, trim, center crop, convert, frame extraction, remove sound |
| Audio Studio (6) | Trim, merge, volume, WAV conversion, mono mix, speed |
| Developer (12) | JSON, regex, text diff, JWT inspection, Base64, hash, timestamps, UUID, CSV/JSON, URL, cron preview, SQL formatter |
| Everyday (11) | Unit conversions, percentages, date difference, EMI, tax, compound interest, color conversion, word count, case conversion, random integers, line organization |
| Data Studio (4) | CSV explorer, cleaner, chart maker, statistics |
| Privacy (3) | File encrypt/decrypt, password generator, file checksum |
| Productivity (4) | Local notes, tasks, focus timer, whiteboard |
| Device (6) | Keyboard, mouse, solid-color screen, webcam, microphone, screen recorder |
| Files (4) | ZIP create, ZIP extract, batch rename, basic file inspection |

## Retained v1.1 / v2.0 tools

The original 78 routes are retained. Resume Studio was replaced with the new four-template editor; the other original category implementations remain available.

| Collection | New entries |
|---|---|
| Image | Background remover, background blur, batch pixel resizer, image OCR |
| PDF | No AI / Local AI text extraction, numbering, watermark, metadata |
| QA & IT Support | Test case, defect report, incident report, synthetic data, boundary values, pairwise, IPv4 subnet, chmod, HAR |
| Document Studio | Invoice, quotation, cover letter, letter (structured text/Markdown output) |
| Education | Truth table, typing test, flashcards |
| Writing | Keyword extraction, extractive summary, readability |
| Data | CSV profiling, comparison, pivot, anonymization, JSON path exploration |
| Privacy | Pattern-based text PII redaction |
| Video | SRT subtitle timing shift |
| Local AI | Central model management |

### Four resume templates
ATS Fresher and Professional use the provided single-column reference, with a justified profile only for the professional version. The two supplied ATS reference files were byte-identical, so both use the same common visual styling. Hand-in Fresher and Professional use the dark sidebar, a circular portrait, education and skills in the sidebar, timeline entries and achievements instead of references. No separate bottom contact link section. Fresher experience appears above projects if enabled; professional projects appear below experience if enabled. Contact and project links use add/remove controls and safe HTTP(S) anchors. Existing v1.0 resume data is migrated on first use and retained separately under the earlier storage key. 

The live A4 capacity checker measures rendered block heights at the selected font density. Content is paginated at entry/section boundaries; it never silently shrinks text. Very long indivisible sections and a long hand-in sidebar require shortening even when two pages are allowed. A photo is mandatory for hand-in export. Second hand-in page repeats the name/title sidebar rather than repeating all contact/education content. Print using A4, 100% scale, headers/footers off; enable background graphics if needed. The preview checks page limits, but exact PDF print behavior is browser-specific. ATS parsing is not certified. 

### Local models
- Segmentation: an original synthetic-trained logistic regression classifier (267 bytes), MIT license, in a dedicated worker. It learns RGB distance to sampled background plus edge/center features. It works best for contrasting objects and uniform backgrounds; it is NOT a deep semantic person, hair or animal model. No AI is the default; color, connected background and manual brushes remain available. Brush and undo/redo refine the mask. Background blur/composite and image export use Canvas.
- OCR: locally bundled Tesseract.js 7.0.0 and Tesseract.js-core 7.0.0 (Apache-2.0), English tessdata_fast trained data supplied by the installed Debian tessdata package (Apache-2.0). About 5 MB download (assets include runtime, worker, WASM, compressed weights). Native WASM/CPU execution. Text extraction from images and rendered PDF pages; no network processing. PDF selectable-text mode requires no OCR model.
- Both assets are served from the site's own static files. No model is fetched until explicitly selected. The central Local AI Manager can install, show status, and delete each model. Browser CacheStorage stores downloaded model assets; the production service worker intercepts the OCR static asset requests. Allow one refresh if service worker activation is pending. Production is required for offline OCR; Vite dev may fetch the already authorized local static files again. Do not use file://.
- License files and provenance: public/models/LICENSE.txt, public/models/eng-LICENSE.txt, public/models/APACHE-2.0.txt, public/ocr/LICENSE and bundle license notices. Original segmentation training script is scripts/train-local-model.mjs (deterministic synthetic data); no third-party training assets or weights. See MODEL_VALIDATION.md.
- The full proposed catalog of AI tools is intentionally not shipped. No ONNX/WebGPU neural super-resolution, GrabCut, complex generative inpainting, general-purpose language model, speech transcription, video AI, or advanced neural denoising. Unvalidated modes are not exposed. Model results are estimates; verify before relying on them.

## Architecture and privacy

- React, TypeScript, Vite, Lucide icons; category modules loaded lazily with dynamic imports.
- PDF-lib for document assembly; PDF.js with its worker, bundled WASM, CMaps and font assets for rendering and text extraction.
- Regex evaluation uses a dedicated, time-limited Web Worker. Web Crypto implements SHA hashing, secure random values, and password-based AES-GCM encryption with PBKDF2 (310,000 iterations). Encryption is not independently security-audited.
- Image processing uses Canvas; video uses HTMLVideoElement, Canvas captureStream, MediaRecorder and Web Audio; audio waveform operations use decoded PCM and WAV encoding.
- JSZip handles local archive creation/extraction. Local files are not sent to any remote processing service.
- Preferences, recent/favorite tools, diagram/resume projects, notes and tasks are saved in origin-local storage. This storage is not encrypted; clearing browser data or using private browsing may remove projects. Export backups. File processing inputs and outputs normally live in memory. Files explicitly imported into a workspace, and tool downloads when export capture is enabled, are saved in local IndexedDB.
- Production service worker caches the shell, visited tool assets, and selected offline packs. Uncached tools require connectivity. Models are separate and opt-in. Browser eviction can remove any cached data. 
- Local fixture files are synthetic examples, not remote data. No external analytics scripts.
- CSP restricts resources to same origin (with required browser blob/data resources and WASM execution). Hosting providers may still see normal static-page requests; the application does not upload user files.

## Cloudflare Pages deployment — separate from Pulse

**No deployment has been performed.** You can test the source and prebuilt site first. Use the existing Rajat-Prakash-Dhal/Toolkits repository and a separate Cloudflare Pages project from Pulse when ready.

### Git-connected build
1. Commit this source to your own new repository; do not commit node_modules, local secrets or unrelated Pulse files. The included dist is ignored by Git because it is generated.
2. In Cloudflare dashboard, open Workers & Pages and create a Pages project for the existing Toolkits repository.
3. Choose Vite or customize the build settings: production branch main, root directory repository root, build command `npm run build`, output directory `dist`, Node.js 22.19+ (if needed set NODE_VERSION=22.19.0).
4. No application environment secrets, API keys, KV, D1, R2, Workers, Pages Functions, cron triggers, queues, or service bindings are needed. Do not add paid resources.
5. Review the build, check the project-specific Pages URL, optional custom domain, and browser console.

### Direct static upload (alternative)
Choose a new Pages project using Direct Upload and upload the contents of dist/ (not the source directory). This is the exact build included in the ZIP. Depending on the Pages project type, switching between Direct Upload and Git integration may require a new project.

ToolKits never invokes Pulse or uses its Worker, databases or schedules. This design avoids adding Worker/D1 runtime requests from utility operations; ordinary static hosting, build and account limits still apply. Do not alter existing Pulse deployments.

## Scope and browser limitations

- Design is original, not an exact draw.io clone. Diagram editors share a bounded, lightweight SVG canvas with shapes, labels, connectors, dragging, auto-layout, undo/redo, project import/export and SVG/PNG output. No real-time collaboration, arbitrary plugin support, or native draw.io import. PNG export is scaled down if needed.
- Resume editor uses the browser print/save PDF dialog. No DOCX export or ATS guarantee. The resume has four fixed template variants.
- PDF compression rasterizes pages and may increase size on already optimized PDFs; it removes selectable text and other interactive semantics. The original PDF text tool extracts selectable text. The separate PDF text / OCR utility recognizes scanned English text but does not create a searchable PDF. Encrypted/DRM documents may be unsupported. PDF-lib may not preserve every advanced document feature.
- Video conversion is real-time browser-native encoding, not FFmpeg. Input decoding and output formats depend on the browser. MP4 is offered only where supported. Max input size 150 MB and selected output interval up to 180 seconds; compression results vary, and keeping audio depends on supported browser capabilities. Cropping is central aspect-ratio crop. 
- Audio outputs PCM WAV (can be larger than compressed source). Speed changes pitch. Unsupported codecs and DRM cannot be decoded.
- Device checks do not diagnose hardware faults and require explicit permissions for capture; screen recording duration is capped at about 3 minutes or 150 MiB. Browser/OS support varies. Test device hardware manually on the target browser.
- Large projects/files may be constrained by RAM, browser canvas, local storage and browser codec limits. CSV stats are descriptive, and financial calculators use simplified formulas.
- JWT decoder does not validate signatures, basic SQL formatting is not a full SQL parser, and cron preview uses UTC. File encryption requires remembering the password; there is no recovery service.
- No cloud sync, accounts, remote URL fetch tools, server-side antivirus, universal media codecs or external processing APIs. Local OCR and limited learned segmentation are now available; other AI modes are not yet included.

## Source map

- `src/App.tsx` — shell, route handling, search, navigation and preferences
- `src/lib/registry.ts` — all 113 tool routes
- `src/tools/` — lazy-loaded tool collections
- `src/lib/` — core functions, media helpers and worker
- `public/pdf-assets/` — bundled PDF.js assets and licensing
- `public/examples/` — synthetic test fixtures
- `public/_headers` — Pages security headers
- `scripts/prepare-offline.mjs` — generated offline cache/asset limit check
- `tests/` — automated Node test suite
- `TEST_RESULTS.md` — validation evidence and limits

Dependencies are distributed under their respective licenses; consult package metadata and the included PDF.js asset licenses.
