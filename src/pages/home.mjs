import { img, arr, btn, head2, faq, cta, ZONE, ORIENT, CTA_URL } from '../layout.mjs';
import { figPrima, timeline } from '../figures.mjs';
import { pieces } from './pieces-data.mjs';

const hl = pieces.home.map((p, i) => `<li class="mq-item reveal" style="--i:${i % 3}"><a href="${p.href}" class="hl-link"><span class="mq-pic${p.note ? ' is-note' : ''}">${img(p.img, { alt: p.name })}</span><span class="mq-name">${p.name}</span><span class="mq-est">${p.est}</span><span class="mq-orient">${ORIENT}</span></a></li>`).join('');

const icon = {
  shield: '<svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true"><path d="M20 5 8 10v9c0 7.500 5.100 13.600 12 15.500C26.900 32.600 32 26.500 32 19v-9L20 5Z" stroke="currentColor" stroke-width="1.200" stroke-linejoin="round"/><path d="M14 20.500 18.500 25 26 15.500" stroke="currentColor" stroke-width="1.300" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  bank: '<svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true"><path d="M6 15 20 7l14 8H6ZM10 19v11M17 19v11M23 19v11M30 19v11M6 33h28" stroke="currentColor" stroke-width="1.200" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  lens: '<svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true"><circle cx="17" cy="17" r="9.500" stroke="currentColor" stroke-width="1.200"/><path d="m24 24 9 9" stroke="currentColor" stroke-width="1.400" stroke-linecap="round"/><circle cx="17" cy="17" r="4.500" stroke="currentColor" stroke-width="1" stroke-dasharray="1.400 2"/></svg>',
};

