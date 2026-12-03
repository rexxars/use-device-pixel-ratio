import {act, type ReactNode} from 'react'
import {createRoot, hydrateRoot, type Root} from 'react-dom/client'
import {renderToString} from 'react-dom/server'
import {afterEach, beforeEach, describe, expect, test, vi} from 'vitest'

import {
  getDevicePixelRatio,
  useDevicePixelRatio,
  type DevicePixelRatioOptions,
} from '../src/index.ts'

interface MatchMediaMock {
  matchMedia: (query: string) => MediaQueryListMock
  trigger: () => void
}

interface MediaQueryListMock {
  addEventListener: (type: string, listener: EventListenerOrEventListenerObject) => void
  removeEventListener: (type: string, listener: EventListenerOrEventListenerObject) => void
}

let container: HTMLDivElement
let root: Root | undefined

beforeEach(() => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true)
  vi.stubGlobal('devicePixelRatio', 1)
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

function DprDisplay({options}: {options?: DevicePixelRatioOptions}) {
  const dpr = useDevicePixelRatio(options)
  return <>DPR is {dpr}</>
}

function DprImage() {
  const dpr = useDevicePixelRatio()
  return <img src={`/image.jpg?dpr=${dpr}`} alt="" />
}

function renderElement(element: ReactNode): void {
  const target = root ?? createRoot(container)
  root = target
  act(() => target.render(element))
}

function render(options?: DevicePixelRatioOptions): void {
  renderElement(<DprDisplay options={options} />)
}

describe('hook', () => {
  test('renders with no options', () => {
    render()
    expect(container.textContent).toBe('DPR is 1')
  })

  test('renders with no options and no devicePixelRatio window prop', () => {
    vi.stubGlobal('devicePixelRatio', undefined)
    render()
    expect(container.textContent).toBe('DPR is 1')
  })

  test('renders with custom default device pixel ratio', () => {
    vi.stubGlobal('devicePixelRatio', undefined)
    render({defaultDpr: 2})
    expect(container.textContent).toBe('DPR is 2')
  })

  test('rounds down by default', () => {
    vi.stubGlobal('devicePixelRatio', Math.PI)
    render()
    expect(container.textContent).toBe('DPR is 3')
  })

  test('can be told not to round down', () => {
    vi.stubGlobal('devicePixelRatio', 2.14)
    render({round: false})
    expect(container.textContent).toBe('DPR is 2.14')
  })

  test('limits to 3 dpr by default', () => {
    vi.stubGlobal('devicePixelRatio', 5)
    render()
    expect(container.textContent).toBe('DPR is 3')
  })

  test('can be given custom maximum dpr', () => {
    vi.stubGlobal('devicePixelRatio', 5)
    render({maxDpr: 4})
    expect(container.textContent).toBe('DPR is 4')
  })

  test('reacts to changes in dpr', () => {
    const {matchMedia, trigger} = createMatchMediaMock()
    vi.stubGlobal('matchMedia', matchMedia)
    vi.stubGlobal('devicePixelRatio', 2)

    render()
    expect(container.textContent).toBe('DPR is 2')

    act(() => {
      vi.stubGlobal('devicePixelRatio', 1)
      trigger()
    })
    expect(container.textContent).toBe('DPR is 1')
  })

  test('updates when options change', () => {
    vi.stubGlobal('devicePixelRatio', 3)
    render({maxDpr: 3})
    render({maxDpr: 2})
    expect(container.textContent).toBe('DPR is 2')
  })

  test('listens for changes to the actual dpr, not the rounded one', () => {
    const matchMedia = vi.fn(createMatchMediaMock().matchMedia)
    vi.stubGlobal('matchMedia', matchMedia)
    vi.stubGlobal('devicePixelRatio', 1.5)

    render()
    expect(container.textContent).toBe('DPR is 1')
    expect(matchMedia).toHaveBeenLastCalledWith(expect.stringContaining('(resolution: 1.5dppx)'))
  })

  test('keeps listening when the dpr changes but the rounded dpr does not', () => {
    const {matchMedia: mockMatchMedia, trigger} = createMatchMediaMock()
    const matchMedia = vi.fn(mockMatchMedia)
    vi.stubGlobal('matchMedia', matchMedia)
    vi.stubGlobal('devicePixelRatio', 1.5)

    render()
    act(() => {
      vi.stubGlobal('devicePixelRatio', 1.75)
      trigger()
    })
    expect(container.textContent).toBe('DPR is 1')
    expect(matchMedia).toHaveBeenLastCalledWith(expect.stringContaining('(resolution: 1.75dppx)'))
  })

  test('shares one media query listener between hooks', () => {
    const matchMedia = vi.fn(createMatchMediaMock().matchMedia)
    vi.stubGlobal('matchMedia', matchMedia)

    renderElement(
      <>
        <DprDisplay />
        <DprDisplay options={{maxDpr: 2}} />
        <DprDisplay options={{round: false}} />
      </>,
    )
    expect(matchMedia).toHaveBeenCalledTimes(1)
  })

  test('stops listening once every hook has unmounted', () => {
    const {matchMedia: mockMatchMedia, trigger} = createMatchMediaMock()
    const matchMedia = vi.fn(mockMatchMedia)
    vi.stubGlobal('matchMedia', matchMedia)

    render()
    const mounted = root
    act(() => mounted?.unmount())
    root = undefined

    vi.stubGlobal('devicePixelRatio', 2)
    trigger()
    expect(matchMedia).toHaveBeenCalledTimes(1)
  })

  test('hydrates without a mismatch, then renders the actual dpr', () => {
    vi.stubGlobal('devicePixelRatio', undefined)
    container.innerHTML = renderToString(<DprImage />)

    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {})
    vi.stubGlobal('devicePixelRatio', 2)
    act(() => {
      root = hydrateRoot(container, <DprImage />)
    })

    expect(consoleError).not.toHaveBeenCalled()
    expect(container.querySelector('img')?.getAttribute('src')).toBe('/image.jpg?dpr=2')
  })
})

