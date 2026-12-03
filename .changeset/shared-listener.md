---
'use-device-pixel-ratio': patch
---

All `useDevicePixelRatio()` hooks now share a single `matchMedia` listener, instead of setting up one each.
