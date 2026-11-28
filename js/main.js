// Idioma (ES por defecto) y modo claro/oscuro (claro por defecto).
// El español vive en el HTML; acá solo están las traducciones al inglés.

const EN = {
  'meta.description': 'Portfolio of Giuliano Giovanola, UX/UI and Product Designer.',
  'skip': 'Skip to content',
  'nav.cv': 'Resume',
  'nav.main': 'Main',
  'case.toc': 'In this case',
  'lang.group': 'Language',
  'theme.dark': 'Dark mode',

  'hero.title1': 'From steel plants',
  'hero.title2': 'to chatbots for drivers.',
  'hero.lead': 'I turn complex processes into clear digital products, from research until they reach production.',
  'hero.avail': 'Open to Mid-level and Senior roles',
  'hero.location': 'Buenos Aires · Remote',
  'hero.regions': 'Latam, Europe and the US',
  'hero.cta.work': 'See projects',
  'hero.shot': 'See the Verde Energy Group case',

  'profile.kicker': '01 / Profile',
  'profile.title': 'I design products that make it to production.',
  'profile.p1': 'For more than 4 years I have designed institutional products, B2B platforms and regional and international projects for clients in energy, steel, automotive, luxury, technology and marketing.',
  'profile.p2': 'I specialize in simplifying complex workflows and turning them into clear interfaces. Every design decision I make is grounded in research and business goals.',
  'profile.p3': 'I enjoy working with multidisciplinary teams and staying close to development, so what I design reaches production as intended.',

  'exp.kicker': 'Core expertise',
  'exp.g1': 'Strategy & discovery',
  'exp.g2': 'Research & content',
  'exp.g3': 'Design & systems',
  'exp.b2b': 'B2B Platforms',
  'exp.a11y': 'Accessibility (WCAG)',

  'glance.kicker': 'Experience at a glance',
  'glance.years': 'years designing digital products',
  'glance.industries': 'industries, including energy, manufacturing and automotive',
  'glance.projects': 'projects delivered',
  'glance.continents': 'regions: LatAm, Europe and the US',
  'how.kicker': 'How I work',
  'how.1.t': 'Understand before designing',
  'how.1.p': 'I research in the real context of use, like on the plant floor, to design around how work actually gets done.',
  'how.2.t': 'A flow for every user',
  'how.2.p': 'Each role has different tasks. I design views and paths for each one, errors included.',
  'how.3.t': 'Validate before building',
  'how.3.p': 'I test prototypes with users and iterate before the design reaches development.',
  'how.4.t': 'Follow through to production',
  'how.4.p': 'I prepare specs, review what gets built and work closely with development so the design ships as intended.',
  'info.remote': 'Remote work',
  'info.langs': 'Spanish (native), English (intermediate)',
  'clients.kicker': 'Companies I’ve designed for',
  'work.kicker': '02 / Work',
  'work.title': 'Some of the projects I have worked on.',

  'studies.role': 'Role',
  'studies.focus': 'Focus',
  'studies.work': 'Work',
  'studies.cta': 'View case',
  'studies.type.platform': 'B2B platforms',
  'studies.type.conv': 'Conversational design',
  'studies.ternium.alt': 'Diagram: operators, supervisors, administrative staff and logistics connected to platforms sharing one design system, on web and mobile, with 3D visualization',
  'studies.ternium.note': 'Under a confidentiality agreement: the case shows the process without product screens.',
  'studies.ternium.title': 'From spreadsheets to role-based platforms.',
  'studies.ypf.title': 'From phone calls to a guided chat.',
  'studies.verde.title': 'Solar energy, told clearly.',
  'studies.facets.title': 'More than diamonds: trust.',
  'case.learn.k': '06 / What I learned',
  'studies.ternium.desc': 'Fleet management and logistics platforms and plant dashboards for operators, supervisors, administrative staff and logistics teams, with responsive versions and mobile apps.',
  'studies.ternium.role': 'UX/UI Designer, product-focused',
  'studies.ternium.focus': 'Replacing spreadsheets and informal communication with digital flows designed for real conditions on the plant floor.',
  'studies.ternium.work': 'Product Discovery, on-site research, personas, journeys, prototypes, usability testing, design system and developer handoff.',
  'studies.ypf.alt': 'Three screens of the YPF Ruta conversation on WhatsApp: driver identification, entering the trip origin and the risk assessment summary',
  'studies.ypf.role': 'UX Designer, conversational design',
  'studies.ypf.desc': 'A WhatsApp assistant for drivers to log their trips and check their vehicle, documents and risk before heading out on the road.',
  'studies.ypf.focus': 'Replacing trip logging by phone call with a guided conversation that confirms each piece of data and offers clear paths to fix errors.',
  'studies.ypf.work': 'Discovery, overall flow, conversational flows, UX writing, error handling, testing with drivers and refinements.',
  'studies.type.corp': 'Corporate website',
  'studies.verde.focus': 'Modernizing an outdated site and organizing the information so every visitor quickly finds what they need.',
  'studies.verde.alt': 'Verde Energy Group website home page on a monitor',
  'studies.verde.desc': 'A full redesign of the website for an Irish solar energy and energy efficiency company serving commercial and industrial businesses.',
  'studies.verde.work': 'Benchmark, site architecture, wireframes, visual system, components, multi-step form, prototype, animations and client reviews.',
  'studies.facets.alt': 'Excellent Facets website home page on a monitor and a phone',
  'studies.facets.desc': 'Website redesign for a diamond supplier serving luxury jewelry and watch maisons, in English and French.',
  'studies.facets.focus': 'Conveying luxury, trust and modernity without losing the brand’s history, and giving its ethical commitment the same weight as the diamonds.',
  'studies.facets.work': 'Benchmark, site architecture, wireframes, visual system, English and French versions, desktop and mobile, prototype, animations and client reviews.',

  'case.nav': 'Cases',
  'case.ask': 'What was asked',
  'case.real': 'The real problem',
  'case.dc.sub': 'Key decisions',
  'case.dc.k': 'Decision',
  'case.dc.gave': 'At the cost of',
  'case.dc.got': 'Result',

  'contact.t1': 'Let’s make the complex',
  'contact.t2': 'simple.',
  'contact.avail': 'Open to Mid-level and Senior roles · Remote',
  'contact.cta': 'Let’s talk',
  'contact.cta.aria': 'Let’s talk: copy email',
  'footer.nav': 'Footer',
  'footer.profile': 'Profile',
  'footer.work': 'Work',
  'contact.top': 'Back to top',
  'contact.copy.aria': 'Copy email',
  'talk': 'Let’s talk',
  'talk.copied': 'Email copied',
  'footer.location': 'Buenos Aires → Remote worldwide',
};

