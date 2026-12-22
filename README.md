# DevKit

A small, browser-only developer toolbox for everyday debugging and data conversion. Built with native JavaScript, HTML and CSS.

## Start locally

Run `python3 -m http.server 8080 --directory dist` from the project directory, then visit http://localhost:8080. Use localhost or HTTPS for Web Crypto and clipboard features.

## Tools

JSON formatting, regex testing, text diff, JWT decoding, Base64 conversion, SHA hashing, timestamp conversion, UUID v4 generation, CSV/JSON conversion, URL encoding, cron schedule preview, and basic SQL formatting.

The app does not send user inputs to a server. Favorites, recent tool IDs and theme are saved locally. No API keys, backend, or database required.

## Tests

`node --test tests/core.test.mjs` (Node.js 20+ recommended).

## Deploy

Deploy the contents of the `dist` directory to any static hosting provider, such as Cloudflare Pages. No build command is needed.
