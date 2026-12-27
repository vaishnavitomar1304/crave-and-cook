interface VercelLikeRequest {
  url?: string;
}

interface VercelLikeResponse {
  status(code: number): VercelLikeResponse;
  setHeader(name: string, value: string): void;
  send(body: string): void;
}

export default function handler(_req: VercelLikeRequest, res: VercelLikeResponse) {
  res.status(410);
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('X-Robots-Tag', 'noindex, follow');
  res.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=86400');
  res.send(
    '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, follow"><title>410 Gone — Page Permanently Removed | CRAVE &amp; COOK</title><style>body{font-family:system-ui,-apple-system,sans-serif;background:#FDF6FE;color:#241426;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;padding:24px}main{max-width:560px;background:#fff;border:1px solid rgba(118,18,127,.18);border-radius:24px;padding:40px 32px;text-align:center;box-shadow:0 12px 32px rgba(118,18,127,.08)}h1{margin:8px 0 12px;font-size:28px;color:#4D075B}p{color:#5E3A64;line-height:1.6}a{display:inline-block;margin:8px 6px 0;padding:12px 22px;border-radius:999px;text-decoration:none;font-weight:700;font-size:14px}.primary{background:#EC278F;color:#fff}.secondary{border:1px solid rgba(118,18,127,.3);color:#4D075B}</style></head><body><main><p style="color:#EC278F;font-weight:700;letter-spacing:.14em;text-transform:uppercase;font-size:12px;margin:0">HTTP 410 Gone</p><h1>Page Permanently Removed</h1><p>This page has been permanently removed from CRAVE &amp; COOK. Explore our original homemade cake recipes and kitchen calculators below.</p><a class="primary" href="/recipes/category/cakes-baking">Explore Cake Recipes</a><a class="secondary" href="/recipes">Browse All Recipes</a></main></body></html>',
  );
}
