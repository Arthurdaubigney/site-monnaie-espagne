const legend = '<ul class="legend"><li><i class="sw metal"></i>Valor del metal precioso</li><li><i class="sw prime"></i>Prima numismática</li></ul>';

export const figPrima = `<figure class="fig reveal">
  <svg viewBox="0 0 560 340" role="img" aria-labelledby="gv-t gv-d" class="chart">
    <title id="gv-t">Valor del metal y prima numismática</title>
    <desc id="gv-d">Esquema ilustrativo: tres monedas de oro con el mismo valor en metal, pero con una prima numismática creciente según su rareza.</desc>
    <defs><pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="7" fill="#d8b878"/><line x1="0" y1="0" x2="0" y2="7" stroke="#b48a43" stroke-width="3"/></pattern></defs>
    <g class="gridlines"><line x1="40" x2="540" y1="60" y2="60"/><line x1="40" x2="540" y1="120" y2="120"/><line x1="40" x2="540" y1="180" y2="180"/><line x1="40" x2="540" y1="240" y2="240"/></g>
    <line class="axis" x1="40" x2="540" y1="280" y2="280"/>
    <g class="bars">
      <g class="bar" style="--d:0"><rect class="metal" x="80" y="214" width="96" height="66" rx="4"/><rect class="prime" x="80" y="190" width="96" height="24" rx="4"/></g>
      <g class="bar" style="--d:1"><rect class="metal" x="232" y="214" width="96" height="66" rx="4"/><rect class="prime" x="232" y="120" width="96" height="94" rx="4"/></g>
      <g class="bar" style="--d:2"><rect class="metal" x="384" y="214" width="96" height="66" rx="4"/><rect class="prime" x="384" y="40" width="96" height="174" rx="4"/></g>
    </g>
    <g class="lbl" text-anchor="middle"><text x="128" y="306">Moneda común</text><text x="280" y="306">Moneda buscada</text><text x="432" y="306">Rareza</text></g>
    <g class="lbl-sm" text-anchor="middle"><text x="128" y="324">fecha frecuente</text><text x="280" y="324">buena conservación</text><text x="432" y="324">variante escasa</text></g>
  </svg>
  ${legend}
  <figcaption>Esquema ilustrativo: con el mismo peso en oro, la prima de colección cambia mucho según la rareza y el estado de conservación.</figcaption>
</figure>`;

const bar = (d, x, y, h) => `<g class="bar" style="--d:${d}"><rect class="grad g${d + 1}" x="${x}" y="${y}" width="78" height="${h}" rx="4"/></g>`;
export const figGrados = `<figure class="fig reveal">
  <svg viewBox="0 0 560 320" role="img" aria-labelledby="gg-t gg-d" class="chart">
    <title id="gg-t">Influencia del estado de conservación en la cotización</title>
    <desc id="gg-d">Esquema orientativo: la cotización de una moneda o un billete sube a medida que mejora su conservación, de BC a FDC.</desc>
    <g class="gridlines"><line x1="30" x2="540" y1="60" y2="60"/><line x1="30" x2="540" y1="120" y2="120"/><line x1="30" x2="540" y1="180" y2="180"/><line x1="30" x2="540" y1="240" y2="240"/></g>
    <line class="axis" x1="30" x2="540" y1="270" y2="270"/>
    <g class="bars">${bar(0, 50, 230, 40)}${bar(1, 148, 200, 70)}${bar(2, 246, 155, 115)}${bar(3, 344, 95, 175)}${bar(4, 442, 28, 242)}</g>
    <g class="lbl" text-anchor="middle"><text x="89" y="296">BC</text><text x="187" y="296">MBC</text><text x="285" y="296">EBC</text><text x="383" y="296">SC</text><text x="481" y="296">FDC</text></g>
    <path class="trend" d="M70 218 C 170 190, 260 150, 340 100 S 470 30, 500 18" fill="none"/>
  </svg>
  <figcaption>Esquema orientativo: cuanto mejor es la conservación, más sube la cotización. De BC (muy desgastada) a FDC (flor de cuño).</figcaption>
</figure>`;

