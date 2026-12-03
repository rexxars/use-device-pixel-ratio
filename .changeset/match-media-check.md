---
'use-device-pixel-ratio': patch
---

`useDevicePixelRatio()` now checks that `window.matchMedia` is a function before subscribing to changes, instead of only checking that the property exists.
