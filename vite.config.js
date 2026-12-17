import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    // The 3D hero (three.js + fiber + drei) is lazy-loaded as its own chunk,
    // so a larger limit is expected for that async bundle and the main vendor chunk.
    chunkSizeWarningLimit: 1100,
  },
})
