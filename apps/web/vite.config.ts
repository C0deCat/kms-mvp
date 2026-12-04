import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'kms-pdf-worker',
      configureServer(server) {
        const require = createRequire(import.meta.url);
        const worker = readFileSync(require.resolve('pdfjs-dist/build/pdf.worker.min.mjs'));
        server.middlewares.use('/__kms/pdf.worker.min.mjs', (_request, response) => {
          // Serve the PDF.js module without Vite's development client or import analysis.
          response.setHeader('Content-Type', 'text/javascript; charset=utf-8');
          response.end(worker);
        });
      },
    },
  ],
});
