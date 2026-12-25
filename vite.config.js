import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base relativa: o build funciona em qualquer pasta (GitHub Pages, Netlify, servidor do cliente).
export default defineConfig({
  base: './',
  plugins: [react()],
  server: { host: '127.0.0.1' },
})
