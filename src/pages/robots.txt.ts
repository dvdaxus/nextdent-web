import type { APIRoute } from 'astro';
import { site } from '../data/site';
import { withBase } from '../lib/url';

// DEMO: con site.isDemo = true bloquea toda indexación.
// Al pasar a producción se publica con PUBLIC_DEMO=false y queda abierto con el sitemap.
export const GET: APIRoute = ({ site: url }) => {
  const body = site.isDemo
    ? 'User-agent: *\nDisallow: /\n'
    : `User-agent: *\nAllow: /\n\nSitemap: ${new URL(withBase('/sitemap-index.xml'), url).href}\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
