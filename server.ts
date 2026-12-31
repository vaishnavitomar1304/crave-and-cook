import express from 'express';
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';
import dotenv from 'dotenv';
import {generateRobotsTxt, generateSitemapXml} from './src/utils/sitemap';
import {isRemovedGonePath} from './src/data/removedUrls';
import {
  handleAdminAuthRequest,
  handleAdminReviewsRequest,
  handlePublicReviewsRequest,
  type GenericApiResponse,
} from './src/server/reviewsHandlers';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const DATA_DIR = path.resolve(__dirname, 'data');
const SUBSCRIBERS_FILE = path.join(DATA_DIR, 'newsletter-subscribers.json');

function sendGenericApiResponse(res: express.Response, result: GenericApiResponse) {
  for (const [key, value] of Object.entries(result.headers)) {
    res.setHeader(key, value);
  }
  res.status(result.statusCode).json(result.body);
}

function ensureSubscriberStore() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, {recursive: true});
  }
  if (!fs.existsSync(SUBSCRIBERS_FILE)) {
    fs.writeFileSync(SUBSCRIBERS_FILE, JSON.stringify([], null, 2), 'utf-8');
  }
}

interface SubscriberRecord {
  email: string;
  subscribedAt: string;
}

function readSubscribers(): SubscriberRecord[] {
  ensureSubscriberStore();
  try {
    const raw = fs.readFileSync(SUBSCRIBERS_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeSubscribers(records: SubscriberRecord[]) {
  ensureSubscriberStore();
  fs.writeFileSync(SUBSCRIBERS_FILE, JSON.stringify(records, null, 2), 'utf-8');
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({limit: '32kb'}));

  // Canonical host/HTTPS enforcement (only applies to craveandcook.online domains)
  app.use((req, res, next) => {
    const rawHost = (req.headers.host || '').split(':')[0].toLowerCase();
    const forwardedProto = String(req.headers['x-forwarded-proto'] || '').split(',')[0].trim().toLowerCase();
    if (
      rawHost === 'craveandcook.online' ||
      (rawHost === 'www.craveandcook.online' && forwardedProto === 'http')
    ) {
      res.redirect(301, `https://www.craveandcook.online${req.originalUrl}`);
      return;
    }
    next();
  });

  // Permanently removed articles, guides, recipes, and legacy categories: return explicit HTTP 410 Gone
  app.use((req, res, next) => {
    if ((req.method === 'GET' || req.method === 'HEAD') && isRemovedGonePath(req.path)) {
      res.status(410);
      res.setHeader('X-Robots-Tag', 'noindex, follow');
      res.setHeader('Cache-Control', 'public, max-age=3600');
      res
        .type('text/html; charset=utf-8')
        .send(
          '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, follow"><title>410 Gone — Page Permanently Removed | CRAVE &amp; COOK</title><style>body{font-family:system-ui,-apple-system,sans-serif;background:#FDF6FE;color:#241426;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;padding:24px}main{max-width:560px;background:#fff;border:1px solid rgba(118,18,127,.18);border-radius:24px;padding:40px 32px;text-align:center;box-shadow:0 12px 32px rgba(118,18,127,.08)}h1{margin:8px 0 12px;font-size:28px;color:#4D075B}p{color:#5E3A64;line-height:1.6}a{display:inline-block;margin:8px 6px 0;padding:12px 22px;border-radius:999px;text-decoration:none;font-weight:700;font-size:14px}.primary{background:#EC278F;color:#fff}.secondary{border:1px solid rgba(118,18,127,.3);color:#4D075B}</style></head><body><main><p style="color:#EC278F;font-weight:700;letter-spacing:.14em;text-transform:uppercase;font-size:12px;margin:0">HTTP 410 Gone</p><h1>Page Permanently Removed</h1><p>This page has been permanently removed from CRAVE &amp; COOK. Explore our original homemade cake recipes and kitchen calculators below.</p><a class="primary" href="/recipes/category/cakes-baking">Explore Cake Recipes</a><a class="secondary" href="/recipes">Browse All Recipes</a></main></body></html>',
        );
      return;
    }
    next();
  });

  // Health endpoint
  app.get('/api/health', (_req, res) => {
    res.json({status: 'ok', brand: 'CRAVE & COOK'});
  });

  // Recipe Rating & Review System API (shared with Vercel Serverless Functions)
  app.all('/api/reviews', async (req, res) => {
    const result = await handlePublicReviewsRequest({
      method: req.method,
      headers: req.headers as Record<string, string | string[] | undefined>,
      query: req.query as Record<string, string | string[] | undefined>,
      body: req.body,
    });
    sendGenericApiResponse(res, result);
  });

  app.all('/api/admin/auth', async (req, res) => {
    const result = await handleAdminAuthRequest({
      method: req.method,
      headers: req.headers as Record<string, string | string[] | undefined>,
      query: req.query as Record<string, string | string[] | undefined>,
      body: req.body,
    });
    sendGenericApiResponse(res, result);
  });

  app.all('/api/admin/reviews', async (req, res) => {
    const result = await handleAdminReviewsRequest({
      method: req.method,
      headers: req.headers as Record<string, string | string[] | undefined>,
      query: req.query as Record<string, string | string[] | undefined>,
      body: req.body,
    });
    sendGenericApiResponse(res, result);
  });

  // Dynamic XML Sitemap & robots.txt (always served before Vite/SPA fallback)
  app.get('/sitemap.xml', (_req, res) => {
    res.status(200);
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.send(generateSitemapXml());
  });

  app.get('/robots.txt', (_req, res) => {
    res.status(200);
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=300, must-revalidate');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.send(generateRobotsTxt());
  });

  // Real Newsletter Subscription Storage Endpoint
  app.post('/api/newsletter', (req, res) => {
    const emailRaw = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRaw || !emailRegex.test(emailRaw)) {
      res.status(400).json({
        ok: false,
        message: 'Please enter a valid email address.',
      });
      return;
    }

    const existing = readSubscribers();
    const alreadySubscribed = existing.some((entry) => entry.email === emailRaw);

    if (alreadySubscribed) {
      res.status(200).json({
        ok: true,
        alreadySubscribed: true,
        message: 'You are already subscribed to CRAVE & COOK dispatches.',
      });
      return;
    }

    const updated = [
      ...existing,
      {
        email: emailRaw,
        subscribedAt: new Date().toISOString(),
      },
    ];
    writeSubscribers(updated);

    res.status(201).json({
      ok: true,
      alreadySubscribed: false,
      message: 'Welcome! Your email has been saved to the CRAVE & COOK newsletter list.',
    });
  });

  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
        ws: false,
      },
      appType: 'spa',
    });

    // When HMR is disabled, prevent Vite 8's client from attempting failing WebSocket connections
    app.get('/@vite/client', (_req, res) => {
      res.type('application/javascript').send(`
const sheetsMap = new Map();
export function updateStyle(id, content) {
  let style = sheetsMap.get(id);
  if (!style) {
    style = document.createElement('style');
    style.setAttribute('type', 'text/css');
    style.setAttribute('data-vite-dev-id', id);
    style.textContent = content;
    document.head.appendChild(style);
    sheetsMap.set(id, style);
  } else {
    style.textContent = content;
  }
}
export function removeStyle(id) {
  const style = sheetsMap.get(id);
  if (style) {
    document.head.removeChild(style);
    sheetsMap.delete(id);
  }
}
export function createHotContext() {
  const hot = {
    data: {},
    accept() {},
    acceptExports() {},
    dispose() {},
    prune() {},
    invalidate() {},
    on() {},
    off() {},
    send() {},
  };
  return hot;
}
export function injectQuery(url) {
  return url;
}
export class ErrorOverlay extends HTMLElement {}
`);
    });

    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (req, res) => {
      if (req.path.startsWith('/api/')) {
        res.status(404).json({error: 'Not found'});
        return;
      }
      if (
        req.path.startsWith('/assets/') ||
        req.path.startsWith('/src/assets/') ||
        /\.(xml|txt|json|ico|svg|png|jpg|jpeg|webp|css|js|map)$/i.test(req.path)
      ) {
        res.status(404).type('text/plain').send('Not found');
        return;
      }
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`CRAVE & COOK server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
