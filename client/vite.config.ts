// ============================================
// Vite Config
//
// Responsible for the React plugin and the dev-time /api proxy to
// the Express server, so the client can call relative "/api/..."
// URLs in both dev and production.
// ============================================

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:4000',
        changeOrigin: true,
      },
    },
  },
});