describe('function', () => {
  test('can get with no options', () => {
    expect(getDevicePixelRatio()).toBe(1)
  })

  test('get with no options and no devicePixelRatio window prop', () => {
    vi.stubGlobal('devicePixelRatio', undefined)
    expect(getDevicePixelRatio()).toBe(1)
  })

  test('get with custom default device pixel ratio', () => {
    vi.stubGlobal('devicePixelRatio', undefined)
    expect(getDevicePixelRatio({defaultDpr: 2})).toBe(2)
  })

  test('rounds down by default', () => {
    vi.stubGlobal('devicePixelRatio', Math.PI)
    expect(getDevicePixelRatio()).toBe(3)
  })

  test('can be told not to round down', () => {
    vi.stubGlobal('devicePixelRatio', 2.14)
    expect(getDevicePixelRatio({round: false})).toBe(2.14)
  })

  test('limits to 3 dpr by default', () => {
    vi.stubGlobal('devicePixelRatio', 5)
    expect(getDevicePixelRatio()).toBe(3)
  })

  test('can be given custom maximum dpr', () => {
    vi.stubGlobal('devicePixelRatio', 5)
    expect(getDevicePixelRatio({maxDpr: 4})).toBe(4)
  })
})

/**
 * JSDOM does not implement `matchMedia`, so we need a stand-in that lets the
 * test fire `change` events on demand to verify that the hook re-renders.
 */
function createMatchMediaMock(): MatchMediaMock {
  const listeners = new Set<EventListenerOrEventListenerObject>()

  return {
    matchMedia: () => ({
      addEventListener: (_type, listener) => listeners.add(listener),
      removeEventListener: (_type, listener) => listeners.delete(listener),
    }),
    trigger: () => {
      for (const listener of listeners) {
        const event = new Event('change')
        if (typeof listener === 'function') {
          listener(event)
        } else {
          listener.handleEvent(event)
        }
      }
    },
  }
}
