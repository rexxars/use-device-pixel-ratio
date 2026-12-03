---
'use-device-pixel-ratio': major
---

The package is now ESM-only, and the minimum supported Node.js version is 22.12.

The CommonJS and UMD builds are gone. Bundlers pick up the ESM build without changes, and CommonJS code on Node.js 22.12 or newer can still `require()` it. If you loaded the UMD build from unpkg in a `<script>` tag, use an ESM-aware CDN such as esm.sh instead, or stay on v1.
