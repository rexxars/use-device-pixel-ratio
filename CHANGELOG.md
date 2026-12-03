# use-device-pixel-ratio

## 2.0.0

### Major Changes

- [#3](https://github.com/rexxars/use-device-pixel-ratio/pull/3) [`e273845`](https://github.com/rexxars/use-device-pixel-ratio/commit/e2738451b7d40481cc3913dc02bdeeb692938e3b) Thanks [@rexxars](https://github.com/rexxars)! - The package is now ESM-only, and the minimum supported Node.js version is 22.12.
  
  The CommonJS and UMD builds are gone. Bundlers pick up the ESM build without changes, and CommonJS code on Node.js 22.12 or newer can still `require()` it. If you loaded the UMD build from unpkg in a `<script>` tag, use an ESM-aware CDN such as esm.sh instead, or stay on v1.

- [#3](https://github.com/rexxars/use-device-pixel-ratio/pull/3) [`e273845`](https://github.com/rexxars/use-device-pixel-ratio/commit/e2738451b7d40481cc3913dc02bdeeb692938e3b) Thanks [@rexxars](https://github.com/rexxars)! - React 18 or newer is now required, since `useDevicePixelRatio()` is built on `useSyncExternalStore`.

### Patch Changes

- [#3](https://github.com/rexxars/use-device-pixel-ratio/pull/3) [`e273845`](https://github.com/rexxars/use-device-pixel-ratio/commit/e2738451b7d40481cc3913dc02bdeeb692938e3b) Thanks [@rexxars](https://github.com/rexxars)! - `useDevicePixelRatio()` no longer causes hydration mismatches. It returns the default DPR while hydrating, to match the server output, then re-renders with the actual DPR.

- [#3](https://github.com/rexxars/use-device-pixel-ratio/pull/3) [`e273845`](https://github.com/rexxars/use-device-pixel-ratio/commit/e2738451b7d40481cc3913dc02bdeeb692938e3b) Thanks [@rexxars](https://github.com/rexxars)! - `useDevicePixelRatio()` now checks that `window.matchMedia` is a function before subscribing to changes, instead of only checking that the property exists.

- [#3](https://github.com/rexxars/use-device-pixel-ratio/pull/3) [`e273845`](https://github.com/rexxars/use-device-pixel-ratio/commit/e2738451b7d40481cc3913dc02bdeeb692938e3b) Thanks [@rexxars](https://github.com/rexxars)! - Changing the options passed to `useDevicePixelRatio()` now updates the returned value right away, instead of on the next DPR change.

- [#3](https://github.com/rexxars/use-device-pixel-ratio/pull/3) [`e273845`](https://github.com/rexxars/use-device-pixel-ratio/commit/e2738451b7d40481cc3913dc02bdeeb692938e3b) Thanks [@rexxars](https://github.com/rexxars)! - All `useDevicePixelRatio()` hooks now share a single `matchMedia` listener, instead of setting up one each.

- [#3](https://github.com/rexxars/use-device-pixel-ratio/pull/3) [`e273845`](https://github.com/rexxars/use-device-pixel-ratio/commit/e2738451b7d40481cc3913dc02bdeeb692938e3b) Thanks [@rexxars](https://github.com/rexxars)! - `useDevicePixelRatio()` now picks up every DPR change. It used to listen for changes to the rounded and capped value, so changes such as 1.5x to 2x, or a capped 4x to 1x, went unnoticed.