// Cada caso de estudio suma sus propias traducciones (por ejemplo, js/i18n-ternium.js)
Object.assign(EN, window.I18N_EXTRA || {});

const root = document.documentElement;
const metaDesc = document.querySelector('meta[name="description"]');

function store(key, value) {
  try { localStorage.setItem(key, value); } catch (e) { }
}
function read(key) {
  try { return localStorage.getItem(key); } catch (e) { return null; }
}

// Guarda el texto original en español de cada elemento traducible.
const textEls = [...document.querySelectorAll('[data-i18n]')];
const ariaEls = [...document.querySelectorAll('[data-i18n-aria]')];
const altEls = [...document.querySelectorAll('[data-i18n-alt]')];
textEls.forEach(el => { el.dataset.es = el.textContent; });
ariaEls.forEach(el => { el.dataset.esAria = el.getAttribute('aria-label'); });
altEls.forEach(el => { el.dataset.esAlt = el.alt; });
// Imágenes con versiones por idioma y por tema. El src es la versión en español y modo claro;
// las demás van en data-src-en, data-src-dark y data-src-en-dark (si falta alguna, se usa la más cercana).
const srcEls = [...document.querySelectorAll('img[data-src-en], img[data-src-dark]')];
srcEls.forEach(el => { el.dataset.srcEs = el.getAttribute('src'); });
function updateImages() {
  const en = root.lang === 'en';
  const dark = root.getAttribute('data-theme') === 'dark';
  srcEls.forEach(el => {
    const d = el.dataset;
    let src = d.srcEs;
    if (en && dark) src = d.srcEnDark || d.srcEn || d.srcDark || src;
    else if (en) src = d.srcEn || src;
    else if (dark) src = d.srcDark || src;
    if (el.getAttribute('src') !== src) el.setAttribute('src', src);
  });
}
const metaEs = metaDesc ? metaDesc.content : '';
const titleEs = document.title;

