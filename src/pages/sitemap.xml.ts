// Plan du site pour les moteurs de recherche (retour du 03/12/2026), servi à /sitemap.xml.
// Ajouter ici toute nouvelle page publique.
import type { APIRoute } from 'astro';

const routes = ['/', '/association', '/college', '/soutenir', '/pre-inscription', '/contact'];

export const GET: APIRoute = ({ site }) => {
  const lastmod = new Date().toISOString().slice(0, 10);
  const urls = routes
    .map((r) => `  <url><loc>${new URL(r, site).href.replace(/\/$/, r === '/' ? '/' : '')}</loc><lastmod>${lastmod}</lastmod></url>`)
    .join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } }
  );
};
