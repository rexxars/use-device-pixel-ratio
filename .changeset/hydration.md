---
'use-device-pixel-ratio': patch
---

`useDevicePixelRatio()` no longer causes hydration mismatches. It returns the default DPR while hydrating, to match the server output, then re-renders with the actual DPR.
