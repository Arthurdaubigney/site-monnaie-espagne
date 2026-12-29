import { pageHero, images, esc, N, PHONE } from '../layout.mjs';
import config from '../../site.config.mjs';

const MAIL = '<a href="mailto:francoisseculapub@gmail.com">francoisseculapub@gmail.com</a>';
const ext = (url, label) => `<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`;
const art = (title, html) => `<article><h2>${title}</h2>${html}</article>`;
const doc = (file, crumb, title, lede, sections, description) => ({
  path: `/${file}`,
  file: `${file}.html`,
  title: crumb,
  description,
  body: `${pageHero(crumb, '', title, lede)}
  <section class="section"><div class="wrap legal">${sections.join('\n')}</div></section>`,
});

const credits = () => {
  const seen = new Map(Object.values(images).flatMap((i) => i.sources).map((s) => [s.title, s]));
  return `<p>Las fotografías del sitio son composiciones ilustrativas realizadas a partir de estas imágenes (recortadas, giradas y colocadas sobre un fondo). Las composiciones que derivan de imágenes con licencia «CC BY-SA» se ofrecen bajo esa misma licencia.</p><ul class="credits">${[...seen.values()].map((i) => `<li>${ext(i.source, esc(i.title))} — ${esc(i.author)}, ${i.licenseUrl ? ext(i.licenseUrl, esc(i.license)) : esc(i.license)}. </li>`).join('')}</ul>`;
};

export const avisoLegal = () => doc('aviso-legal', 'Aviso legal', 'Aviso <em>legal</em>', `Información sobre el titular de este sitio web, ${N}.`, [
  art('Titular del sitio web', `<p>Este sitio es editado por:</p><ul>
    <li><strong>François Secula</strong>, entrepreneur individuel (empresario individual)</li>
    <li>SIREN 529 601 486 — SIRET 529 601 486 00010</li>
    <li>Número de IVA: FR51529601486</li>
    <li>Domicilio: 21 rue du Docteur Tassin, 21200 Beaune (Francia)</li>
    <li>Correo electrónico: ${MAIL}</li>
    <li>Teléfono: ${PHONE}</li></ul>`),
  art('Alojamiento', `<p>El sitio está alojado por <strong>Vercel Inc.</strong>, 340 S Lemon Ave #4133, Walnut, CA 91789, Estados Unidos — ${ext('https://vercel.com', 'vercel.com')}.</p>`),
  art('Objeto del sitio', '<p>El sitio presenta un servicio de tasación y compra a particulares de monedas y billetes antiguos. Las estimaciones publicadas son orientativas: el valor real depende de la variante, la autenticidad, el estado de conservación, la rareza y el mercado. No constituyen una oferta vinculante ni un compromiso de compra.</p>'),
  art('Propiedad intelectual', '<p>La estructura, los textos y los elementos gráficos de este sitio están protegidos. No se permite su reproducción total o parcial sin autorización previa, salvo las imágenes publicadas bajo licencia libre, que se rigen por su propia licencia.</p>'),
  art('Créditos de las imágenes', credits()),
  art('Responsabilidad y enlaces', '<p>El titular procura que la información sea exacta y esté actualizada, sin poder garantizar la ausencia de errores. No responde del contenido de los sitios de terceros enlazados.</p>'),
  art('Legislación aplicable', '<p>Se aplica la normativa que corresponda. Si usted tiene la condición de consumidor, conserva los derechos y los fueros que le reconoce la legislación de su lugar de residencia.</p>'),
], `Aviso legal de ${config.name}.`);

