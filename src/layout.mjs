import { readFileSync } from 'node:fs';
import config from '../site.config.mjs';

export const images = JSON.parse(readFileSync(new URL('./images.json', import.meta.url), 'utf8'));

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const N = esc(config.name);
export const PHONE = esc(config.phone);
const digits = config.phone.replace(/[^\d+]/g, '');
export const phoneLink = (cls = '') =>
  /^\+34\d{9}$/.test(digits) ? `<a class="${cls}" href="tel:${digits}">${PHONE}</a>` : `<span class="${cls}">${PHONE}</span>`;

export const ZONE = 'Expertos en desplazamiento por Madrid y alrededores';
export const PAY = 'pago por transferencia bancaria';
export const ORIENT = 'Valor orientativo, según estado y rareza';
export const CTA_URL = '/contacto#tasacion';

export const arr = '<span class="arr"><svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M3 11 11 3M5 3h6v6" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span>';
export const btn = (href, label, kind = 'gold', extra = '') => `<a class="btn btn--${kind} ${extra}" href="${href}">${label} ${arr}</a>`;

export function img(key, { alt, lazy = true, style = '' } = {}) {
  const i = images[key];
  if (!i) throw new Error(`Imagen desconocida: ${key}`);
  const fit = i.fit && `object-fit:${i.fit};background:${i.bg}`;
  const css = [i.position && `object-position:${i.position}`, fit, style].filter(Boolean).join(';');
  return `<img src="/img/${i.file}" width="${i.width}" height="${i.height}" alt="${esc(alt ?? i.alt)}"${lazy ? ' loading="lazy"' : ' fetchpriority="high"'} decoding="async"${css ? ` style="${css}"` : ''}>`;
}

export const head2 = (eyebrow, id, title, lede) => `
  <div class="sec-head">
    <div><span class="eyebrow reveal">${eyebrow}</span><h2 id="${id}" class="reveal" style="--i:1">${title}</h2></div>
    <p class="lede reveal" style="--i:2">${lede}</p>
  </div>`;

export const pageHero = (crumb, eyebrow, h1, lede) => `
  <section class="hero hero--page is-dark">
    <div class="wrap">
      <p class="crumbs reveal"><a href="/">Inicio</a> &nbsp;/&nbsp; ${crumb}</p>
      ${eyebrow ? `<span class="eyebrow reveal">${eyebrow}</span>` : ''}
      <h1 class="reveal" style="--i:1">${h1}</h1>
      <p class="lede reveal" style="--i:2">${lede}</p>
    </div>
  </section>`;

export const faq = (title, items) => `
  <section class="section is-paper2" aria-labelledby="faq">
    <div class="wrap">
      <div class="sec-head sec-head--center"><span class="eyebrow reveal">Preguntas frecuentes</span><h2 id="faq" class="reveal" style="--i:1">${title}</h2></div>
      <div class="faq reveal">
        ${items.map(([q, a]) => `<details><summary>${q}<i></i></summary><p class="ans">${a}</p></details>`).join('\n        ')}
      </div>
    </div>
  </section>`;

export const cta = () => `
  <section class="section is-dark cta-band" aria-labelledby="cta-title">
    <div class="wrap">
      <span class="eyebrow reveal">Tasación gratuita y confidencial</span>
      <h2 id="cta-title" class="reveal" style="--i:1">¿Qué esconde <em>su colección?</em></h2>
      <p class="lede reveal" style="--i:2">Onzas de oro, duros de plata, billetes del Banco de España: cuéntenos qué tiene mediante el formulario. Estudiamos cada solicitud con atención, sin compromiso de venta.</p>
      ${btn(CTA_URL, 'Pedir tasación', 'gold', 'reveal')}
      <div class="cta-meta reveal" style="--i:4"><span>Sin compromiso</span><span>Total confidencialidad</span><span>Madrid y alrededores</span><span>Pago por transferencia bancaria</span></div>
    </div>
  </section>`;

// Motivo: las columnas de Hércules dentro de una moneda.
const mark = '<svg width="34" height="34" viewBox="0 0 40 40" fill="none" aria-hidden="true"><circle cx="20" cy="20" r="18.5" stroke="currentColor" stroke-width="1.2"/><circle cx="20" cy="20" r="14.5" stroke="currentColor" stroke-width=".8" stroke-dasharray="1.6 2.4"/><path d="M13 13h5M22 13h5M14 27h3M23 27h3M15.500 13v14M24.500 13v14M12 29h16M12 22c4-3 12 1 16-3" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>';
export const brand = `<a class="brand" href="/" aria-label="${N} — inicio">${mark}<span><b>${N}</b></span></a>`;

const NAV = [['/', 'Inicio'], ['/monedas', 'Monedas'], ['/billetes', 'Billetes'], ['/tasacion', 'Tasación y compra'], [CTA_URL, 'Contacto']];

