import { defineConfig } from 'vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import { nitro } from 'nitro/vite'
import viteReact from '@vitejs/plugin-react'

export default defineConfig({
  server: {
    port: 3000,
  },
  plugins: [
    // react's vite plugin must come after start's vite plugin
    tanstackStart(),
    // nitro builds the server for the deployment target (auto-detects Vercel)
    nitro(),
    viteReact(),
  ],
})