export const privacidad = () => doc('privacidad', 'Política de privacidad', 'Política de <em>privacidad</em>', 'Cómo tratamos sus datos personales, conforme al Reglamento (UE) 2016/679 (RGPD) y a la Ley Orgánica 3/2018 (LOPDGDD).', [
  art('Responsable del tratamiento', `<p><strong>François Secula</strong>, empresario individual, titular de ${N}. Sus datos de identificación figuran en el <a href="/aviso-legal">Aviso legal</a>. Contacto: ${MAIL}.</p>`),
  art('Datos que tratamos', '<ul><li>Datos del formulario: nombre, teléfono, correo electrónico, código postal, descripción de las piezas y fotografías.</li><li>Datos que nos facilite por teléfono o correo.</li><li>Si se formaliza una compra: documento de identidad, datos bancarios y datos de la operación.</li><li>Datos técnicos de navegación (dirección IP, navegador) y, si las acepta, identificadores publicitarios mediante cookies.</li></ul>'),
  art('Finalidades y base jurídica', '<ul><li><strong>Atender su solicitud de tasación y contactar con usted</strong>: aplicación de medidas precontractuales a petición suya (art. 6.1.b RGPD).</li><li><strong>Formalizar y registrar una compra</strong>: ejecución del contrato y cumplimiento de obligaciones legales, contables y fiscales (art. 6.1.b y c).</li><li><strong>Medir el resultado de la publicidad</strong>: su consentimiento (art. 6.1.a), que puede retirar en cualquier momento.</li><li><strong>Seguridad del sitio</strong>: interés legítimo (art. 6.1.f).</li></ul><p>Los campos del formulario son necesarios para estudiar su solicitud. No tomamos decisiones automatizadas ni elaboramos perfiles con sus datos del formulario.</p>'),
  art('Destinatarios', `<p>No vendemos sus datos. Acceden a ellos, por cuenta nuestra o para prestar el servicio:</p><ul>
    <li><strong>Tally</strong> (formulario) — ${ext('https://tally.so/help/privacy-policy', 'política de privacidad')}</li>
    <li><strong>Vercel</strong> (alojamiento) — ${ext('https://vercel.com/legal/privacy-policy', 'política de privacidad')}</li>
    <li><strong>Google</strong> (medición publicitaria) — ${ext('https://policies.google.com/privacy', 'política de privacidad')}</li></ul>
    <p>También las administraciones y autoridades cuando una norma lo exija.</p>`),
  art('Transferencias internacionales', '<p>Algunos proveedores pueden tratar datos fuera del Espacio Económico Europeo, en particular en Estados Unidos. En ese caso se apoyan en el Marco de Privacidad de Datos UE-EE. UU. o en cláusulas contractuales tipo aprobadas por la Comisión Europea.</p>'),
  art('Conservación', '<p>Las solicitudes que no terminan en compra se conservan un máximo de 12 meses desde el último contacto. Los datos de las compras se conservan durante los plazos que exigen las obligaciones legales.</p>'),
  art('Sus derechos', `<p>Puede ejercer los derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad, y retirar su consentimiento, escribiendo a ${MAIL}. Si considera que no se han atendido correctamente, puede presentar una reclamación ante la Agencia Española de Protección de Datos (${ext('https://www.aepd.es', 'aepd.es')}).</p><p>Este servicio está dirigido a personas mayores de 18 años.</p>`),
], `Política de privacidad de ${config.name}: RGPD y LOPDGDD.`);

export const cookies = () => doc('cookies', 'Política de cookies', 'Política de <em>cookies</em>', 'Qué se guarda en su dispositivo y cómo decidirlo.', [
  art('¿Qué son las cookies?', '<p>Son pequeños archivos que un sitio web guarda en su navegador. El almacenamiento local cumple una función parecida.</p>'),
  art('Qué utilizamos', '<ul><li><strong>Técnico (necesario):</strong> <em>consent-v1</em>, en el almacenamiento local, recuerda su elección durante un máximo de 12 meses.</li><li><strong>Publicidad (solo con su consentimiento):</strong> cookies de Google Ads como <em>_gcl_au</em> y <em>_gcl_aw</em>, con una duración aproximada de 90 días, para saber si una solicitud procede de un anuncio. Google también puede utilizar cookies en sus propios dominios, como <em>IDE</em>.</li></ul>'),
  art('Modo de consentimiento de Google', '<p>Usamos el modo de consentimiento (versión 2) de Google. Por defecto, el almacenamiento publicitario y analítico está <strong>denegado</strong>. Mientras no acepte, la etiqueta de Google no guarda cookies publicitarias, aunque puede enviar a Google señales limitadas sin cookies (por ejemplo, que se ha cargado una página).</p>'),
  art('Cómo cambiar su decisión', `<p>Puede aceptar o rechazar en el aviso inicial y cambiarlo cuando quiera: <button type="button" class="linkbtn js-cookies">configurar cookies</button>. También puede borrarlas desde los ajustes de su navegador.</p><p>Más información: ${ext('https://policies.google.com/technologies/cookies', 'cómo utiliza Google las cookies')} y nuestra <a href="/privacidad">Política de privacidad</a>.</p>`),
], `Política de cookies de ${config.name}.`);
