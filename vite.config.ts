import {join} from 'node:path'

import react from '@vitejs/plugin-react'
import {defineConfig} from 'vite'

export default defineConfig({
  plugins: [react()],
  root: join(import.meta.dirname, 'demo'),
})
