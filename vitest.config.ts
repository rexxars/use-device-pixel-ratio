import {playwright} from '@vitest/browser-playwright'
import {defineConfig} from 'vitest/config'

import {BROWSER_DPR} from './test/constants.ts'

export default defineConfig({
  test: {
    restoreMocks: true,
    unstubGlobals: true,
    projects: [
      {
        extends: true,
        test: {
          name: 'node',
          environment: 'node',
          include: ['test/server.test.tsx'],
        },
      },
      {
        extends: true,
        test: {
          name: 'jsdom',
          environment: 'jsdom',
          include: ['test/index.test.tsx'],
        },
      },
      {
        extends: true,
        test: {
          name: 'browser',
          include: ['test/index.test.tsx', 'test/browser.test.tsx'],
          browser: {
            enabled: true,
            headless: true,
            provider: playwright({contextOptions: {deviceScaleFactor: BROWSER_DPR}}),
            instances: [{browser: 'chromium'}, {browser: 'firefox'}, {browser: 'webkit'}],
          },
        },
      },
    ],
  },
})
