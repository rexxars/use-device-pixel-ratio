// @env browser
import {act} from 'react'
import {createRoot, hydrateRoot, type Root} from 'react-dom/client'
import {renderToString} from 'react-dom/server'
import {afterEach, beforeEach, expect, test, vi} from 'vitest'

import {getDevicePixelRatio, useDevicePixelRatio} from '../src/index.ts'
import {BROWSER_DPR} from './constants.ts'

/*
 * Nothing is stubbed in this file: the hook reads the browser's own `devicePixelRatio` and
 * listens to its own `matchMedia`. The browsers are launched at `BROWSER_DPR` (1.5).
 */

let container: HTMLDivElement
let root: Root | undefined

beforeEach(() => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true)
  container = document.createElement('div')
  document.body.appendChild(container)
})

afterEach(() => {
  const mounted = root
  if (mounted) {
    act(() => mounted.unmount())
  }
  root = undefined
  container.remove()
})

function DprImage({round}: {round?: boolean}) {
  const dpr = useDevicePixelRatio({round})
  return <img src={`/image.jpg?dpr=${dpr}`} alt="" />
}

function renderedDpr(): string | undefined {
  return container.querySelector('img')?.getAttribute('src')?.split('dpr=')[1]
}

test('reads the device pixel ratio from the browser', () => {
  expect(window.devicePixelRatio).toBe(BROWSER_DPR)
  expect(getDevicePixelRatio()).toBe(1)
  expect(getDevicePixelRatio({round: false})).toBe(1.5)
})

test('renders the device pixel ratio from the browser', () => {
  const target = createRoot(container)
  root = target
  act(() => target.render(<DprImage round={false} />))
  expect(renderedDpr()).toBe('1.5')
})

test('hydrates without a mismatch, then renders the device pixel ratio from the browser', () => {
  container.innerHTML = renderToString(<DprImage round={false} />)
  expect(renderedDpr()).toBe('1')

  const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {})
  act(() => {
    root = hydrateRoot(container, <DprImage round={false} />)
  })

  expect(consoleError).not.toHaveBeenCalled()
  expect(renderedDpr()).toBe('1.5')
})
