import { img, btn, head2, pageHero, faq, cta, phoneLink, ZONE, CTA_URL, brand, arr } from '../layout.mjs';
import config from '../../site.config.mjs';
import { figGrados, timeline } from '../figures.mjs';

export const tasacion = {
  path: '/tasacion',
  file: 'tasacion.html',
  title: 'Tasación y compra de monedas y billetes',
  description: 'Cómo tasamos sus monedas y billetes antiguos españoles: conservación, rareza, tirada y cotización del metal. Tasación gratuita, Madrid y alrededores.',
  body: `
  ${pageHero('Tasación y compra', 'Nuestro método', 'Tasación numismática y <em>compra de colecciones</em>', 'Un método riguroso, claro y confidencial para valorar sus monedas y billetes y, si usted lo desea, comprarlos.')}
  <section class="section" aria-labelledby="intro">
    <div class="wrap media-split">
      <div class="media reveal"><div class="photo-frame">${img('duroBig')}<div class="badge-float"><b>4 criterios</b>para valorar con rigor</div></div></div>
      <div><span class="eyebrow reveal">${ZONE}</span><h2 id="intro" class="reveal" style="--i:1">Una mirada atenta, <em>una valoración justa</em></h2>
      <div class="prose reveal" style="--i:2"><p>Examinamos cada moneda y cada billete con la misma exigencia: identificar la pieza, medir su estado y situarla en el mercado de coleccionismo.</p><p>Ya sea usted coleccionista o haya heredado una colección, le explicamos el porqué de cada cifra.</p></div></div>
    </div>
  </section>
  <section class="section" aria-labelledby="metodo">
    <div class="wrap">
      ${head2('Los cuatro criterios', 'metodo', 'Cómo <em>valoramos</em> sus piezas', 'Cuatro criterios objetivos, contrastados con las referencias del mercado.')}
      <div class="method">
        <article class="crit reveal"><span class="tag">Criterio 01</span><h3>Estado de conservación</h3><p>Desgaste, pátina y brillo en una moneda; frescura del papel, pliegues y manchas en un billete.</p></article>
        <article class="crit reveal" style="--i:1"><span class="tag">Criterio 02</span><h3>Rareza</h3><p>Variante, fecha, ceca, ensayador o serie: algunas emisiones son auténticas rarezas.</p></article>
        <article class="crit reveal"><span class="tag">Criterio 03</span><h3>Tirada</h3><p>Los ejemplares emitidos y los que han sobrevivido influyen directamente en la cotización.</p></article>
        <article class="crit reveal" style="--i:1"><span class="tag">Criterio 04</span><h3>Cotización del metal</h3><p>En oro y plata, el valor del metal marca un suelo. La prima numismática se suma a él.</p></article>
      </div>
    </div>
  </section>
  <section class="section is-dark" aria-labelledby="herencias">
    <div class="wrap split">
      <div><span class="eyebrow reveal">Colecciones y herencias</span><h2 id="herencias" class="reveal" style="--i:1">Vender una colección completa o <em>una herencia</em></h2>
      <div class="prose reveal" style="--i:2"><p>Heredar monedas o billetes antiguos es un momento delicado. Le acompañamos con <strong>discreción y paciencia</strong>: inventario, tasación y, si usted quiere, compra de todo o de una parte.</p><p>La tasación es <strong>gratuita, confidencial y sin compromiso</strong>.</p></div>
      <p class="reveal" style="--i:3;margin-top:36px">${btn(CTA_URL, 'Pedir tasación')}</p></div>
      <ul class="checklist tick reveal" style="--i:2">
        <li>No limpie las monedas: la pátina forma parte de su valor.</li>
        <li>No planche ni repare los billetes.</li>
        <li>Guarde juntos estuches, etiquetas, cuadernos y facturas antiguas.</li>
        <li>No venda al peso sin haber tasado antes sus monedas de oro.</li>
        <li>Fotografíe la colección completa antes de moverla.</li>
        <li>Enseñe el conjunto: una pieza rara puede esconderse en un lote corriente.</li>
      </ul>
    </div>
  </section>
  <section class="section is-paper2" aria-labelledby="grados">
    <div class="wrap">
      ${head2('Estado de conservación', 'grados', 'Los grados de <em>conservación</em>', 'En numismática y notafilia el estado se expresa con siglas. Estas son las más usadas en España.')}
      <div class="media-split" style="margin-bottom:40px;align-items:stretch"><div class="reveal">${figGrados}</div><div class="photo-frame reveal" style="--i:1">${img('reales', { style: 'height:100%;aspect-ratio:auto' })}</div></div>
      <div class="table-wrap reveal">
        <table class="grades">
          <thead><tr><th scope="col">Grado</th><th scope="col">En una moneda</th><th scope="col">En un billete</th></tr></thead>
          <tbody>
            <tr><td>BC</td><td>Bien conservada: desgaste claro, tipo reconocible.</td><td>Muy circulado, con pliegues marcados.</td></tr>
            <tr><td>MBC</td><td>Muy bien conservada: desgaste ligero en los relieves.</td><td>Circulado, varios pliegues, papel aún firme.</td></tr>
            <tr><td>EBC</td><td>Extraordinariamente bien conservada: huellas mínimas.</td><td>Algún pliegue suave, papel fresco.</td></tr>
            <tr><td>SC</td><td>Sin circular: brillo casi íntegro.</td><td>Plancha: sin pliegues ni manchas.</td></tr>
            <tr><td>FDC</td><td>Flor de cuño: sin ningún defecto apreciable.</td><td>No se usa habitualmente en billetes.</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
  <section class="section" aria-labelledby="autenticidad">
    <div class="wrap split">
      <div><span class="eyebrow reveal">Autenticidad y cotización</span><h2 id="autenticidad" class="reveal" style="--i:1">Autentificar, <em>valorar</em>, comprar</h2>
      <div class="prose reveal" style="--i:2"><p>Una tasación seria empieza por la autenticidad: peso, diámetro, canto, grabado y metal en una moneda; papel, marca de agua, impresión y numeración en un billete.</p><p>Después se cruzan conservación, rareza, tirada y, en oro y plata, la cotización del metal.</p></div></div>
      <ul class="checklist tick reveal" style="--i:2"><li>Comprobación de peso, diámetro y canto</li><li>Identificación de variante, ceca y fecha</li><li>Determinación del grado de conservación</li><li>Comparación con el mercado de coleccionismo</li><li>Oferta explicada, sin presión</li></ul>
    </div>
  </section>
  <section class="section" aria-labelledby="compromisos">
    <div class="wrap">
      ${head2('Nuestros compromisos', 'compromisos', 'Gratuidad, discreción y <em>claridad</em>', 'Para vender sus monedas y billetes con tranquilidad.')}
      <ul class="checklist">
        <li class="reveal"><b>Tasación gratuita</b><span>Sin coste por la valoración ni obligación de vender.</span></li>
        <li class="reveal"><b>Confidencialidad</b><span>No divulgamos su identidad ni el contenido de su colección.</span></li>
        <li class="reveal"><b>Trato personal</b><span>Le atendemos con calma y sin presiones.</span></li>
        <li class="reveal"><b>Pago claro</b><span>Si hay acuerdo, pago por transferencia bancaria.</span></li>
      </ul>
    </div>
  </section>
  ${timeline('Siglos de moneda y papel')}
  ${faq('Sus preguntas, <em>nuestras respuestas</em>', [
    ['¿Qué diferencia hay entre valor del metal y valor numismático?', 'El valor del metal depende de la cotización del oro o de la plata. El numismático añade la rareza, la historia y la conservación de la pieza.'],
    ['¿Cómo vendo una colección heredada?', 'No limpie nada, haga fotos y rellene el formulario. Estudiaremos su solicitud con discreción.'],
    ['¿Qué pasa después de enviar el formulario?', 'Estudiamos las fotos y la descripción. Si las piezas nos interesan, contactamos con usted para concertar un desplazamiento.'],
    ['¿Cómo se realiza el pago?', 'Mediante pago por transferencia bancaria, una vez que usted acepte la oferta.'],
    ['¿Necesito acreditar mi identidad para vender?', 'Sí. Para formalizar una compra le pediremos un documento de identidad en vigor y una cuenta bancaria a su nombre.'],
  ])}
  ${cta()}`,
};

