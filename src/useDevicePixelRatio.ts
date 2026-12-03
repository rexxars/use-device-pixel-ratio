import {useSyncExternalStore} from 'react'

import {subscribeToDevicePixelRatio} from './devicePixelRatioStore.ts'
import {getDefaultDevicePixelRatio, getDevicePixelRatio} from './getDevicePixelRatio.ts'
import type {DevicePixelRatioOptions} from './types.ts'

/**
 * Get the device pixel ratio, potentially rounded and capped.
 * Will emit new values if it changes.
 *
 * @param options
 * @returns The current device pixel ratio, or the default if none can be resolved
 */
export function useDevicePixelRatio(options?: DevicePixelRatioOptions): number {
  return useSyncExternalStore(
    subscribeToDevicePixelRatio,
    () => getDevicePixelRatio(options),
    // The server can't know the DPR, so hydration has to render the default to
    // match its output. React re-renders with the actual DPR right after.
    () => getDefaultDevicePixelRatio(options),
  )
}