function setLang(lang) {
  const en = lang === 'en';
  root.lang = en ? 'en' : 'es';
  textEls.forEach(el => {
    const t = EN[el.dataset.i18n];
    el.textContent = en && t ? t : el.dataset.es;
  });
  ariaEls.forEach(el => {
    const t = EN[el.dataset.i18nAria];
    el.setAttribute('aria-label', en && t ? t : el.dataset.esAria);
  });
  altEls.forEach(el => {
    const t = EN[el.dataset.i18nAlt];
    el.alt = en && t ? t : el.dataset.esAlt;
  });
  updateImages();
  if (metaDesc) metaDesc.content = en ? EN['meta.description'] : metaEs;
  // Título de la pestaña: solo cambia si la página tiene su traducción (meta.title)
  document.title = en && EN['meta.title'] ? EN['meta.title'] : titleEs;
  markLang(root.lang);
  store('lang', root.lang);
}

// Marca el botón activo y mueve el indicador deslizante del selector ES/EN
const langGroup = document.querySelector('.lang');
function markLang(lang) {
  if (langGroup) langGroup.dataset.active = lang;
  document.querySelectorAll('[data-set-lang]').forEach(btn => {
    btn.setAttribute('aria-pressed', String(btn.dataset.setLang === lang));
  });
}

function setTheme(theme) {
  const dark = theme === 'dark';
  if (dark) root.setAttribute('data-theme', 'dark');
  else root.removeAttribute('data-theme');
  document.querySelector('.theme-btn').setAttribute('aria-pressed', String(dark));
  // El ícono de la pestaña sigue el modo del sitio
  const fav = document.querySelector('link[rel="icon"][type="image/svg+xml"]');
  if (fav) fav.href = dark ? fav.dataset.dark : fav.dataset.light;
  updateImages();
  store('theme', dark ? 'dark' : 'light');
}

// Transiciones suaves (se desactivan si la persona pidió reducir el movimiento)
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const LANG_FADE_MS = 220;
const THEME_FADE_MS = 450;
let langTimer, themeTimer;

function switchLang(lang) {
  if (lang === root.lang) return;
  if (reduceMotion.matches) { setLang(lang); return; }
  clearTimeout(langTimer);
  markLang(lang); // el indicador se desliza ya, mientras el texto hace el fundido
  root.classList.add('lang-out');
  langTimer = setTimeout(() => {
    setLang(lang);
    requestAnimationFrame(() => root.classList.remove('lang-out'));
  }, LANG_FADE_MS);
}

function switchTheme() {
  const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  if (reduceMotion.matches) { setTheme(next); return; }
  clearTimeout(themeTimer);
  root.classList.add('theme-anim');
  setTheme(next);
  themeTimer = setTimeout(() => root.classList.remove('theme-anim'), THEME_FADE_MS + 50);
}

document.querySelectorAll('[data-set-lang]').forEach(btn => {
  btn.addEventListener('click', () => switchLang(btn.dataset.setLang));
});
document.querySelector('.theme-btn').addEventListener('click', switchTheme);

// Barra superior: sombra cuando la página se desplaza.
// Botón "volver arriba" y píldora "Hablemos": aparecen cuando la mitad de la primera
// sección después del hero (Perfil en el inicio, Introducción en los casos) entra por
// el borde de abajo de la pantalla. El botón cambia de colores sobre el cierre oscuro.
const header = document.querySelector('.site-header');
const toTop = document.querySelector('.to-top');
const endBand = document.querySelector('.end-band');
const firstSection = document.querySelector('#sobre-mi, .case-sec');
const talk = document.querySelector('.talk');
const onScroll = () => {
  header.classList.toggle('scrolled', window.scrollY > 8);
  if (!toTop) return;
  let show = window.scrollY > window.innerHeight;
  if (firstSection) {
    const r = firstSection.getBoundingClientRect();
    show = r.top + r.height / 2 <= window.innerHeight;
  }
  toTop.classList.toggle('show', show);
  if (talk) {
    // Cuando el contacto ya se ve en pantalla, la píldora sobra
    const contactInView = endBand && endBand.getBoundingClientRect().top < window.innerHeight * 0.85;
    talk.classList.toggle('show', show && !contactInView);
  }
  if (endBand) {
    const btnCenter = toTop.getBoundingClientRect().top + toTop.offsetHeight / 2;
    toTop.classList.toggle('on-dark', endBand.getBoundingClientRect().top < btnCenter);
  }
};
window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', onScroll);

// La barra superior es sticky, así que un link a "#top" casi no mueve la página.
// Se sube al principio de todo y se lleva el foco al primer link de la barra.
if (toTop) {
  toTop.addEventListener('click', e => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
    const first = header.querySelector('a');
    if (first) first.focus({ preventScroll: true });
  });
}
onScroll();

