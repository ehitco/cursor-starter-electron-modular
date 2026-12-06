import { resolve } from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, externalizeDepsPlugin } from 'electron-vite'

const root = import.meta.dirname
const workspaceBundles = ['@modular/ipc-contract', '@modular/shared', 'zod']

export default defineConfig({
  main: {
    plugins: [externalizeDepsPlugin({ exclude: workspaceBundles })],
    resolve: {
      alias: {
        '@main': resolve(root, 'src/main'),
      },
    },
  },
  preload: {
    plugins: [externalizeDepsPlugin({ exclude: workspaceBundles })],
    build: {
      rollupOptions: {
        output: {
          format: 'cjs',
          entryFileNames: 'index.cjs',
        },
      },
    },
  },
  renderer: {
    root: resolve(root, 'src/renderer'),
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@renderer': resolve(root, 'src/renderer'),
      },
    },
    server: {
      strictPort: true,
    },
  },
})