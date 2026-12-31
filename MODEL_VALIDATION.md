# Model validation — ToolKits v1.1

## Local segmentation (edge-segmentation-v1)
- Model: original logistic regression, trained with deterministic synthetic feature examples, MIT.
- Input: RGB distance to chosen/sampled border, edge distance, center prior. This is a lightweight learned foreground/background classifier, not a modern segmentation network. No external model, dataset or processing provider.
- Training: scripts/train-local-model.mjs, 24,000 examples. Synthetic held-out distribution test: 89.35% accuracy over 2,000 examples. That number is not a measure of performance on real photographs.
- Unit check: contrasting black center on white perimeter receives higher foreground opacity; flood-fill check removes connected white while retaining center.
- Chromium browser smoke: conventional mask 33 ms and learned mask 71 ms on bundled PNG fixture (browser timing includes worker startup). Timing includes worker start and varies significantly. No broad real-photograph accuracy benchmark.
- Asset 267 bytes. SHA-256: 37dce90577f0a3151544edcb3c0987d2c11984f8becd5212fb8ee93c5d2adbbf.
- License public/models/LICENSE.txt.

## Tesseract English OCR
- Tesseract.js / core 7.0.0, package metadata Apache-2.0. Engine/Copyright notice in public/ocr/LICENSE, license notices for compiled JS bundles included. The English model comes from installed /usr/share/tesseract-ocr/5/tessdata/eng.traineddata (Debian's tessdata_fast, provenance copyright in public/models/eng-LICENSE.txt). Apache-2.0 full text also included.
- Original trained data gzip-compressed without modifying data. SHA-256 of bundled gzip: 4c2eca50c078bff5714711eec96f229a5ee4d1eeae063bb67409a0e214d6e376.
- WASM SHA-256: 66b17df6e20c5329a17ffa9c202a47eaa3e32500b253d4c7f38e7f2bc01457c3.
- About 5 MB explicit model/runtime download. No remote inference. CPU/WASM worker; browser secure origin and CacheStorage required. No GPU requirement.
- Browser verification: installed assets via manager, opened image OCR, text output exactly "ToolKits LOCAL OCR" and "Browser only 12345" from bundled synthetic fixture. PDF extraction returned both pages using embedded text and rendered-page OCR. Both model caches were deleted via manager and showed Not installed.
- Production Chromium verified. Safari/Firefox, offline revisit, physical devices, large documents, real-world OCR accuracy and model cancellation after the last code adjustment have not been independently tested. OCR accepts only English model. No handwriting accuracy promise.

No claim of universal browser support. Model license checks above are based on local installed package metadata and accompanying license/copyright files, not an independent legal audit.

## v3.0 preservation check
The three model/runtime SHA-256 values above were rechecked against the exact v2.0.0 archive and match. No new weights, license or engine introduced. Model stores retain their cache names and now publish install/delete status events to all open tools. Prior Chromium observations are legacy evidence only; v3 live-browser inference and offline use must be rerun. Licensing provenance files are bundled unchanged; no independent legal audit.
