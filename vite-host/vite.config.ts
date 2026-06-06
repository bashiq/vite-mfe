import { federation } from '@module-federation/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    open: false,
    port: 5175,
    origin: 'http://localhost:5175',
  },
  preview: {
    port: 5175,
  },
  plugins: [
    react(),
    federation({
      name: 'viteViteHost',
      exposes: {
        './useEmployeeAccess': './src/useEmployeeAccess.ts',
      },
      remotes: {
        viteViteRemote: 'http://localhost:5176/mf-manifest.json',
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