function header(path) {
  const current = (href) => (href.split('#')[0] === path ? ' aria-current="page"' : '');
  const links = NAV.map(([h, l]) => `<li><a href="${h}"${current(h)}>${l}</a></li>`).join('');
  return `<a class="skip" href="#main">Saltar al contenido</a>
<header class="site-header">
  <nav class="nav" aria-label="Navegación principal">
    ${brand}
    <ul class="nav-links">${links}</ul>
    <a class="btn btn--gold btn--sm nav-cta" href="${CTA_URL}">Pedir tasación ${arr}</a>
    <button class="nav-toggle" type="button" aria-label="Abrir el menú" aria-expanded="false" aria-controls="mobile-menu"><span></span><span></span></button>
  </nav>
</header>
<div class="mobile-menu" id="mobile-menu">
  ${NAV.map(([h, l]) => `<a href="${h}">${l}</a>`).join('\n  ')}
  <a class="btn btn--gold" href="${CTA_URL}">Pedir tasación ${arr}</a>
</div>`;
}

const col = (title, links) => `<div><h4>${title}</h4><ul>${links.map(([h, l]) => `<li><a href="${h}">${l}</a></li>`).join('')}</ul></div>`;

const footer = () => `<footer class="site-footer">
  <div class="wrap">
    <div class="foot-grid">
      <div class="foot-brand">
        ${brand}
        <p>Tasación y compra a particulares de monedas y billetes antiguos españoles. ${ZONE}.</p>
        <p>Teléfono: ${phoneLink()}</p>
      </div>
      ${col('El servicio', [['/tasacion', 'Tasación y compra'], [CTA_URL, 'Pedir tasación'], [CTA_URL, 'Contacto']])}
      ${col('Monedas', [['/monedas#oro', 'Onzas y escudos de oro'], ['/monedas#plata', 'Duros y pesetas de plata'], ['/monedas#reales', 'Reales de a ocho'], ['/monedas#republica', 'Segunda República']])}
      ${col('Billetes', [['/billetes#siglo-xix', 'Siglo XIX'], ['/billetes#alfonso-xiii', 'Alfonso XIII'], ['/billetes#republica', 'República y Guerra Civil'], ['/billetes#franquismo', 'Época franquista']])}
    </div>
    <div class="foot-bottom">
      <span>© ${new Date().getFullYear()} ${N} · <a href="/aviso-legal">Aviso legal</a> · <a href="/privacidad">Política de privacidad</a> · <a href="/cookies">Política de cookies</a> · <button type="button" class="linkbtn js-cookies">Configurar cookies</button></span>
      <span>Las estimaciones mostradas son orientativas y dependen del estado y de la rareza.</span>
    </div>
  </div>
</footer>`;

const banner = `<div class="consent" id="consent" role="dialog" aria-labelledby="consent-text" hidden>
  <p id="consent-text">Utilizamos cookies de publicidad de Google para medir el resultado de nuestros anuncios, solo si usted las acepta. <a href="/cookies">Más información</a></p>
  <div class="consent-actions"><button type="button" data-consent="denied">Rechazar</button><button type="button" data-consent="granted">Aceptar</button></div>
</div>`;

// Consent Mode v2: todo denegado antes de que se cargue la etiqueta de Google.
const consentDefault = `<script>
window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied'});
gtag('set','ads_data_redaction',true);
try{var c=JSON.parse(localStorage.getItem('consent-v1'));if(c&&c.ads==='granted'&&Date.now()-c.t<31536e6)gtag('consent','update',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted'});}catch(e){}
</script>`;

const googleTag = `<script async src="https://www.googletagmanager.com/gtag/js?id=${config.googleAdsId}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${config.googleAdsId}');</script>`;

export function page({ path, title, description, body, noindex = false, bare = false }) {
  const url = config.siteUrl && `${config.siteUrl}${path === '/' ? '/' : path}`;
  const full = `${title} | ${N}`;
  return `<!doctype html>
<html lang="es-ES">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${consentDefault}
<!-- Google tag (gtag.js) -->
${googleTag}
<title>${full}</title>
<meta name="description" content="${esc(description)}">
<meta name="robots" content="${noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large'}">
<meta name="theme-color" content="#240b10">
${config.tallyId ? `<meta name="tally-form-id" content="${esc(config.tallyId)}">` : ''}
${url && !noindex ? `<link rel="canonical" href="${url}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${config.siteUrl}/img/${images.hero.file}">` : ''}
<meta property="og:type" content="website">
<meta property="og:locale" content="es_ES">
<meta property="og:title" content="${full}">
<meta property="og:description" content="${esc(description)}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/fonts/cormorant-garamond-latin-600-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/styles.css">
<script src="/js/main.js" defer></script>
</head>
<body${bare ? ' class="thanks"' : ''}>
${bare ? body : `${header(path)}
<main id="main">${body}
</main>
${footer()}`}
${banner}
</body>
</html>
`;
}
