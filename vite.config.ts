import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Production builds are deployed to GitHub Pages under /boulder-civic-map/.
// Dev server stays at root so the local preview keeps working.
// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/boulder-civic-map/' : '/',
  plugins: [react()],
}))
