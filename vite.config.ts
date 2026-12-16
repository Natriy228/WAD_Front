import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  server: { port: 3000,
    proxy: {
            '/api': {
                target: 'http://localhost:5173',
                changeOrigin: true,
            },
            '/s3': {
                target: 'https://localhost:9000',
                changeOrigin: true,
                rewrite: (path) => path.replace(/^\/s3/, ''),
            }
        }
   },
  plugins: [react()],
  base: "/WAD_Front/"
})
