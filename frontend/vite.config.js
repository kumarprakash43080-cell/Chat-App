import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    sourcemap: false,
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
      },
    },
  },
  server: {
    host: true,
    port: process.env.PORT || 3000,
    allowedHosts: ['chat-app-jgpu.onrender.com']
  },
  preview: {
    host: true,
    port: process.env.PORT || 3000,
  }
})