export const figMoneda = `<figure class="fig reveal">
  <svg viewBox="0 0 560 360" role="img" aria-labelledby="gc-t gc-d" class="diagram">
    <title id="gc-t">Anatomía de una moneda antigua</title>
    <desc id="gc-d">Esquema de una moneda con sus elementos: leyenda, busto, gráfila, fecha, marca de ceca y canto.</desc>
    <defs><radialGradient id="cg" cx="40%" cy="35%" r="75%"><stop offset="0" stop-color="#f1dca4"/><stop offset=".6" stop-color="#d8b878"/><stop offset="1" stop-color="#a47c36"/></radialGradient></defs>
    <circle cx="170" cy="180" r="132" fill="url(#cg)"/>
    <circle class="ring" cx="170" cy="180" r="124"/>
    <circle class="ring dash" cx="170" cy="180" r="100"/>
    <path class="bust" d="M148 238c0-18 8-26 16-34-6-6-8-14-6-24 3-14 14-24 26-24 10 0 18 6 20 16 3 8-1 14-5 18l12 20c-8 4-14 8-16 16l-14 12z"/>
    <text class="coin-txt" x="170" y="86" text-anchor="middle">· C A R O L · I I I ·</text>
    <text class="coin-txt" x="170" y="290" text-anchor="middle">1 7 7 7 · M</text>
    <g class="leaders"><path d="M170 86 L 330 46"/><path d="M190 168 L 330 100"/><path d="M296 134 L 330 148"/><path d="M170 290 L 330 196"/><path d="M146 296 L 330 262"/></g>
    <g class="callouts">
      <g transform="translate(336,46)"><text class="c-t" y="4">Leyenda</text><text class="c-s" y="22">inscripción circular</text></g>
      <g transform="translate(336,100)"><text class="c-t" y="4">Busto</text><text class="c-s" y="22">retrato del monarca</text></g>
      <g transform="translate(336,152)"><text class="c-t" y="4">Gráfila</text><text class="c-s" y="22">orla junto al borde</text></g>
      <g transform="translate(336,200)"><text class="c-t" y="4">Fecha</text><text class="c-s" y="22">año de acuñación</text></g>
      <g transform="translate(336,266)"><text class="c-t" y="4">Ceca</text><text class="c-s" y="22">taller donde se acuñó</text></g>
    </g>
    <g transform="translate(336,318)"><rect class="edge" x="0" y="0" width="120" height="14" rx="3"/><g class="reeds"><path d="M10 0v14M20 0v14M30 0v14M40 0v14M50 0v14M60 0v14M70 0v14M80 0v14M90 0v14M100 0v14M110 0v14"/></g><text class="c-s" x="130" y="12">canto</text></g>
  </svg>
  <figcaption>Anatomía de una moneda: cada elemento cuenta para autentificarla y valorarla.</figcaption>
</figure>`;

