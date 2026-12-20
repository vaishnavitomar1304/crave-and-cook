import express from 'express';
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';
import dotenv from 'dotenv';
import {generateRobotsTxt, generateSitemapXml} from './src/utils/sitemap';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const DATA_DIR = path.resolve(__dirname, 'data');
const SUBSCRIBERS_FILE = path.join(DATA_DIR, 'newsletter-subscribers.json');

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
  app.use(express.json());

  // Health endpoint
  app.get('/api/health', (_req, res) => {
    res.json({status: 'ok', brand: 'CRAVE & COOK'});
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
