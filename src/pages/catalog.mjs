import { img, btn, head2, pageHero, faq, cta, ORIENT, CTA_URL } from '../layout.mjs';
import { figPrima, figMoneda, figBillete, figGrados } from '../figures.mjs';
import { pieces } from './pieces-data.mjs';

const marquee = (label, items, reverse) => {
  const group = (hidden) => `<ul class="mq-group"${hidden ? ' aria-hidden="true"' : ''}>${items.map((p) => `<li class="mq-item"><span class="mq-pic${p.note ? ' is-note' : ''}">${img(p.img, { alt: hidden ? '' : p.name })}</span><span class="mq-name">${p.name}</span><span class="mq-est">${p.est}</span></li>`).join('')}</ul>`;
  return `<div class="marquee-band">
    <div class="wrap marquee-head"><span>${label}</span><span>${ORIENT} · fotografías ilustrativas</span></div>
    <div class="marquee${reverse ? ' is-reverse' : ''}" role="region" aria-label="${label}"><div class="mq-track">${group(false)}${group(true)}</div></div>
  </div>`;
};

const cats = (list) => `<div class="cats">${list.map(([id, image, tag, title, text, chips], i) => `
  <article class="cat reveal" id="${id}" style="--i:${i % 2}"><div class="cat-core"><div class="cat-img">${img(image)}</div><div class="cat-body"><span class="tag">Categoría ${tag}</span><h3>${title}</h3><p>${text}</p><ul class="cat-list">${chips.map((c) => `<li>${c}</li>`).join('')}</ul></div></div></article>`).join('')}
</div>`;

const mosaic = (list) => `
  <section class="section is-paper2" aria-label="Galería">
    <div class="wrap"><div class="mosaic">
      ${list.map(([image, caption], i) => `<figure class="m${i + 1} reveal">${img(image)}<figcaption>${caption}</figcaption></figure>`).join('\n      ')}
    </div></div>
  </section>`;

const guide = (title, lede, list) => `
  <section class="section" aria-labelledby="fichas">
    <div class="wrap">
      ${head2('Guía del coleccionista', 'fichas', title, lede)}
      <div class="guide">${list.map(([h, p], i) => `<article class="reveal" style="--i:${i % 2}"><h3>${h}</h3><p>${p}</p></article>`).join('')}</div>
    </div>
  </section>`;

const ticks = (list) => `<ul class="checklist tick reveal" style="--i:2;margin-top:28px">${list.map((t) => `<li>${t}</li>`).join('')}</ul>`;

