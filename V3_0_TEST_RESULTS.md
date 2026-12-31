# ToolKits v3.0 — verification results

## Source integrity
- Exact GitHub public tag v2.0.0, commit a0bc90c96e871f4424421e5baca721b2a8fc52b7.
- Retrieved ZIP SHA-256: 08ae443758f9fa0708efc47c0f0d6fd0036a5348874b8876cf67230855ad394c.
- Registry byte-for-byte unchanged: **113 existing tools / 18 collections**. 16 of 18 tool modules byte-identical; the other two (AdvancedImage and Ocr) change only install-status event synchronization and error handling. All 5 model files, 7 OCR files and 196 PDF support files byte-identical.
- Existing dependencies and pinned lockfile versions preserved; only version metadata changed. No new backend, accounts or API dependencies. Build used available preinstalled matching versions, not a fresh npm registry install.

## Passed in this execution environment
| Check | Result |
|---|---|
| Original unit/engine regression suite | 42/42 |
| New workspace tests | 4/4 |
| New generated offline/service worker simulation tests | 2/2 |
| Total Node tests | **48 passed, 0 failed, 0 skipped** |
| TypeScript typecheck | Passed |
| Vite production build | Passed |
| Offline pack generation | 19 packs, all required generated files exist |
| Simulated cache lifecycle | Passed: shell install, stale app-cache cleanup, model/unrelated cache preservation, offline navigation and asset responses |
| Legacy storage migration logic | Passed: unchanged default keys, project isolation, shared global keys |
| Compatible file selection | Passed: MIME family and extension filtering |
| Backup validation | Passed: version, foreign key and malformed payload rejection |
| Production size guard | Passed: 257 static files; largest 2,855,361 bytes, below 25 MiB |
| Model integrity | Passed: segmentation, OCR trained-data and WASM SHA-256 match previous documentation |

## Build footprint (local measured file sizes)
- v2 main JS: 270,068 bytes raw; 83,042 bytes gzip. v3 main JS: 283,080 bytes raw; 86,954 bytes gzip (about +3.9 KB gzip).
- v3 CSS: 24,353 bytes raw; 6,078 bytes gzip. Initial offline shell: 336,009 bytes raw excluding duplicate root response. Production dist: 11,302,072 bytes.
- OCR runtime + English model: 5,103,406 bytes; not included in initial shell or offline code packs.
- Lazy-loading and shared asset caching verified through the build manifest. These are artifact sizes, not measured browser launch times, CPU or RAM benchmarks.

## Not verified in a real browser in v3
The supplied Chromium/Playwright browser tests could not launch because the local Chromium executable was missing (exit 127); Vite preview also encountered a local network-interface error. The separate cloud browser could not connect to the local static preview. Therefore **real offline reload, PWA install, interactive workspace/backup round-trip, tool chaining, batch ZIP generation via UI, v3 OCR, browser hardware, actual print output, accessibility audit, Safari/Firefox and per-tool end-to-end regression remain unverified**. Do not treat this as a fully browser-certified release. Legacy prior-browser results are retained in LEGACY_TEST_RESULTS.md and are not v3 evidence.

## Reproduce
```sh
npm ci
npm run build
npm test
python3 -m http.server 4173 --directory dist
# in another terminal, install Playwright locally and its Chromium:
npm install --no-save playwright
npx playwright install chromium
node tests/browser-smoke.mjs
node tests/workspace-browser.mjs
```
Tests are intended to run from the project root; use a separate browser test profile. The browser scripts are included but unexecuted in this environment. See OFFLINE_COMPATIBILITY.md for manual checks. No deployment or GitHub push performed.
