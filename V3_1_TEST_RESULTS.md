# ToolKits v3.1 verification

## Verified locally
- Input foundation: prior ToolKits v3.0 source in the existing project workspace, retained separately unchanged.
- Registry integrity: 113/113 prior tool IDs retained; 5 new document IDs; 118 tools, 18 collections. See verification/registry-integrity.txt.
- Production build: TypeScript validation, Vite, offline manifest generation and static asset size guard passed (258 files, 19 offline packs). Build evidence: verification/build-v3.1.txt.
- 56/56 Node tests passed, including 48 existing regression checks and 8 added tests for whiteboard retention, coordinate transforms, stroke modes, invoice math, document XML and input escaping, reset ownership/confirmation, and cache retention. Test evidence: verification/tests-v3.1.txt.
- Core app and tool engines remain entirely browser-side; no new runtime dependency, backend, database server or API. All previous local models and OCR assets retained. Previous tests of offline pack dependency presence and simulated service-worker lifecycle continue to pass.

## Browser acceptance: pending
Playwright browser launch attempted with /usr/bin/chromium; this environment has a wrapper but no actual /usr/lib/chromium/chromium binary (exit 127). Live interaction, rendered layout on desktop/mobile, PDF/DOCX appearance, whiteboard retention across reload, actual service worker/cache/IDB reset, and full offline use have not been verified in a real browser in this run. Unit math and isolation tests do not replace those checks.

A live acceptance script tests viewport fit at 1366x768 and 390x844, board drawing/new/clear/undo/reload, diagram fit, invoice calculation/DOCX download and reset isolation. Run in a fresh temporary browser context only:

```bash
npm ci
npm run build
npm test
npm run preview -- --port 4173
```

In another terminal install a temporary test browser if needed:
```bash
npm install --no-save playwright
npx playwright install chromium
node tests/v31-browser.mjs
```

Existing browser scripts are also included. Do not test the destructive reset on a profile with actual ToolKits data without first backing it up.
