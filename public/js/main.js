(() => {
  document.documentElement.classList.add('js');
  const body = document.body;

  // Menú móvil
  const toggle = document.querySelector('.nav-toggle');
  const setMenu = (open) => {
    body.classList.toggle('nav-open', open);
    body.style.overflow = open ? 'hidden' : '';
    toggle?.setAttribute('aria-expanded', String(open));
    toggle?.setAttribute('aria-label', open ? 'Cerrar el menú' : 'Abrir el menú');
  };
  toggle?.addEventListener('click', () => setMenu(!body.classList.contains('nav-open')));
  document.querySelectorAll('.mobile-menu a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', (e) => e.key === 'Escape' && setMenu(false));

  // Aparición al hacer scroll
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add('in'));
  }

  // Consentimiento de cookies (Consent Mode v2)
  const banner = document.getElementById('consent');
  const KEY = 'consent-v1';
  let saved = null;
  try { saved = JSON.parse(localStorage.getItem(KEY)); } catch { /* almacenamiento bloqueado */ }
  if (banner && (!saved || Date.now() - saved.t >= 31536e6)) banner.hidden = false;

  document.querySelectorAll('.js-cookies').forEach((b) => b.addEventListener('click', () => { banner.hidden = false; }));
  document.querySelectorAll('[data-consent]').forEach((b) => b.addEventListener('click', () => {
    const value = b.dataset.consent;
    try { localStorage.setItem(KEY, JSON.stringify({ ads: value, t: Date.now() })); } catch { /* sin persistencia */ }
    window.gtag?.('consent', 'update', {
      ad_storage: value, ad_user_data: value, ad_personalization: value, analytics_storage: value,
    });
    if (value === 'denied') {
      const domains = ['', `; domain=.${location.hostname.replace(/^www\./, '')}`];
      document.cookie.split(';').map((c) => c.split('=')[0].trim()).filter((n) => n.startsWith('_gcl'))
        .forEach((n) => domains.forEach((d) => { document.cookie = `${n}=; max-age=0; path=/${d}`; }));
    }
    banner.hidden = true;
  }));

  // Formulario Tally y redirección a /gracias
  const id = document.querySelector('meta[name="tally-form-id"]')?.content.trim();
  const slot = document.getElementById('tally-slot');
  if (!id || !slot) return;

  addEventListener('message', (e) => {
    if (e.origin !== 'https://tally.so') return;
    let data = e.data;
    if (typeof data === 'string') {
      // Tally envía "Tally.FormSubmitted" dentro de una cadena JSON.
      try { data = JSON.parse(data); } catch { return; }
    }
    if (data?.event === 'Tally.FormSubmitted') location.assign('/gracias');
  });

  slot.classList.add('is-live');
  slot.innerHTML = `<iframe data-tally-src="https://tally.so/embed/${encodeURIComponent(id)}?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1" loading="lazy" width="100%" height="760" frameborder="0" title="Formulario de solicitud de tasación"></iframe>`;
  const script = document.createElement('script');
  script.src = 'https://tally.so/widgets/embed.js';
  script.async = true;
  script.onload = () => window.Tally?.loadEmbeds();
  script.onerror = () => slot.querySelectorAll('iframe[data-tally-src]').forEach((f) => { f.src = f.dataset.tallySrc; });
  document.head.appendChild(script);
})();
