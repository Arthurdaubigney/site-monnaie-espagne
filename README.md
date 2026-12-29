# Sitio de tasación y compra de monedas y billetes españoles

Sitio estático sin dependencias. `node build.mjs` genera `dist/`; Vercel lo hace solo (`vercel.json`).

## Antes de publicar
Definir en `site.config.mjs` (o como variables de entorno en Vercel):

| Variable | Contenido |
|---|---|
| `SITE_NAME` | Nombre comercial (ahora `[NOM]`) |
| `SITE_PHONE` | Teléfono +34 (ahora `[NUMÉRO +34]`) |
| `TALLY_ID` | ID del formulario Tally |
| `SITE_URL` | Dominio final (canonical y sitemap) |

En Tally: campos nombre, teléfono, email, código postal, descripción y fotos. El sitio redirige a `/gracias` al enviar.

## Contenido
- Textos: `src/pages/`. Precios orientativos: `src/pages/pieces-data.mjs`.
- Imágenes: composiciones a partir de fotografías de Wikimedia Commons; fuentes y licencias en `src/images.json`, publicadas en `/aviso-legal`.