export const monedas = {
  path: '/monedas',
  file: 'monedas.html',
  title: 'Venta de monedas antiguas españolas',
  description: 'Tasación y compra de monedas antiguas españolas: onzas y escudos de oro, reales de a ocho, duros de 5 pesetas y monedas de la República. Madrid y alrededores.',
  body: `
  ${pageHero('Monedas', 'Oro, plata y pesetas', 'Compra de monedas antiguas y <em>tasación de oro</em>', 'De la onza de oro al duro de plata, pasando por el real de a ocho: tasamos y compramos las monedas que forman la memoria monetaria de España.')}
  ${marquee('Monedas destacadas', pieces.coins, false)}
  <section class="section" aria-labelledby="cats">
    <div class="wrap">
      ${head2('Categorías', 'cats', 'Cuatro familias de <em>monedas españolas</em>', 'Cada categoría se estudia con sus propios criterios: conservación, rareza, tirada y cotización del metal.')}
      ${cats([
        ['oro', 'oroCat', 'I', 'Monedas de <em>oro</em>', 'Se valoran por su rareza además de por su contenido en oro.', ['Onzas u 8 escudos', 'Escudos', 'Isabel II', 'Alfonso XII', '100 pesetas 1897']],
        ['reales', 'realCat', 'II', 'Reales de <em>a ocho</em>', 'La gran moneda de plata hispánica, acuñada en España y en América, que circuló por todo el mundo.', ['Columnarios', 'De busto', 'Macuquinas', '2 y 4 reales']],
        ['plata', 'duroBig', 'III', 'Duros y pesetas de <em>plata</em>', 'Las monedas de plata de la peseta, desde 1869 hasta principios del siglo XX.', ['5 pesetas', 'Amadeo I', 'Alfonso XII', 'Alfonso XIII']],
        ['republica', 'rep', 'IV', 'Segunda República y <em>Guerra Civil</em>', 'Emisiones de 1931 a 1939, incluidas las monedas acuñadas en plena guerra.', ['1 peseta 1933', '1 peseta 1937', 'Céntimos', 'Emisiones locales']],
      ])}
    </div>
  </section>
  ${mosaic([['oroCat', 'Monedas de oro'], ['real8', 'Plata histórica'], ['dosEscudos', 'Escudos'], ['duro13', 'Duros de 5 pesetas'], ['reales', 'Reales de a ocho'], ['rep', 'Segunda República']])}
  <section class="section" aria-labelledby="valor">
    <div class="wrap media-split rev">
      <div class="media reveal">${figPrima}</div>
      <div><span class="eyebrow reveal">Qué determina el precio</span><h2 id="valor" class="reveal" style="--i:1">Numismática: <em>más allá del oro</em></h2>
      <div class="prose reveal" style="--i:2"><p>Una moneda de oro antigua suele valer más que su peso en metal. La fecha, la ceca, la variante y la conservación pueden multiplicar su valor de colección.</p><p>Por eso le recomendamos <strong>tasar sus monedas antes de venderlas al peso</strong>.</p></div>
      ${ticks(['Fecha, ceca y ensayador', 'Tirada y rareza de la variante', 'Estado de conservación', 'Autenticidad y procedencia', 'Cotización del oro y de la plata'])}</div>
    </div>
  </section>
  <section class="section is-paper2" aria-labelledby="anatomia">
    <div class="wrap media-split">
      <div><span class="eyebrow reveal">Leer una moneda</span><h2 id="anatomia" class="reveal" style="--i:1">Anatomía de una <em>moneda antigua</em></h2>
      <div class="prose reveal" style="--i:2"><p>Leyenda, busto, gráfila, fecha, ceca y canto: cada detalle informa sobre el origen de una moneda y ayuda a comprobar que es auténtica.</p><p>Al examinarlos uno a uno se identifica la variante exacta y se fija su cotización.</p></div></div>
      <div class="media reveal" style="--i:2">${figMoneda}</div>
    </div>
  </section>
  ${guide('Las monedas que <em>compramos</em>', 'Algunas claves para saber qué tiene entre manos.', [
    ['Onzas y escudos de oro', 'El escudo de oro aparece hacia 1535-1537, con Carlos I. La moneda de 8 escudos, de unos 27 gramos, es la popular <strong>onza</strong> u onza pelucona en tiempos de los primeros Borbones. La fecha, la ceca y el retrato marcan grandes diferencias de precio.'],
    ['Reales de a ocho', 'De unos 27 gramos de plata, se acuñaron durante siglos. Los <strong>columnarios</strong> (cecas americanas, 1732-1772) muestran dos mundos entre las columnas de Hércules; a partir de 1772 se impone el retrato del rey, los llamados <strong>de busto</strong>.'],
    ['Duros de 5 pesetas', 'El duro de plata (25 gramos, ley 900) circuló desde 1869. Los de Alfonso XII y Alfonso XIII son muy frecuentes y suelen cotizar cerca de su plata, salvo fechas escasas o piezas en conservación excepcional. Las estrellas junto a la fecha ayudan a identificar la acuñación.'],
    ['100 pesetas de oro de 1897', 'Emitida a nombre de Alfonso XIII, pesa unos 32 gramos. Atención: existen reacuñaciones oficiales de los años sesenta, con estrellas 19-61 y 19-62, que se valoran de forma distinta a la original de 1897.'],
    ['Monedas de la Segunda República', 'La peseta de plata de 1933 y la peseta de 1937 son las más conocidas. Abundan y su precio es modesto, salvo en conservaciones excelentes o variantes poco comunes.'],
    ['Pesetas antiguas de plata', 'Las monedas de 50 céntimos, 1 y 2 pesetas de plata del siglo XIX y principios del XX interesan sobre todo en fechas escasas o sin apenas desgaste.'],
  ])}
  ${faq('Sus preguntas sobre <em>monedas</em>', [
    ['¿Cómo pido la tasación de mis monedas?', 'Rellene el formulario con fotos nítidas del anverso, el reverso y el canto, y una breve descripción. La tasación es gratuita y sin compromiso.'],
    ['¿Qué monedas españolas son las más buscadas?', 'Las monedas de oro (onzas, escudos y 100 pesetas), los reales de a ocho en buen estado y las fechas escasas de duros y pesetas de plata.'],
    ['¿Por qué no hay que limpiar una moneda?', 'La limpieza elimina la pátina y deja microarañazos irreversibles. Una moneda frotada puede perder gran parte de su valor.'],
    ['¿Cómo saber si una moneda es auténtica?', 'Se comprueban el peso, el diámetro, el canto, el estilo del grabado y el metal. Existen muchas réplicas y reacuñaciones de piezas famosas.'],
    ['¿Compran colecciones completas?', 'Sí: piezas sueltas, álbumes, cajas de monedas y herencias. Si acepta nuestra oferta, el pago se realiza por transferencia bancaria.'],
  ])}
  ${cta()}`,
};

