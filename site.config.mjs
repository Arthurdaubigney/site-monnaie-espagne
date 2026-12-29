// Valores editables del sitio. Cada uno puede sustituirse también con una
// variable de entorno en Vercel (Settings → Environment Variables).
const env = (name, fallback) => process.env[name]?.trim() || fallback;

export default {
  // Nombre comercial (SITE_NAME)
  name: env('SITE_NAME', '[NOM]'),
  // Teléfono visible, con prefijo +34 (SITE_PHONE)
  phone: env('SITE_PHONE', '[NUMÉRO +34]'),
  // Identificador del formulario Tally, p. ej. "abc123" (TALLY_ID)
  tallyId: env('TALLY_ID', ''),
  // Dominio final, p. ej. "https://www.ejemplo.es" (SITE_URL)
  siteUrl: env(
    'SITE_URL',
    process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '',
  ).replace(/\/$/, ''),
  googleAdsId: 'AW-18503417665',
};
