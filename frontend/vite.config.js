import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

const basePath = process.env.BASE_PATH || '/'

export default defineConfig({
  base: basePath,
  plugins: [react()],
  server: {
    // Proxy API calls during local development to the backend on port 4000
    proxy: {
      '/api': 'http://localhost:4000',
    },
  },
  define: {
    __BASE_PATH__: JSON.stringify(basePath),
  },
})