export const billetes = {
  path: '/billetes',
  file: 'billetes.html',
  title: 'Venta de billetes antiguos de España',
  description: 'Tasación y compra de billetes antiguos del Banco de España: siglo XIX, Alfonso XIII, República, Guerra Civil y franquismo. Expertos en desplazamiento por Madrid y alrededores.',
  body: `
  ${pageHero('Billetes', 'Billetes españoles de colección', 'Compra de billetes antiguos del <em>Banco de España</em>', 'Del siglo XIX a las últimas pesetas: tasamos y compramos los billetes que cuentan la historia de España.')}
  ${marquee('Billetes destacados', pieces.notes, true)}
  <section class="section" aria-labelledby="cats">
    <div class="wrap">
      ${head2('Categorías', 'cats', 'Cuatro épocas del <em>billete español</em>', 'En el papel moneda, un pliegue, una serie o una firma pueden cambiar la cotización.')}
      ${cats([
        ['siglo-xix', 'b1874', 'I', 'Billetes del <em>siglo XIX</em>', 'Las primeras emisiones del Banco de España y de los bancos provinciales, escasas y muy apreciadas.', ['Banco de España', 'Bancos provinciales', 'Banco de San Fernando']],
        ['alfonso-xiii', 'bprewar', 'II', 'Reinado de <em>Alfonso XIII</em>', 'Grandes retratos de la historia y la cultura españolas en billetes de 25 a 1.000 pesetas.', ['25 pesetas', '50 pesetas', '100 pesetas', '1.000 pesetas']],
        ['republica', 'bcivil', 'III', 'República y <em>Guerra Civil</em>', 'Emisiones de ambos bandos, certificados de plata y billetes de ayuntamientos y comités.', ['Segunda República', 'Emisiones de guerra', 'Billetes locales']],
        ['franquismo', 'bfranco', 'IV', 'Época <em>franquista</em>', 'Billetes emitidos entre la posguerra y 1975, desde 1 peseta hasta 1.000 pesetas.', ['1 a 25 pesetas', '100 pesetas', '500 pesetas', '1.000 pesetas']],
      ])}
    </div>
  </section>
  ${mosaic([['pillarNotes', 'Alfonso XIII'], ['b1874', 'Siglo XIX'], ['bcivil', 'Billetes locales'], ['b25', '25 pesetas'], ['bfranco', 'Época franquista']])}
  <section class="section" aria-labelledby="conservacion">
    <div class="wrap media-split rev">
      <div class="media reveal">${figGrados}</div>
      <div><span class="eyebrow reveal">Conservación</span><h2 id="conservacion" class="reveal" style="--i:1">Qué hace valioso un <em>billete antiguo</em></h2>
      <div class="prose reveal" style="--i:2"><p>Lo primero es el <strong>estado de conservación</strong>: firmeza del papel, ausencia de pliegues, roturas y manchas. Un billete sin circular puede valer varias veces más que uno gastado.</p><p>No lo lave, no lo planche y no lo repare con cinta adhesiva: guárdelo tal cual, protegido de la luz y la humedad.</p></div>
      ${ticks(['Estado del papel y pliegues', 'Tipo, serie y número', 'Fecha de emisión y tirada', 'Firmas y variantes', 'Autenticidad'])}</div>
    </div>
  </section>
  <section class="section is-paper2" aria-labelledby="anatomia">
    <div class="wrap media-split">
      <div><span class="eyebrow reveal">Leer un billete</span><h2 id="anatomia" class="reveal" style="--i:1">Anatomía de un <em>billete</em></h2>
      <div class="prose reveal" style="--i:2"><p>Marca de agua, hilo de seguridad, serie y número, firmas y retrato: cada elemento permite identificar el tipo exacto y medir su rareza.</p><p>Estos detalles separan un billete corriente de una verdadera rareza.</p></div></div>
      <div class="media reveal" style="--i:2">${figBillete}</div>
    </div>
  </section>
  ${guide('Los billetes que <em>compramos</em>', 'Algunas claves para orientarse.', [
    ['Billetes del Banco de España del siglo XIX', 'El Banco de España lleva este nombre desde 1856 y obtuvo en 1874 la exclusiva de emisión. Sus primeros billetes en pesetas son difíciles de encontrar.'],
    ['Billetes de Alfonso XIII', 'Las series de 1925 a 1928, con personajes como Felipe II, Cervantes o Calderón de la Barca, se conservan en cantidad. El precio depende mucho del estado.'],
    ['Segunda República y Guerra Civil', 'Además de las emisiones oficiales de uno y otro bando, muchos ayuntamientos y comités imprimieron su propio dinero. Algunas localidades son muy escasas.'],
    ['Billetes de la época franquista', 'Las pesetas de posguerra en muy buen estado, las primeras series y las numeraciones especiales interesan a los coleccionistas. Los ejemplares gastados de series comunes valen poco.'],
    ['El billete de 1.000 pesetas', 'Existen varios tipos a lo largo del siglo XX, con cotizaciones muy diferentes. Indíquenos la fecha y el personaje que aparece, o envíe fotos.'],
    ['Lotes y álbumes', 'Fajos guardados, álbumes o lotes heredados sin inventariar: no hace falta ordenarlos antes. Envíe algunas fotos generales.'],
  ])}
  ${faq('Sus preguntas sobre <em>billetes</em>', [
    ['¿Cómo pido la tasación de un billete antiguo?', 'Envíe fotos nítidas de ambas caras mediante el formulario e indique la fecha, el valor y la serie.'],
    ['¿Qué billetes antiguos tienen más valor?', 'En general, los del siglo XIX, las series escasas, las numeraciones especiales y los ejemplares sin circular.'],
    ['¿Influye mucho el estado?', 'Muchísimo. La diferencia entre un billete plancha y uno muy doblado puede ser enorme.'],
    ['¿Compran billetes locales de la Guerra Civil?', 'Sí, los tasamos, igual que las emisiones de ambos bandos.'],
    ['¿Qué hago con una colección heredada?', 'Consérvela como está, haga fotos y envíenos el formulario. Le orientaremos sin compromiso.'],
  ])}
  ${cta()}`,
};
