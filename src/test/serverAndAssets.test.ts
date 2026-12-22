// @vitest-environment node
import fs from 'node:fs';
import path from 'node:path';
import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { createApp } from '../../server.ts';
import { SCREEN_REGISTRY } from '../data/screens';
import { BRAND_ASSET_INVENTORY } from '../lib/brandAssets';

const ROOT_DIR = path.resolve(__dirname, '../..');

describe('ASKHolder Express Server, 31 Brand Assets & Original Screen Preservation', () => {
  it('contains all 31 brand assets on disk under images/brand/', () => {
    const brandDir = path.join(ROOT_DIR, 'images', 'brand');
    const diskFiles = fs.readdirSync(brandDir).sort();

    expect(BRAND_ASSET_INVENTORY).toHaveLength(31);
    expect(diskFiles).toHaveLength(31);

    const registryFiles = BRAND_ASSET_INVENTORY.map((a) => a.filename).sort();
    expect(diskFiles).toEqual(registryFiles);

    for (const filename of diskFiles) {
      const stats = fs.statSync(path.join(brandDir, filename));
      expect(stats.isFile()).toBe(true);
      expect(stats.size).toBeGreaterThan(0);
    }
  });

  it('preserves all 19 original Stitch HTML files on disk under screens/', () => {
    expect(SCREEN_REGISTRY).toHaveLength(19);
    for (const screenDef of SCREEN_REGISTRY) {
      const rel = screenDef.originalHtmlPath.replace(/^\//, '');
      const fullPath = path.join(ROOT_DIR, rel);
      expect(fs.existsSync(fullPath)).toBe(true);
      expect(fs.statSync(fullPath).size).toBeGreaterThan(0);
    }
  });

  it('responds 200 OK on GET /api/health and GET /health with JSON', async () => {
    const { app } = await createApp({ isProduction: false, enableViteMiddleware: false, rootDir: ROOT_DIR });

    const apiRes = await request(app).get('/api/health');
    expect(apiRes.status).toBe(200);
    expect(apiRes.headers['content-type']).toMatch(/application\/json/);
    expect(apiRes.body).toMatchObject({
      ok: true,
      service: 'askholder-platform',
      checkpoint: 1,
      supabaseConnected: false,
    });

    const healthRes = await request(app).get('/health');
    expect(healthRes.status).toBe(200);
    expect(healthRes.body).toEqual({ ok: true });

    const missingApiRes = await request(app).get('/api/not-found');
    expect(missingApiRes.status).toBe(404);
    expect(missingApiRes.body.ok).toBe(false);
  });

  it('serves all 31 brand assets and preserved screens over Express static routes', async () => {
    const { app } = await createApp({ isProduction: false, enableViteMiddleware: false, rootDir: ROOT_DIR });

    for (const asset of BRAND_ASSET_INVENTORY) {
      const res = await request(app).get(asset.publicPath);
      expect(res.status, `Expected 200 for ${asset.publicPath}`).toBe(200);
    }

    const screenRes = await request(app).get('/screens/public-homepage/PublicHomepage.html');
    expect(screenRes.status).toBe(200);
    expect(screenRes.text).toContain('ASKHolder');
  });
});
