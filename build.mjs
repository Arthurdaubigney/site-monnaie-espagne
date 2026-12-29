// Genera el sitio estático en dist/.  Uso: node build.mjs
import { cpSync, mkdirSync, rmSync, writeFileSync, appendFileSync } from 'node:fs';
import config from './site.config.mjs';
import { page } from './src/layout.mjs';
import home from './src/pages/home.mjs';
import { monedas, billetes } from './src/pages/catalog.mjs';
import { tasacion, contacto, gracias, notFound } from './src/pages/service.mjs';
import { avisoLegal, privacidad, cookies } from './src/pages/legal.mjs';

process.chdir(new URL('.', import.meta.url).pathname);
rmSync('dist', { recursive: true, force: true });
mkdirSync('dist');
cpSync('public', 'dist', { recursive: true });
cpSync('src/styles.css', 'dist/styles.css');
appendFileSync('dist/styles.css', '\n.mq-orient{display:block;padding:8px 14px 0;font-size:.72rem;color:var(--muted)}.dark-card{background:var(--ink-2)!important;box-shadow:inset 0 0 0 1px var(--hair-dark)!important}.dark-card a{color:var(--gold-soft)}.hl-actions{margin-top:36px;display:flex;flex-wrap:wrap;gap:12px}.form-legal{margin-top:16px;font-size:.82rem}.credits li{font-size:.85rem}.mosaic figure:nth-child(5):last-child{grid-column:span 12}\n');

const pages = [home, monedas, billetes, tasacion, contacto, gracias, avisoLegal(), privacidad(), cookies(), notFound];
for (const p of pages) writeFileSync(`dist/${p.file}`, page(p));

const indexable = pages.filter((p) => !p.noindex);
if (config.siteUrl) {
  writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexable.map((p) => `  <url><loc>${config.siteUrl}${p.path}</loc></url>`).join('\n')}
</urlset>
`);
}
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n${config.siteUrl ? `Sitemap: ${config.siteUrl}/sitemap.xml\n` : ''}`);

const pending = [['name', '[NOM]'], ['phone', '[NUMÉRO +34]'], ['tallyId', '']].filter(([k, v]) => config[k] === v).map(([k]) => k);
console.log(`${pages.length} páginas generadas en dist/`);
if (pending.length) console.warn(`PENDIENTE antes de publicar: ${pending.join(', ')} (ver site.config.mjs)`);