export const figBillete = `<figure class="fig reveal">
  <svg viewBox="0 0 620 330" role="img" aria-labelledby="gn-t gn-d" class="diagram">
    <title id="gn-t">Anatomía de un billete antiguo</title>
    <desc id="gn-d">Esquema de un billete con marca de agua, hilo de seguridad, número de serie, firmas, retrato y valor facial.</desc>
    <g transform="translate(20,24)">
      <rect class="note" x="0" y="0" width="360" height="190" rx="8"/>
      <rect class="note-in" x="10" y="10" width="340" height="170" rx="4"/>
      <ellipse class="wm" cx="108" cy="96" rx="52" ry="62"/>
      <path class="bust" d="M92 150c0-14 6-20 12-26-4-5-6-11-4-18 2-10 10-17 19-17 8 0 14 4 15 12 2 6-1 11-4 14l9 14c-6 3-10 6-12 12l-10 9z" style="opacity:.8"/>
      <line class="thread" x1="246" y1="10" x2="246" y2="180"/>
      <text class="denom" x="26" y="42">100</text><text class="denom" x="334" y="172" text-anchor="end">100</text>
      <text class="serial" x="334" y="42" text-anchor="end">A 0000000</text>
      <path class="sig" d="M262 150c8-14 14 8 22-6s12 6 20-4 10 4 18-2"/><path class="sig" d="M262 164c10-8 16 6 26-3s14 4 22-2"/>
      <text class="bank" x="180" y="26" text-anchor="middle">EL BANCO DE ESPAÑA</text>
    </g>
    <g class="leaders"><path d="M352 62 L 410 56"/><path d="M266 92 L 410 104"/><path d="M318 176 L 410 152"/><path d="M352 194 L 410 200"/><path d="M128 182 L 128 244 L 150 244"/></g>
    <g class="dots"><circle cx="352" cy="62" r="3"/><circle cx="266" cy="92" r="3"/><circle cx="318" cy="176" r="3"/><circle cx="352" cy="194" r="3"/><circle cx="128" cy="182" r="3"/></g>
    <g class="callouts">
      <g transform="translate(418,56)"><text class="c-t" y="4">Número de serie</text><text class="c-s" y="22">letra de serie y número</text></g>
      <g transform="translate(418,104)"><text class="c-t" y="4">Hilo de seguridad</text><text class="c-s" y="22">banda integrada en el papel</text></g>
      <g transform="translate(418,152)"><text class="c-t" y="4">Firmas</text><text class="c-s" y="22">gobernador, cajero…</text></g>
      <g transform="translate(418,200)"><text class="c-t" y="4">Valor facial</text><text class="c-s" y="22">cantidad impresa</text></g>
      <g transform="translate(158,244)"><text class="c-t" y="4">Marca de agua</text><text class="c-s" y="22">visible al trasluz</text></g>
    </g>
  </svg>
  <figcaption>Anatomía de un billete antiguo: serie, número, firmas y variantes influyen en la cotización.</figcaption>
</figure>`;

export const timeline = (heading = 'Hitos de la historia monetaria') => `
  <section class="section is-paper2" aria-labelledby="hitos">
    <div class="wrap">
      <div class="sec-head">
        <div><span class="eyebrow reveal">${heading}</span><h2 id="hitos" class="reveal" style="--i:1">Cuando la historia <em>se colecciona</em></h2></div>
        <p class="lede reveal" style="--i:2">Del real de a ocho al euro: cada emisión es testigo de su época.</p>
      </div>
      <ol class="timeline">
        <li class="reveal"><span class="yr">1497</span><h3>El real de a ocho</h3><p>La Pragmática de Medina del Campo ordena el sistema del real. En el siglo XVI llega su gran múltiplo de plata, el real de a ocho.</p></li>
        <li class="reveal" style="--i:1"><span class="yr">1535</span><h3>El escudo de oro</h3><p>Hacia 1535-1537, con Carlos I, el escudo toma el relevo del ducado como moneda de oro.</p></li>
        <li class="reveal" style="--i:2"><span class="yr">1868</span><h3>La peseta</h3><p>Un decreto del 19 de octubre establece la peseta como unidad monetaria.</p></li>
        <li class="reveal" style="--i:3"><span class="yr">1874</span><h3>Banco de España</h3><p>El Banco de España, así llamado desde 1856, obtiene la exclusiva de emisión de billetes.</p></li>
        <li class="reveal" style="--i:4"><span class="yr">1931</span><h3>Segunda República</h3><p>El 14 de abril se proclama la República, que dejará sus propias monedas y billetes.</p></li>
        <li class="reveal" style="--i:5"><span class="yr">2002</span><h3>El euro</h3><p>El 1 de enero llegan las monedas y los billetes en euros. La peseta pasa a la historia.</p></li>
      </ol>
    </div>
  </section>`;
