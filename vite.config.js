import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'
import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

const projectDir = dirname(fileURLToPath(import.meta.url))

export default defineConfig({
  base: process.env.VITE_BASE_URL || '/',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(projectDir, 'index.html'),
        about: resolve(projectDir, 'about/index.html'),
        contact: resolve(projectDir, 'contact/index.html'),
      },
    },
  },
})