// Hero: los dos trabajos de atrás se abren hacia los costados a medida que se
// scrollea. --open va de 0 (arriba de todo) a 1 (tras bajar un 35% de la pantalla).
const heroStack = document.querySelector('.hero-stack');
if (heroStack) {
  let heroTick = false;
  const updateHeroStack = () => {
    heroTick = false;
    const open = reduceMotion.matches ? 1 : Math.min(1, Math.max(0, window.scrollY / (innerHeight * 0.35)));
    heroStack.style.setProperty('--open', open.toFixed(3));
  };
  window.addEventListener('scroll', () => {
    if (!heroTick) { heroTick = true; requestAnimationFrame(updateHeroStack); }
  }, { passive: true });
  // Cuánto se corre cada imagen hacia el costado: lo más posible (hasta un 34% de su
  // ancho) sin que el borde de afuera se salga de la pantalla.
  const updateHeroShift = () => {
    const w = heroStack.offsetWidth;
    const room = (document.documentElement.clientWidth - w * 0.8) / 2 - 40;
    heroStack.style.setProperty('--shift', Math.max(0, Math.min(w * 0.34, room)) + 'px');
  };
  // Copia de las tres imágenes para el carrusel del celular, que se repite sin fin.
  // El CSS solo la muestra en pantallas chicas.
  [...heroStack.children].forEach(card => {
    const clone = card.cloneNode(true);
    clone.classList.add('hero-clone');
    clone.setAttribute('aria-hidden', 'true');
    clone.setAttribute('tabindex', '-1');
    clone.removeAttribute('data-i18n-aria');
    heroStack.appendChild(clone);
  });
  window.addEventListener('resize', () => { updateHeroShift(); updateHeroStack(); });
  updateHeroShift();
  updateHeroStack();
}

// Links a secciones de la misma página: se desplaza hasta la sección sin sumar
// "#inicio", "#trabajo", etc. a la dirección.
document.querySelectorAll('a[href^="#"]:not(.to-top)').forEach(link => {
  link.addEventListener('click', e => {
    const id = link.getAttribute('href').slice(1);
    const target = id && document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    const behavior = reduceMotion.matches ? 'auto' : 'smooth';
    if (id === 'inicio') window.scrollTo({ top: 0, behavior });
    else target.scrollIntoView({ behavior });
    // El link "Saltar al contenido" también lleva el foco a la sección
    if (link.classList.contains('skip')) {
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    }
  });
});

// Links de un caso a una sección de la home (Perfil, Trabajo, Todos los proyectos):
// se abre la home sin "#" en la dirección y la sección se guarda por un momento
// para que la home baje hasta ahí al cargar.
const GO_KEY = 'goTo';
document.querySelectorAll('a[href*="index.html#"]').forEach(link => {
  link.addEventListener('click', e => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const url = new URL(link.href);
    try { sessionStorage.setItem(GO_KEY, url.hash.slice(1)); } catch (_) { return; }
    e.preventDefault();
    url.hash = '';
    location.href = url.href;
  });
});

let goTo = null;
try {
  goTo = sessionStorage.getItem(GO_KEY);
  sessionStorage.removeItem(GO_KEY);
} catch (_) {}
const goEl = goTo && document.getElementById(goTo);
if (goEl) {
  goEl.scrollIntoView({ behavior: 'instant' });
  // Se repite al terminar de cargar por si las imágenes movieron la página
  window.addEventListener('load', () => goEl.scrollIntoView({ behavior: 'instant' }), { once: true });
}

// Si se llega con "#seccion" desde afuera del sitio, el navegador baja hasta
// la sección y después se limpia la dirección.
if (location.hash) {
  window.addEventListener('load', () => {
    history.replaceState(null, '', location.pathname + location.search);
  });
}

// "Experiencia en números": cada cifra cuenta desde 0 hasta su valor la primera vez que
// la sección entra en pantalla. El valor final está escrito en el HTML, así que sin
// JavaScript (o con movimiento reducido) se ve directamente.
const statNums = document.querySelectorAll('.stat-num');
if (statNums.length && 'IntersectionObserver' in window && !reduceMotion.matches) {
  const countUp = el => {
    const [, target, suffix] = el.dataset.final.match(/^(\d+)(.*)$/);
    const end = Number(target);
    const duration = 1200;
    const start = performance.now();
    let done = false;
    const tick = now => {
      if (done) return;
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3); // desacelera al final
      el.textContent = Math.round(end * eased) + suffix;
      if (t < 1) requestAnimationFrame(tick);
      else done = true;
    };
    requestAnimationFrame(tick);
    // Respaldo: si los cuadros de animación se frenan (por ejemplo, con la pestaña en
    // segundo plano), al terminar el tiempo se muestra igual el valor final
    setTimeout(() => { done = true; el.textContent = el.dataset.final; }, duration + 150);
  };
  statNums.forEach(el => {
    const text = el.textContent.trim();
    if (!/^\d+/.test(text)) return;
    el.dataset.final = text;
    el.textContent = '0' + text.replace(/^\d+/, '');
  });
  const statsObserver = new IntersectionObserver((entries, obs) => {
    if (!entries.some(e => e.isIntersecting)) return;
    statNums.forEach(el => { if (el.dataset.final) countUp(el); });
    obs.disconnect();
  }, { threshold: 0.4 });
  statsObserver.observe(document.querySelector('.stats'));
}

