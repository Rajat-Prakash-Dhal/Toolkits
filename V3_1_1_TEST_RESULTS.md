# ToolKits 3.1.1 verification

- Production TypeScript check and Vite build: **PASS**. Generated 259 static files, 19 optional offline packs. No extra dependencies.
- Automated Node test suite: **60 passed, 0 failed, 0 skipped**. Includes all 56 previous tests and four new tests covering draft migration/serialization, draft isolation and mutation, invalid records, and the reset policy across all 118 registered tools.
- Existing offline manifest and simulated CacheStorage lifecycle tests: **PASS**.
- Browser workflow automation: **NOT RUN**. Playwright could not launch because the installed Chromium wrapper points to a missing executable (/usr/lib/chromium/chromium). No claim of live browser or visual regression coverage.
- See `verification/build-v3.1.1.txt`, `verification/tests-v3.1.1.txt`, `verification/browser-v3.1.1.txt`, and [reset inventory](RESET_AUDIT.md).

## Reproduce locally
Run `npm ci`, `npm run build`, `npm test`, then `npm run preview`. In another terminal install Playwright separately and run `node tests/v311-browser.mjs` with `PLAYWRIGHT_MODULE` pointing to its module if needed. The script checks invoice legacy migration, new/clear/switch/reload, preserved style, isolated tool reset, resume and diagram controls. Run `tests/v31-browser.mjs` for prior whiteboard/diagram viewport checks. Actual layout and device workflows require browser validation before marking the release fully accepted.
