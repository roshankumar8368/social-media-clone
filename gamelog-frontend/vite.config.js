import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/igdb': {
        target: 'https://api.igdb.com',
        changeOrigin: true,
        secure: true,
        rewrite: (path) => path.replace(/^\/igdb/, '/v4'),
        // 🌟 NEW: This intercepts the request and strips browser headers
        configure: (proxy, _options) => {
          proxy.on('proxyReq', (proxyReq, req, _res) => {
            // Remove headers that make IGDB think this is a browser request
            proxyReq.removeHeader('Origin');
            proxyReq.removeHeader('Referer');
          });
        }
      },
    },
  },
})