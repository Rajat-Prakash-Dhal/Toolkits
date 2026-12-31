# Offline compatibility — 3.0.0

**Verified:** generated asset inventory, per-pack dependency presence and bytes, service worker install/activate/old-cache deletion, cached shell and asset fetch, installed model lookup, refusal to intercept cross-origin requests, missing-asset failure with simulated network loss. These checks execute the generated worker in a simulated CacheStorage environment, not a live browser.

| Collection / surface | Offline requirements | Restrictions |
|---|---|---|
| Dashboard, search, tabs | Initial app shell installation | First visit online; browser may evict |
| Workspace, projects, storage, batch | Workspace pack or prior visit | IndexedDB/CacheStorage available; SHA-256 on secure origin |
| Diagrams, Resume | Corresponding pack | Export/printing depends on browser; print dialog external OS functionality |
| Image Studio | Image pack | Browser decoder/encoder support; background Local AI requires installed segmentation model; OCR also needs English model |
| PDF Studio | PDF pack | PDF.js worker, fonts, CMaps and WASM included; OCR model separate |
| Video Studio | Video pack | Browser codec and MediaRecorder limitations, no universal MP4 support |
| Audio Studio | Audio pack | Browser-supported audio decoding; WAV output |
| Developer, Everyday, Data, Privacy | Corresponding pack | Crypto/worker capabilities; no network calculators or remote requests |
| Productivity, File Tools | Corresponding pack | Device storage/range constraints |
| QA & IT Support, Document, Education, Writing | Corresponding pack | Shared chunks may make several packs ready together |
| Device Tools | Device pack | Hardware and permission grants; capture support varies |
| Local AI Manager | Models pack for UI; model downloads individually | English OCR runtime ~5 MiB; local segmentation under 1 KiB; no automatic model download |

## Manual production acceptance
Build and serve dist using localhost or HTTPS. Do not use file:// or Vite dev for PWA evaluation. Open DevTools > Application, verify worker activated and shell cache populated. Download a collection not previously opened; confirm all entries in its pack are cached. Disable network completely and reload the home page and then an unvisited tool in that downloaded pack. Perform processing and save output. Navigate to an undownloaded, uncached collection: expect a recoverable tool error. Reconnect, download, reload and retest.

Repeat for installed OCR and segmentation models; verify model deletion prevents inference and optional cache cleanup retains models/files. Install via Chrome/Edge PWA menu, launch offline. Test Safari/iOS and Firefox separately where applicable; browser vendor installation/codec capabilities differ. On an upgrade, close all old ToolKits pages; reopen and inspect that the new app cache is active, legacy app cache gone, models and local settings present.

## Important
The 19 packs are overlapping resource sets, not one independent cache each. The Ready label means all files present at the moment checked. Clear optional cache removes all non-shell app entries, not model caches or project storage. Pack readiness can change with storage eviction, which this app cannot prevent. An offline model cannot be installed without the initial same-origin asset download.

## v3.1
Optional offline downloads are visible only in Storage & data. Pack selection preserves shared dependencies during cleanup. A new app build changes the hashed app cache; select and download collections again if needed. A full reset unregisters the matching worker and removes app and model caches; normal app shell caching resumes after reopening online.
