# OmniKit v1.0

A browser-only utility workspace by Rajat Prakash Dhal. 78 tools across 13 collections, delivered as a React + TypeScript single-page application. Files are processed on the user's device; no accounts, database, application backend, paid API or third-party processing service.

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

The ZIP also includes the tested production build in `dist/` for immediate preview without installing npm packages. From the project folder:

```sh
python3 -m http.server 8080 --directory dist
```

Visit http://localhost:8080. Do not open index.html by double-clicking; modules and workers require an HTTP origin. Camera and microphone access requires localhost or HTTPS. A fresh registry install was not performed in the restricted build environment; the supplied build and tests used the versions in package.json with preinstalled dependencies. 

## Collections

| Collection | Tools |
|---|---|
| Diagram Studio (5) | Flowchart, mind map, org chart, UML class diagram, ER diagram |
| Resume Studio (1) | Local resume builder, 3 layouts, editable sections, print/save PDF |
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

## Architecture and privacy

- React, TypeScript, Vite, Lucide icons; category modules loaded lazily with dynamic imports.
- PDF-lib for document assembly; PDF.js with its worker, bundled WASM, CMaps and font assets for rendering and text extraction.
- Regex evaluation uses a dedicated, time-limited Web Worker. Web Crypto implements SHA hashing, secure random values, and password-based AES-GCM encryption with PBKDF2 (310,000 iterations). Encryption is not independently security-audited.
- Image processing uses Canvas; video uses HTMLVideoElement, Canvas captureStream, MediaRecorder and Web Audio; audio waveform operations use decoded PCM and WAV encoding.
- JSZip handles local archive creation/extraction. Local files are not sent to any remote processing service.
- Preferences, recent/favorite tools, diagram/resume projects, notes and tasks are saved in origin-local storage. This storage is not encrypted; clearing browser data or using private browsing may remove projects. Export backups. File processing inputs and outputs normally live in memory.
- Production service worker caches the app shell and same-origin resources as used. First use of an uncached tool requires connectivity to load its static assets. Offline behavior is not guaranteed if the browser evicts storage. 
- Local fixture files are synthetic examples, not remote data. No external analytics scripts.
- CSP restricts resources to same origin (with required browser blob/data resources and WASM execution). Hosting providers may still see normal static-page requests; the application does not upload user files.

## Cloudflare Pages deployment — separate from Pulse

**No deployment has been performed.** You can test the source and prebuilt site first. Create a new GitHub repository for OmniKit (not the Pulse repository) and a separate Cloudflare Pages project when ready.

### Git-connected build
1. Commit this source to your own new repository; do not commit node_modules, local secrets or unrelated Pulse files. The included dist is ignored by Git because it is generated.
2. In Cloudflare dashboard, open Workers & Pages and create a Pages project for the new repository.
3. Choose Vite or customize the build settings: production branch main, root directory repository root, build command `npm run build`, output directory `dist`, Node.js 22.19+ (if needed set NODE_VERSION=22.19.0).
4. No application environment secrets, API keys, KV, D1, R2, Workers, Pages Functions, cron triggers, queues, or service bindings are needed. Do not add paid resources.
5. Review the build, check the project-specific Pages URL, optional custom domain, and browser console.

### Direct static upload (alternative)
Choose a new Pages project using Direct Upload and upload the contents of dist/ (not the source directory). This is the exact build included in the ZIP. Depending on the Pages project type, switching between Direct Upload and Git integration may require a new project.

OmniKit never invokes Pulse or uses its Worker, databases or schedules. This design avoids adding Worker/D1 runtime requests from utility operations; ordinary static hosting, build and account limits still apply. Do not alter existing Pulse deployments.

## Scope and browser limitations

- Design is original, not an exact draw.io clone. Diagram editors share a bounded, lightweight SVG canvas with shapes, labels, connectors, dragging, auto-layout, undo/redo, project import/export and SVG/PNG output. No real-time collaboration, arbitrary plugin support, or native draw.io import. PNG export is scaled down if needed.
- Resume editor uses the browser print/save PDF dialog. No DOCX export or ATS guarantee.
- PDF compression rasterizes pages and may increase size on already optimized PDFs; it removes selectable text and other interactive semantics. PDF text extraction is for selectable text, not OCR. Encrypted/DRM documents may be unsupported. PDF-lib may not preserve every advanced document feature.
- Video conversion is real-time browser-native encoding, not FFmpeg. Input decoding and output formats depend on the browser. MP4 is offered only where supported. Max input size 150 MB and selected output interval up to 180 seconds; compression results vary, and keeping audio depends on supported browser capabilities. Cropping is central aspect-ratio crop. 
- Audio outputs PCM WAV (can be larger than compressed source). Speed changes pitch. Unsupported codecs and DRM cannot be decoded.
- Device checks do not diagnose hardware faults and require explicit permissions for capture; screen recording duration is capped at about 3 minutes or 150 MiB. Browser/OS support varies. Test device hardware manually on the target browser.
- Large projects/files may be constrained by RAM, browser canvas, local storage and browser codec limits. CSV stats are descriptive, and financial calculators use simplified formulas.
- JWT decoder does not validate signatures, basic SQL formatting is not a full SQL parser, and cron preview uses UTC. File encryption requires remembering the password; there is no recovery service.
- No OCR, cloud sync, AI tools, accounts, remote URL fetch tools, server-side antivirus, universal media codecs or external processing APIs.

## Source map

- `src/App.tsx` — shell, route handling, search, navigation and preferences
- `src/lib/registry.ts` — all 78 tool routes
- `src/tools/` — lazy-loaded tool collections
- `src/lib/` — core functions, media helpers and worker
- `public/pdf-assets/` — bundled PDF.js assets and licensing
- `public/examples/` — synthetic test fixtures
- `public/_headers` — Pages security headers
- `scripts/prepare-offline.mjs` — generated offline cache/asset limit check
- `tests/` — automated Node test suite
- `TEST_RESULTS.md` — validation evidence and limits

Dependencies are distributed under their respective licenses; consult package metadata and the included PDF.js asset licenses.
