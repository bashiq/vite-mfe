import { federation } from '@module-federation/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    open: false,
    port: 5176,
    origin: 'http://localhost:5176',
  },
  preview: {
    port: 5176,
  },
  plugins: [
    react(),
    federation({
      name: 'viteViteRemote',
      exposes: {
        './App': './src/App.tsx',
      },
      remotes: {
        viteViteHost: 'http://localhost:5175/mf-manifest.json',
      },
      dts: false,
      filename: 'remoteEntry.js',
      manifest: true,
      shared: {
        react: {
          singleton: true,
          requiredVersion: '^19.2.4',
        },
        'react-dom': {
          singleton: true,
          requiredVersion: '^19.2.4',
        },
      },
    }),
  ],
  build: {
    target: 'chrome89',
  },
});
