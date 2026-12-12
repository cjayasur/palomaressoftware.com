import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Served at the root of a custom domain (www.palomaressoftware.com),
// so base stays '/'. public/CNAME + public/logo.png are copied into dist as-is.
export default defineConfig({
  plugins: [react()],
  build: { outDir: 'dist', target: 'es2019' },
})
