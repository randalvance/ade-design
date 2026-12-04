import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: [
      { find: /^@\//, replacement: `${path.resolve(import.meta.dirname, './src')}/` },
      // @primepaw/ui's own imports (libs/ui/components.json).
      { find: /^@ui\//, replacement: `${path.resolve(import.meta.dirname, './libs/ui/src')}/` },
    ],
  },
})
