import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
  ],
  css: {
    postcss: './postcss.config.js',
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    sourcemap: false,
    chunkSizeWarningLimit: 800,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('monaco-editor')) {
              return 'vendor-editor';
            }
            if (id.includes('three') || id.includes('@react-three')) {
              return 'vendor-three';
            }
            if (id.includes('jspdf') || id.includes('html-to-image')) {
              return 'vendor-export';
            }
            if (id.includes('reactflow')) {
              return 'vendor-flow';
            }
            if (id.includes('lucide-react') || id.includes('@radix-ui') || id.includes('framer-motion')) {
              return 'vendor-ui';
            }
            if (id.includes('react') || id.includes('react-dom') || id.includes('react-router-dom')) {
              return 'vendor-react';
            }
          }
        },
      },
    },
  },
  server: {
    host: '0.0.0.0',
    port: 5173,
    proxy: {
      '/api': {
        target: process.env.VITE_BACKEND_URL || 'https://skemly-ai.onrender.com',
        changeOrigin: true,
        secure: true,
        bypass(req) {
          if (req.url && /^\/api-docs(?:[/?]|$)/.test(req.url)) {
            return req.url;
          }
        },
      },
      '/socket.io': {
        target: process.env.VITE_BACKEND_URL || 'https://skemly-ai.onrender.com',
        ws: true,
        changeOrigin: true,
        secure: true,
      },
    },
  },
});
