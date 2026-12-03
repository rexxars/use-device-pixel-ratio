import {readDevicePixelRatio} from './getDevicePixelRatio.ts'

type Listener = () => void

const listeners = new Set<Listener>()
let mediaQuery: MediaQueryList | undefined
let watchedDpr: number | undefined

/**
 * Calls the given listener whenever the raw device pixel ratio changes. All
 * subscribers share a single media query listener.
 *
 * @param listener - Function to call on changes
 * @returns Function that unsubscribes the listener
 * @internal
 */
export function subscribeToDevicePixelRatio(listener: Listener): () => void {
  listeners.add(listener)
  if (listeners.size === 1) {
    watch()
  }

  return () => {
    listeners.delete(listener)
    if (listeners.size === 0) {
      unwatch()
    }
  }
}

function watch(): void {
  const dpr = readDevicePixelRatio()
  if (dpr === undefined || typeof window.matchMedia !== 'function') {
    return
  }

  watchedDpr = dpr
  mediaQuery = window.matchMedia(`(resolution: ${dpr}dppx)`)

  // Safari 13.1 does not have `addEventListener`, but does have `addListener`
  if (mediaQuery.addEventListener) {
    mediaQuery.addEventListener('change', handleChange)
  } else {
    mediaQuery.addListener(handleChange)
  }
}

function unwatch(): void {
  if (!mediaQuery) {
    return
  }

  if (mediaQuery.removeEventListener) {
    mediaQuery.removeEventListener('change', handleChange)
  } else {
    mediaQuery.removeListener(handleChange)
  }

  mediaQuery = undefined
  watchedDpr = undefined
}

function handleChange(): void {
  // The DPR may have changed back by the time the event arrives, in which case
  // the current query is still the right one to listen to
  if (readDevicePixelRatio() === watchedDpr) {
    return
  }

  // A query only matches the exact DPR it was created for, so every change
  // needs a new one - even when the rounded/capped value stays the same
  unwatch()
  watch()

  for (const listener of listeners) {
    listener()
  }
}
