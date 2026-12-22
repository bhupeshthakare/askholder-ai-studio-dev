import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import type { Plugin } from 'vite';
import { defineConfig } from 'vitest/config';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function copyDirectoryRecursive(srcDir: string, destDir: string): void {
  if (!fs.existsSync(srcDir)) return;
  fs.mkdirSync(destDir, { recursive: true });
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    const srcPath = path.join(srcDir, entry.name);
    const destPath = path.join(destDir, entry.name);
    if (entry.isDirectory()) {
      copyDirectoryRecursive(srcPath, destPath);
    } else if (entry.isFile()) {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function askholderStaticAssetsPlugin(): Plugin {
  const brandSrc = path.join(__dirname, 'images', 'brand');
  const distBrandDest = path.join(__dirname, 'dist', 'images', 'brand');

  return {
    name: 'askholder-static-assets',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const urlPath = (req.url ?? '').split('?')[0];
        if (!urlPath.startsWith('/images/') && !urlPath.startsWith('/screens/')) {
          next();
          return;
        }
        const safeRel = path.normalize(urlPath).replace(/^(\.\.(\/|\\|$))+/, '');
        const candidate = path.join(__dirname, safeRel);
        if (!candidate.startsWith(__dirname) || !fs.existsSync(candidate) || !fs.statSync(candidate).isFile()) {
          next();
          return;
        }
        const ext = path.extname(candidate).toLowerCase();
        const mimeTypes: Record<string, string> = {
          '.html': 'text/html; charset=utf-8',
          '.svg': 'image/svg+xml',
          '.png': 'image/png',
          '.jpg': 'image/jpeg',
          '.jpeg': 'image/jpeg',
          '.webp': 'image/webp',
          '.ico': 'image/x-icon',
          '.json': 'application/json; charset=utf-8',
          '.md': 'text/markdown; charset=utf-8',
          '.txt': 'text/plain; charset=utf-8',
          '.pdf': 'application/pdf',
        };
        res.setHeader('Content-Type', mimeTypes[ext] ?? 'application/octet-stream');
        fs.createReadStream(candidate).pipe(res);
      });
    },
    writeBundle() {
      copyDirectoryRecursive(brandSrc, distBrandDest);
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), askholderStaticAssetsPlugin()],
  publicDir: false,
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test/setup.ts',
    css: false,
  },
});
