import {renderToString} from 'react-dom/server'
import {describe, expect, test} from 'vitest'

import {
  getDevicePixelRatio,
  useDevicePixelRatio,
  type DevicePixelRatioOptions,
} from '../src/index.ts'

const DEFAULT_CASES: [string, DevicePixelRatioOptions | undefined, number][] = [
  ['no options', undefined, 1],
  ['custom default', {defaultDpr: 2}, 2],
  ['rounded default', {defaultDpr: 2.5}, 2],
  ['unrounded default', {defaultDpr: 2.5, round: false}, 2.5],
  ['default above the max', {defaultDpr: 5}, 3],
  ['default above a custom max', {defaultDpr: 5, maxDpr: 4}, 4],
]

function Dpr({options}: {options?: DevicePixelRatioOptions | undefined}) {
  return <span>{useDevicePixelRatio(options)}</span>
}

test('runs without a DOM', () => {
  expect(typeof window).toBe('undefined')
  expect(typeof document).toBe('undefined')
})

describe('hook', () => {
  test.each(DEFAULT_CASES)('renders the default dpr: %s', (_name, options, expected) => {
    expect(renderToString(<Dpr options={options} />)).toBe(`<span>${expected}</span>`)
  })
})

describe('function', () => {
  test.each(DEFAULT_CASES)('returns the default dpr: %s', (_name, options, expected) => {
    expect(getDevicePixelRatio(options)).toBe(expected)
  })
})
