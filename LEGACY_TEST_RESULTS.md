# ToolKits v1.1 — verification results

## Automated verification
- Original source: exact saved v1.0 archive SHA-256 dcd1102e84cbf8152cbe8be226dec7ace8b2a404629e902d1632ae9f828be5ec.
- Verified retained registry: original 78 IDs, 113 total, zero missing. 18 collections.
- Node test suite: 42 passed, 0 failed (28 original + 14 new).
- New automated tests cover four resume variants and ordering, legacy migration, page limits, safe links, connected background masks, learned mask, resize fit/fill/stretch, boundary values, subnet calculation, pairwise coverage, redaction/keywords, CSV transformations, Boolean parsing, HAR summary.
- TypeScript validation, Vite production build, static per-asset size validation: passed.
- Fresh registry npm install not exercised in restricted environment. Prebuilt production dist is included.

## Browser smoke checks, local Chromium
| Flow | Observed |
|---|---|
| Dashboard | 113 tools, 18 collections |
| ATS professional | Rendered profile text with computed text-align: justify; Projects below Work Experience |
| Hand-in fresher | Required-photo error and export disabled before photo |
| Resume overflow | Lengthy summary generated overflow error; export disabled |
| Optional two pages | Rendered 2 measured A4 preview pages with long content; reverting to 1 page raised overflow error and disabled export |
| Conventional background mask | Example PNG processed, 33 ms |
| Local AI background mask | Downloaded original model, mask generated, 71 ms |
| Pairwise | 6 output rows across 3 sample parameters |
| PDF numbering | Produced 1.6 KB PDF |
| OCR | Asset download succeeded; recognized exact fixture text: ToolKits LOCAL OCR / Browser only 12345 |
| PDF selectable text | Output both pages from fixture |
| PDF Local AI OCR | Output both rendered pages from fixture |
| Model deletion | Both managers reported Not installed after delete |

Actual browser preview was production build. Final small cancellation/dev compatibility changes were checked by TypeScript/build and Node tests, not retested via browser. The optional Playwright script illustrates repeatable browser verification, but the local Chromium binary in this execution environment was absent and that script could not run here; actual browser checks used the managed Chromium preview. PDF printing/physical output, full hand-in photo upload workflow, every original/new tool end-to-end, complete offline behavior, camera/microphone access, device hardware, Safari/Firefox, large data and Cloudflare live hosting have not been validated. No deployment or external account changes were performed.
