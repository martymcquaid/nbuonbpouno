import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/chipify/projects/813486fa-66c0-4e28-b336-75f47d30d530/preview',
  plugins: [react()],
  css: {
    // Ensure CSS is processed and injected correctly
    devSourcemap: true,
  },
  server: {
    port: 5228,
    host: true,
    strictPort: true,
    hmr: {
      // HMR will be proxied through our backend
      port: 5228,
    },
  },
})