export default {
  path: '/',
  file: 'index.html',
  title: 'Compra de monedas y billetes antiguos en Madrid',
  description: 'Tasación gratuita y compra de monedas y billetes antiguos españoles a particulares: onzas de oro, duros de plata, billetes del Banco de España. Expertos en desplazamiento por Madrid y alrededores.',
  body: `
  <section class="hero is-dark">
    <div class="wrap hero-grid">
      <div>
        <span class="eyebrow reveal">${ZONE}</span>
        <h1 class="reveal" style="--i:1">Compramos monedas antiguas y <em>billetes españoles</em></h1>
        <p class="lede reveal" style="--i:2">Tasación gratuita y confidencial de sus monedas de oro, duros de plata y billetes del Banco de España. Si llegamos a un acuerdo, abonamos la compra mediante pago por transferencia bancaria.</p>
        <div class="hero-actions reveal" style="--i:3">
          ${btn(CTA_URL, 'Pedir tasación')}
          ${btn('/tasacion', 'Cómo trabajamos', 'ghost')}
        </div>
        <p class="hero-note reveal" style="--i:4">Discreción y trato personal de principio a fin.</p>
      </div>
      <div class="arch reveal" style="--i:2">
        <div class="arch-inner">${img('hero', { lazy: false })}</div>
        <span class="arch-tag">Tasación gratuita · Confidencial</span>
      </div>
    </div>
  </section>

  <section class="section" aria-label="Nuestros compromisos">
    <div class="wrap">
      <div class="badges">
        <div class="badge reveal">${icon.shield}<div><h3>Tasación gratuita y confidencial</h3><p>Sin coste ni compromiso. Sus datos y el contenido de su colección se tratan con total reserva.</p></div></div>
        <div class="badge reveal" style="--i:1">${icon.bank}<div><h3>Pago por transferencia bancaria</h3><p>Si su colección nos interesa y acepta nuestra oferta, la compra se abona mediante pago por transferencia bancaria.</p></div></div>
        <div class="badge reveal" style="--i:2">${icon.lens}<div><h3>Criterio numismático</h3><p>Identificamos cada moneda y billete y lo valoramos según su rareza, su estado y el mercado de coleccionismo.</p></div></div>
      </div>
    </div>
  </section>

  <section class="section" aria-labelledby="buscamos">
    <div class="wrap">
      ${head2('Monedas y billetes destacados', 'buscamos', 'Piezas <em>que buscamos</em>', 'Onzas, duros de plata, reales de a ocho o billetes del Banco de España: estos son algunos ejemplos de lo que tasamos y compramos. Puede que usted tenga uno guardado.')}
      <ul class="hl-grid">${hl}</ul>
      <p class="hl-note">Fotografías ilustrativas. ${ORIENT}. Las cifras no constituyen una oferta de compra; el precio real depende de la fecha, la variante, la autenticidad y el mercado.</p>
      <p class="reveal hl-actions">${btn('/monedas', 'Ver las monedas', 'ghost')} ${btn('/billetes', 'Ver los billetes', 'ghost')}</p>
    </div>
  </section>

  <section class="section is-paper2" aria-labelledby="ambitos">
    <div class="wrap">
      ${head2('Dos especialidades', 'ambitos', 'Monedas antiguas y <em>billetes de colección</em>', 'De los reales de la monarquía hispánica a los últimos billetes en pesetas: tasamos y compramos las piezas que cuentan la historia monetaria de España.')}
      <div class="pillars">
        <a class="pillar reveal" href="/monedas"><div class="pillar-core">${img('pillarCoins')}<span class="num">I — Monedas</span><h3>Monedas <em>españolas</em></h3><p>Onzas y escudos de oro, reales de a ocho, duros de 5 pesetas, pesetas de plata y monedas de la Segunda República.</p><span class="more">Ver las monedas ${arr}</span></div></a>
        <a class="pillar reveal" style="--i:2" href="/billetes"><div class="pillar-core">${img('pillarNotes')}<span class="num">II — Billetes</span><h3>Billetes del <em>Banco de España</em></h3><p>Billetes del siglo XIX, de Alfonso XIII, de la Segunda República, de la Guerra Civil y de la época franquista.</p><span class="more">Ver los billetes ${arr}</span></div></a>
      </div>
    </div>
  </section>

  <section class="section" aria-labelledby="metal">
    <div class="wrap media-split">
      <div>
        <span class="eyebrow reveal">Más allá del peso</span>
        <h2 id="metal" class="reveal" style="--i:1">Una moneda rara vale <em>más que su metal</em></h2>
        <div class="prose reveal" style="--i:2"><p>El <strong>valor del oro o de la plata</strong> es solo el punto de partida. Cuando una moneda es escasa, está bien conservada o la buscan los coleccionistas, se le suma una <strong>prima numismática</strong>, a veces muy importante.</p><p>Por eso conviene tasar sus monedas antes de venderlas al peso. La tasación es gratuita y confidencial.</p></div>
        <p class="reveal" style="--i:3;margin-top:32px">${btn(CTA_URL, 'Pedir tasación')}</p>
      </div>
      <div class="media reveal" style="--i:2">${figPrima}</div>
    </div>
  </section>

  <section class="section is-dark" aria-labelledby="proceso">
    <div class="wrap">
      ${head2('Cómo funciona', 'proceso', 'Tres pasos <em>sencillos y sin compromiso</em>', 'Un proceso claro, tanto para coleccionistas como para quien acaba de heredar una colección.')}
      <div class="steps">
        <article class="step reveal"><span class="n">1</span><h3>Formulario y fotos</h3><p>Rellene el formulario y adjunte fotos nítidas de sus monedas o billetes, con todo lo que sepa de su procedencia.</p></article>
        <article class="step reveal" style="--i:1"><span class="n">2</span><h3>Estudio de las piezas</h3><p>Identificamos cada pieza y valoramos su conservación, rareza, tirada y, en oro y plata, la cotización del metal.</p></article>
        <article class="step reveal" style="--i:2"><span class="n">3</span><h3>Visita y oferta</h3><p>Si su colección nos interesa, contactamos con usted y concertamos un desplazamiento en Madrid o alrededores. Si acepta la oferta, el pago se hace por transferencia bancaria.</p></article>
      </div>
    </div>
  </section>

  ${timeline()}

  <section class="photo-band">
    ${img('band')}
    <div class="wrap">
      <span class="eyebrow">Memoria y patrimonio</span>
      <h2>Cada moneda <em>cuenta una historia</em></h2>
      <p>Una herencia familiar, la colección de toda una vida o una caja olvidada en un cajón: tratamos cada pieza con el respeto que merece.</p>
      <div class="stats"><div><b>0 €</b><span>por la tasación</span></div><div><b>100 %</b><span>confidencial</span></div><div><b>3</b><span>pasos sencillos</span></div></div>
    </div>
  </section>

  <section class="section" aria-labelledby="compramos">
    <div class="wrap split">
      <div>
        <span class="eyebrow reveal">Categorías de compra</span>
        <h2 id="compramos" class="reveal" style="--i:1">Qué monedas y billetes <em>compramos</em></h2>
        <div class="prose reveal" style="--i:2"><p>Estudiamos desde una <strong>pieza suelta</strong> hasta una colección completa o el fondo de una herencia. Nos centramos en el coleccionismo: monedas de época, metales preciosos y billetes históricos españoles.</p><p>Cada valoración se apoya en criterios objetivos, para proponerle una oferta justa y bien explicada.</p></div>
      </div>
      <ul class="checklist reveal" style="--i:2">
        <li><b>Oro</b><span>Onzas u 8 escudos, fracciones de escudo, monedas de Isabel II y Alfonso XII, 100 pesetas de 1897.</span></li>
        <li><b>Reales de a ocho</b><span>Columnarios, de busto y otras monedas de plata de la monarquía hispánica.</span></li>
        <li><b>Pesetas y duros de plata</b><span>5 pesetas del Gobierno Provisional, Amadeo I, Alfonso XII y Alfonso XIII, y monedas de la Segunda República.</span></li>
        <li><b>Billetes</b><span>Banco de España del siglo XIX y XX, emisiones de la Guerra Civil y billetes locales.</span></li>
      </ul>
    </div>
  </section>

  <section class="section is-dark" aria-labelledby="valor">
    <div class="wrap">
      ${head2('Entender el valor', 'valor', 'Qué hace valiosa a una <em>moneda antigua</em>', 'Ni el peso ni el valor facial bastan para saber cuánto vale una pieza de colección.')}
      <div class="guide on-dark">
        <article class="reveal dark-card"><h3>Monedas de oro</h3><p>Una <a href="/monedas#oro">moneda de oro antigua</a> se valora por su metal y por su interés numismático: fecha, ceca, ensayador, variante y conservación.</p><p>Antes de venderla al peso, pida una tasación: la diferencia puede ser notable.</p></article>
        <article class="reveal dark-card" style="--i:1"><h3>Plata: duros y reales</h3><p>Los <a href="/monedas#plata">duros de 5 pesetas</a> y los <a href="/monedas#reales">reales de a ocho</a> van desde piezas comunes, próximas al valor de la plata, hasta fechas muy buscadas.</p><p>No limpie nunca una moneda: la pátina original forma parte de su valor.</p></article>
        <article class="reveal dark-card"><h3>Billetes antiguos</h3><p>En los <a href="/billetes">billetes</a> pesan la rareza, la serie y, sobre todo, el estado del papel. Un billete sin circular puede valer varias veces más que uno gastado.</p></article>
        <article class="reveal dark-card" style="--i:1"><h3>Colecciones y herencias</h3><p>Compramos piezas sueltas y <strong>colecciones completas</strong>: álbumes, cajas de monedas o lotes heredados. La tasación es gratuita y sin compromiso.</p></article>
      </div>
      <ul class="keywords reveal">
        <li><a href="/monedas">Venta de monedas antiguas</a></li><li><a href="/monedas#oro">Tasación de onzas de oro</a></li><li><a href="/monedas#plata">Duros de plata</a></li><li><a href="/monedas#reales">Real de a ocho</a></li><li><a href="/billetes">Venta de billetes antiguos</a></li><li><a href="/billetes#franquismo">Billetes de pesetas</a></li><li><a href="/tasacion">Tasación numismática</a></li><li><a href="/monedas#republica">Monedas de la República</a></li>
      </ul>
    </div>
  </section>

  ${faq('Vender sus monedas y billetes <em>con confianza</em>', [
    ['¿La tasación es realmente gratuita?', 'Sí. La valoración de sus monedas y billetes es gratuita, confidencial y no le obliga a vender.'],
    ['¿Qué monedas y billetes compran?', 'Monedas españolas de oro (onzas y escudos, 100 pesetas), reales de a ocho, duros y pesetas de plata, monedas de la Segunda República y billetes antiguos del Banco de España y de la Guerra Civil.'],
    ['¿Dónde se ve la colección?', 'Primero estudiamos sus fotos. Si las piezas nos interesan, nos desplazamos a verlas en Madrid o alrededores, en el lugar que acordemos con usted.'],
    ['¿Cómo se realiza el pago?', 'Si acepta nuestra oferta, abonamos la compra mediante pago por transferencia bancaria.'],
    ['¿Puedo vender una colección heredada?', 'Sí. Le acompañamos con discreción: inventario, tasación y, si lo desea, compra de la colección completa o de una parte.'],
    ['¿Debo limpiar las monedas o planchar los billetes antes?', 'No, en ningún caso. La limpieza elimina la pátina y raya la moneda, y planchar un billete daña el papel. Déjelo todo tal como está.'],
    ['Tengo pesetas guardadas, ¿todavía valen algo?', 'El plazo para canjear pesetas en el Banco de España terminó el 30 de junio de 2021. Desde entonces su valor es el de colección: la mayoría de las piezas modernas valen poco, pero algunas fechas, errores y emisiones antiguas sí interesan.'],
  ])}

  ${cta()}`,
};
