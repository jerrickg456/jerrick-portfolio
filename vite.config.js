import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages serves the site from /jerrick-portfolio/, Vercel serves it from the domain root.
// Vercel sets VERCEL=1 during its builds.
export default defineConfig({
  plugins: [react()],
  base: process.env.VERCEL ? '/' : '/jerrick-portfolio/',
})
