# ToolKits 3.1.2 verification

- Production TypeScript check and Vite build: PASS (see verification/build-v3.1.2.txt).
- Node regression suite: 64 passed, 0 failed, 0 skipped. Includes all 60 prior tests and four new tests for backup preview counts, legacy format, invalid backup rejection, and restore gating.
- Production offline manifest and simulated service worker/cache tests: PASS.
- Live browser round trip: NOT RUN. Playwright attempted launch but /usr/bin/chromium points to a missing /usr/lib/chromium/chromium binary. See verification/browser-v3.1.2.txt. No claim of live UI, visual or device verification.

To reproduce: npm ci; npm run build; npm test. To run the browser test, start npm run preview and use a Playwright installation with Chromium, then run node tests/v312-browser.mjs (set PLAYWRIGHT_MODULE and CHROMIUM_PATH if using an external installation). The browser script exercises export from storage, confirmation, invalid/valid selection, clear selection, restore and workspace access. Existing tests/workspace-browser.mjs also exercises the original entry point.
