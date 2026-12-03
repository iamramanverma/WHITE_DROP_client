import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');
const robotsPath = path.join(dist, 'robots.txt');
const sitemapPath = path.join(dist, 'sitemap.xml');
const siteUrl = (process.env.VITE_SITE_URL || '').trim().replace(/\/+$/, '');
const routes = ['', '/products', '/customize', '/gallery', '/about', '/contact'];

if (!/^https?:\/\/[a-z0-9.-]+(?::\d+)?$/i.test(siteUrl)) {
  if (fs.existsSync(sitemapPath)) fs.unlinkSync(sitemapPath);
  if (fs.existsSync(robotsPath)) fs.writeFileSync(robotsPath, 'User-agent: *\nAllow: /\nDisallow: /admin\n');
  console.warn('VITE_SITE_URL is not set to a public site origin; the production sitemap was omitted.');
  process.exit(0);
}

const urls = routes.map((route) => `  <url><loc>${siteUrl}${route}</loc></url>`).join('\n');
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
fs.writeFileSync(sitemapPath, sitemap);
fs.writeFileSync(robotsPath, `User-agent: *\nAllow: /\nDisallow: /admin\nSitemap: ${siteUrl}/sitemap.xml\n`);
console.log(`Generated sitemap for ${siteUrl}`);
