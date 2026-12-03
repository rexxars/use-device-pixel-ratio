import {DEFAULT_DPR, DEFAULT_MAX_DPR, DEFAULT_ROUND} from './constants.ts'
import type {DevicePixelRatioOptions} from './types.ts'

/**
 * Returns the current device pixel ratio (DPR) given the passed options
 *
 * @param options
 * @returns current device pixel ratio
 */
export function getDevicePixelRatio(options?: DevicePixelRatioOptions): number {
  const dpr = readDevicePixelRatio() ?? options?.defaultDpr ?? DEFAULT_DPR
  return normalizeDevicePixelRatio(dpr, options)
}

/**
 * Returns the DPR to use when the actual DPR can't be read, given the passed options
 *
 * @param options
 * @returns default device pixel ratio
 * @internal
 */
export function getDefaultDevicePixelRatio(options?: DevicePixelRatioOptions): number {
  return normalizeDevicePixelRatio(options?.defaultDpr ?? DEFAULT_DPR, options)
}

/**
 * Returns the unprocessed DPR reported by the browser, if any
 *
 * @returns raw device pixel ratio, or `undefined` if it can't be read
 * @internal
 */
export function readDevicePixelRatio(): number | undefined {
  return typeof window !== 'undefined' && typeof window.devicePixelRatio === 'number'
    ? window.devicePixelRatio
    : undefined
}

function normalizeDevicePixelRatio(dpr: number, options?: DevicePixelRatioOptions): number {
  const {maxDpr = DEFAULT_MAX_DPR, round = DEFAULT_ROUND} = options || {}
  return Math.min(Math.max(1, round ? Math.floor(dpr) : dpr), maxDpr)
}
