import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        wieRijdt: 'wie-rijdt/index.html',
        rondje: 'rondje/index.html',
      },
    },
  },
  server: {
    port: 3000,
    open: true
  }
})