// Índice de los casos: marca la sección que se está leyendo. Se toma la última sección
// cuyo comienzo ya pasó el 40% superior de la pantalla (o el borde del índice, si está más abajo).
const toc = document.querySelector('.case-toc');
if (toc) {
  const tocLinks = [...toc.querySelectorAll('a')];
  const tocTargets = tocLinks.map(a => document.getElementById(a.hash.slice(1))?.closest('section'));
  let current = null;
  const markToc = (instant) => {
    const line = Math.max(toc.getBoundingClientRect().bottom + 40, window.innerHeight * 0.4);
    let idx = -1;
    tocTargets.forEach((sec, i) => { if (sec && sec.getBoundingClientRect().top <= line) idx = i; });
    // Al llegar al final de la página se marca la última sección aunque no haya llegado arriba
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) idx = tocLinks.length - 1;
    const link = tocLinks[idx] || null;
    if (link === current) return;
    if (current) current.removeAttribute('aria-current');
    current = link;
    if (link) {
      link.setAttribute('aria-current', 'true');
      // En el celular el índice se desplaza de costado: se centra el link activo
      const list = toc.querySelector('ol');
      if (list.scrollWidth > list.clientWidth) {
        const linkBox = link.getBoundingClientRect(), listBox = list.getBoundingClientRect();
        const left = list.scrollLeft + (linkBox.left - listBox.left) - (list.clientWidth - linkBox.width) / 2;
        list.scrollTo({ left, behavior: instant === true || reduceMotion.matches ? 'auto' : 'smooth' });
      }
    }
  };
  window.addEventListener('scroll', () => markToc(false), { passive: true });
  window.addEventListener('resize', () => markToc(true));
  markToc(true);
}

// Botón "Copiar" del email: lo copia al portapapeles y muestra "Copiado" por unos segundos
function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text);
  }
  // Alternativa para navegadores viejos o páginas abiertas sin https
  return new Promise((resolve, reject) => {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    ok ? resolve() : reject();
  });
}

// Botones que copian el email: el sobre de la píldora flotante y "Hablemos" del cierre.
// Durante 2 segundos muestran "Email copiado" y lo anuncian a los lectores de pantalla.
[['.talk-copy', '.talk-status'], ['.cta-btn', '.cta-status']].forEach(([btnSel, statusSel]) => {
  const btn = document.querySelector(btnSel);
  if (!btn) return;
  const status = document.querySelector(statusSel);
  let timer;
  btn.addEventListener('click', () => {
    copyText(btn.dataset.copy).then(() => {
      clearTimeout(timer);
      btn.classList.add('copied');
      status.textContent = root.lang === 'en' ? EN['talk.copied'] : 'Email copiado';
      timer = setTimeout(() => {
        btn.classList.remove('copied');
        status.textContent = '';
      }, 2000);
    }).catch(() => { });
  });
});

// Idioma: si la persona ya eligió uno, se respeta. Si es su primera visita y su
// navegador está en inglés, se muestra en inglés. En cualquier otro caso, español.
function browserLang() {
  const langs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ''];
  for (const l of langs) {
    const code = String(l).toLowerCase().slice(0, 2);
    if (code === 'es') return 'es';
    if (code === 'en') return 'en';
  }
  return 'es';
}
const savedLang = read('lang');
setLang(savedLang === 'en' || savedLang === 'es' ? savedLang : browserLang());
// A partir de acá el indicador del idioma se anima (en la carga inicial no)
requestAnimationFrame(() => requestAnimationFrame(() => {
  if (langGroup) langGroup.classList.add('ready');
}));

// Modo claro por defecto. Si la persona ya eligió el oscuro, se respeta.
setTheme(read('theme') === 'dark' ? 'dark' : 'light');
