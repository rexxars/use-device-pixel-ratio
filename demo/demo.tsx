import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'

import {useDevicePixelRatio} from '../src/index.ts'

function Demo() {
  const dpr = useDevicePixelRatio()
  return (
    <div className="currentDpr">
      Device Pixel Ratio: <strong>{dpr}</strong>
    </div>
  )
}

const container = document.getElementById('root')
if (!container) {
  throw new Error('Missing `#root` element')
}

createRoot(container).render(
  <StrictMode>
    <Demo />
  </StrictMode>,
)