export const contacto = {
  path: '/contacto',
  file: 'contacto.html',
  title: 'Contacto y solicitud de tasación',
  description: 'Solicite la tasación gratuita de sus monedas y billetes antiguos españoles. Formulario con fotos. Expertos en desplazamiento por Madrid y alrededores.',
  body: `
  ${pageHero('Contacto', 'Tasación gratuita y confidencial', 'Pida la tasación de sus <em>monedas y billetes</em>', `${ZONE}. Cuéntenos qué tiene: estudiamos cada solicitud sin coste ni compromiso.`)}
  <section class="section" id="tasacion" aria-labelledby="form-title">
    <div class="wrap contact-grid">
      <div class="tally-shell reveal">
        <div class="tally-core">
          <h2 id="form-title">Su solicitud de tasación</h2>
          <p>Nombre, teléfono, email, código postal, descripción y fotos.</p>
          <div class="tally-slot" id="tally-slot">
            <div class="form-pending">
              <strong>Formulario en preparación</strong>
              <p>Mientras tanto, puede llamarnos: ${phoneLink()}</p>
            </div>
          </div>
          <p class="form-legal">Antes de enviar sus datos, consulte nuestra <a href="/privacidad">Política de privacidad</a>.</p>
        </div>
      </div>
      <aside>
        <div class="photo-frame reveal" style="margin-bottom:18px">${img('duro12', { style: 'aspect-ratio:16/10' })}</div>
        <div class="side-card side-card--light reveal" style="--i:1">
          <h3>Cómo hacer buenas fotos</h3>
          <ol class="photo-tips">
            <li><span><b>Luz natural</b>, sin flash, sobre un fondo liso.</span></li>
            <li><span><b>Anverso, reverso y canto</b> de cada moneda; las dos caras de los billetes.</span></li>
            <li><span><b>Nitidez</b>: de cerca, sin zoom digital.</span></li>
            <li><span><b>Sin limpiar</b>: no frote ni planche nada.</span></li>
            <li><span><b>Detalles</b>: fecha, leyendas, series y firmas.</span></li>
          </ol>
        </div>
        <div class="side-card reveal" style="--i:2">
          <h3>Con total confianza</h3>
          <p>Tasación gratuita · Confidencial · Sin compromiso · Pago por transferencia bancaria si hay acuerdo.</p>
          <p>Teléfono: ${phoneLink()}</p>
        </div>
      </aside>
    </div>
  </section>`,
};

export const gracias = {
  path: '/gracias',
  file: 'gracias.html',
  title: 'Gracias por su solicitud',
  description: 'Hemos recibido su solicitud de tasación.',
  noindex: true,
  bare: true,
  body: `<main id="main" class="thanks-wrap">
    <div class="thanks-card">
      ${brand}
      <span class="check" aria-hidden="true"><svg width="34" height="34" viewBox="0 0 24 24" fill="none"><path d="m5 12.500 4.500 4.500L19 7.500" stroke="currentColor" stroke-width="1.600" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
      <h1>Gracias, <em>hemos recibido su solicitud</em></h1>
      <p class="lede">No hace falta que la envíe de nuevo. La estudiaremos con atención y total confidencialidad.</p>
      <a class="btn btn--gold" href="/">Volver al inicio ${arr}</a>
    </div>
  </main>`,
};

export const notFound = {
  path: '/404',
  file: '404.html',
  title: 'Página no encontrada',
  description: 'La página que busca no existe.',
  noindex: true,
  body: `
  ${pageHero('Error 404', '', 'Página <em>no encontrada</em>', 'La dirección que ha escrito no existe o ha cambiado.')}
  <section class="section"><div class="wrap">${btn('/', 'Volver al inicio')}</div></section>`,
};
