import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import express, { type Express, type Request, type Response } from 'express';
import type { ViteDevServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export interface CreateAppOptions {
  isProduction?: boolean;
  enableViteMiddleware?: boolean;
  rootDir?: string;
}

export interface CreatedServerApp {
  app: Express;
  vite?: ViteDevServer;
}

export async function createApp(options: CreateAppOptions = {}): Promise<CreatedServerApp> {
  const rootDir = options.rootDir ?? __dirname;
  const isProduction = options.isProduction ?? process.env.NODE_ENV === 'production';
  const enableViteMiddleware = options.enableViteMiddleware ?? !isProduction;

  const app = express();
  app.disable('x-powered-by');
  app.use(express.json());

  app.get('/api/health', (_req: Request, res: Response) => {
    res.status(200).json({
      ok: true,
      service: 'askholder-platform',
      checkpoint: 1,
      mode: isProduction ? 'production' : 'development',
      supabaseConnected: false,
      timestamp: new Date().toISOString(),
    });
  });

  app.get('/health', (_req: Request, res: Response) => {
    res.status(200).json({ ok: true });
  });

  app.use('/api', (_req: Request, res: Response) => {
    res.status(404).json({
      ok: false,
      error: 'API endpoint not implemented in Checkpoint 1',
    });
  });

  app.use('/images', express.static(path.join(rootDir, 'images'), { dotfiles: 'deny' }));
  app.use('/screens', express.static(path.join(rootDir, 'screens'), { dotfiles: 'deny' }));

  let vite: ViteDevServer | undefined;

  if (enableViteMiddleware) {
    const { createServer: createViteServer } = await import('vite');
    vite = await createViteServer({
      root: rootDir,
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.join(rootDir, 'dist');
    const distIndex = path.join(distDir, 'index.html');

    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir, { dotfiles: 'deny' }));
    }

    app.use((req: Request, res: Response, next) => {
      if (req.method !== 'GET' && req.method !== 'HEAD') {
        next();
        return;
      }
      if (fs.existsSync(distIndex)) {
        res.sendFile(distIndex);
        return;
      }
      res.status(503).json({
        ok: false,
        error: 'Client build not found. Run npm run build first.',
      });
    });
  }

  return { app, vite };
}

async function startServer(): Promise<void> {
  const PORT = Number(process.env.PORT) || 3000;
  const HOST = process.env.HOST || '0.0.0.0';
  const { app } = await createApp();

  app.listen(PORT, HOST, () => {
    console.log(`ASKHolder server listening at http://${HOST}:${PORT}`);
  });
}

const isMainEntry =
  typeof process.argv[1] === 'string' &&
  import.meta.url === pathToFileURL(process.argv[1]).href;

if (isMainEntry && !process.env.VITEST) {
  startServer().catch((error) => {
    console.error('Failed to start ASKHolder server:', error);
    process.exit(1);
  });
}
