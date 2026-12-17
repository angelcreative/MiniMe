import path from 'path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/** Dev only: without this, Vite resolves "/app" to App.tsx and serves its code. */
const appRoute: Plugin = {
  name: 'app-route',
  configureServer(server) {
    server.middlewares.use((req, _res, next) => {
      if (req.url) req.url = req.url.replace(/^\/app(?=$|\?)/, '/app.html');
      next();
    });
  },
};

export default defineConfig({
  server: {
    port: 3000,
    host: '0.0.0.0',
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:8080',
        changeOrigin: true,
      },
    },
  },
  build: {
    rollupOptions: {
      input: {
        landing: path.resolve(__dirname, 'index.html'),
        app: path.resolve(__dirname, 'app.html'),
      },
    },
  },
  plugins: [react(), appRoute],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },
});
