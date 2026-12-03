---
'use-device-pixel-ratio': patch
---

`useDevicePixelRatio()` now picks up every DPR change. It used to listen for changes to the rounded and capped value, so changes such as 1.5x to 2x, or a capped 4x to 1x, went unnoticed.
