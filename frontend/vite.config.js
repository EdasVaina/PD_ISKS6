import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // In dev, /api calls are forwarded to the Express backend
    proxy: { '/api': 'http://localhost:3000' },
  },
})
