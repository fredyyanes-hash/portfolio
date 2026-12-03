/* =============================================================
   resume.js – Resume page
   Shares theme and language settings with the home page
   (same localStorage keys as script.js).
   ============================================================= */

function qs(sel, ctx = document) { return ctx.querySelector(sel); }
function qsa(sel, ctx = document) { return [...ctx.querySelectorAll(sel)]; }

function readSetting(key) {
  try { return localStorage.getItem(key); } catch (e) { return null; }
}
function saveSetting(key, value) {
  try { localStorage.setItem(key, value); } catch (e) { /* private mode */ }
}

// ==================== GLOW BUTTONS (same effect as home page) ====================
// Sizes the glow outline in real pixels so the moving highlight traces the
// OUTSIDE of each pill (matches sizeGlow in script.js).
const GLOW_OFFSET = 100; // matches --container-offset in style.css
const GLOW_OUTSET = 5;   // gap between the button edge and the travelling line

function sizeGlow(button) {
  const w = button.offsetWidth;
  const h = button.offsetHeight;
  if (!w || !h) return;
  const style = getComputedStyle(button);
  const radius = parseFloat(style.borderTopLeftRadius) || 0;
  const borderLeft = parseFloat(style.borderLeftWidth) || 0;
  const borderTop = parseFloat(style.borderTopWidth) || 0;
  const rw = w + GLOW_OUTSET * 2;
  const rh = h + GLOW_OUTSET * 2;
  const rx = Math.min(radius + GLOW_OUTSET, rh / 2, rw / 2);
  qsa('rect', button).forEach(rect => {
    rect.setAttribute('x', GLOW_OFFSET / 2 - GLOW_OUTSET - borderLeft);
    rect.setAttribute('y', GLOW_OFFSET / 2 - GLOW_OUTSET - borderTop);
    rect.setAttribute('width', rw);
    rect.setAttribute('height', rh);
    rect.setAttribute('rx', rx);
    rect.setAttribute('ry', rx);
  });
}

const glowResizeObserver = 'ResizeObserver' in window
  ? new ResizeObserver(entries => entries.forEach(entry => sizeGlow(entry.target)))
  : null;

function enhanceGlowButtons(ctx = document) {
  qsa('.btn-primary, .btn-secondary', ctx).forEach(button => {
    button.classList.add('glow');
    if (!button.querySelector('.glow-container')) {
      button.insertAdjacentHTML('beforeend', `
        <svg class="glow-container" aria-hidden="true">
          <rect pathLength="100" stroke-linecap="round" class="glow-blur"></rect>
          <rect pathLength="100" stroke-linecap="round" class="glow-line"></rect>
        </svg>
      `);
    }
    sizeGlow(button);
    glowResizeObserver?.observe(button);
  });
}
enhanceGlowButtons();

// ==================== TRANSLATIONS ====================
const enToEs = {
  'Skip to content': 'Saltar al contenido',
  'Portfolio': 'Portafolio',
  'Resume sections': 'Secciones del résumé',
  'Resume': 'Résumé',
  'Profile': 'Perfil',
  'Experience': 'Experiencia',
  'Education': 'Educación',
  'Skills': 'Habilidades',
  'Awards': 'Premios',
  'Interactive Graphic Designer · Orlando, FL': 'Diseñador Gráfico Interactivo · Orlando, FL',
  'UI/UX · Web Design · Hospitality Branding': 'UI/UX · Diseño Web · Marcas de Hospitalidad',
  'Download resume': 'Descargar résumé',
  'Download Resume': 'Descargar Résumé',
  'ATS Version': 'Versión ATS',
  'The designed PDF is for people. The ATS version is plain, single-column text for online job applications.': 'El PDF diseñado es para personas. La versión ATS es texto simple en una columna para solicitudes de empleo en línea.',
  'Open to junior roles': 'Disponible para puestos junior',
  'Junior design roles and internships in Orlando or remote, in agencies, hospitality brands and digital product teams.': 'Puestos junior de diseño y pasantías en Orlando o remotos, en agencias, marcas de hospitalidad y equipos de producto digital.',
  'Intentional and strategic by nature, I am an Interactive Graphic Designer who blends the craftsmanship of high-pressure culinary leadership with UI/UX design, web design, and visual communication to create refined menus, promotions, branding, and websites for the hospitality industry, creating work that’s as functional as it is tasteful.': 'Intencional y estratégico por naturaleza, soy un Diseñador Gráfico Interactivo que combina la artesanía del liderazgo culinario bajo presión con el diseño UI/UX, el diseño web y la comunicación visual para crear menús, promociones, marcas y sitios web refinados para la industria de la hospitalidad, con un trabajo tan funcional como sabroso.',
  'Internal Communications Designer': 'Diseñador de Comunicaciones Internas',
  'Jan 2024 – Present': 'Ene 2024 – Presente',
  'Citricos Restaurant, Disney’s Grand Floridian Resort & Spa · Orlando, FL': 'Restaurante Citricos, Disney’s Grand Floridian Resort & Spa · Orlando, FL',
  'Art direct and design a monthly editorial publication for a Michelin-recommended culinary operation.': 'Dirijo el arte y diseño una publicación editorial mensual para una operación culinaria recomendada por la Guía Michelin.',
  'Design and produce visual materials that enhance team engagement and promote a positive workplace culture.': 'Diseño y produzco materiales visuales que fortalecen el compromiso del equipo y promueven una cultura laboral positiva.',
  'Develop personalized layouts and seasonal strategies that align with the essence of luxury branding.': 'Desarrollo diagramaciones personalizadas y estrategias de temporada alineadas con la esencia de una marca de lujo.',
  'Produce internal marketing materials for culinary leadership and teams.': 'Produzco materiales de marketing interno para el liderazgo y los equipos culinarios.',
  'Apply design principles to communicate complex content clearly.': 'Aplico principios de diseño para comunicar contenido complejo con claridad.',
  'Design Studio Intern': 'Pasante del Estudio de Diseño',
  'Jan 2026 – May 2026': 'Ene 2026 – May 2026',
  'Guided a diverse design team on client projects, overseeing timelines, workflows, and team interactions.': 'Guié a un equipo de diseño diverso en proyectos para clientes, supervisando plazos, flujos de trabajo e interacción del equipo.',
  'Developed wireframes, user flows, prototypes, style guides, and responsive layouts.': 'Desarrollé wireframes, flujos de usuario, prototipos, guías de estilo y diseños responsivos.',
  'Led weekly meetings and managed deliverables.': 'Dirigí reuniones semanales y gestioné entregables.',
  'Engaged with stakeholders and integrated their feedback into the design.': 'Trabajé con las partes interesadas e integré sus comentarios en el diseño.',
  'Highlights': 'Aspectos Destacados',
  'Hospitality-Driven Design': 'Diseño Enfocado en la Hospitalidad',
  'With over 20 years in luxury culinary operations, I prioritize guest experience and workflow in my designs.': 'Con más de 20 años en operaciones culinarias de lujo, priorizo la experiencia del huésped y el flujo de trabajo en mis diseños.',
  'Luxury Brand Perspective': 'Perspectiva de Marca de Lujo',
  'Experience with Michelin and AAA Five Diamond restaurants has honed my eye for premium branding and detail.': 'Mi experiencia en restaurantes Michelin y AAA Cinco Diamantes ha afinado mi ojo para las marcas premium y el detalle.',
  'Operational Problem Solver': 'Solucionador de Problemas Operativos',
  'I approach design challenges as an operations leader, balancing creativity with efficiency and practicality.': 'Abordo los retos de diseño como un líder de operaciones, equilibrando la creatividad con la eficiencia y lo práctico.',
  'Creative Leadership': 'Liderazgo Creativo',
  'I guide multidisciplinary design teams through client projects with cohesive execution.': 'Guío equipos de diseño multidisciplinarios en proyectos para clientes con una ejecución coherente.',
  'Bilingual Communicator': 'Comunicador Bilingüe',
  'Fluent in English and Spanish; I collaborate well with diverse teams.': 'Domino el inglés y el español; colaboro bien con equipos diversos.',
  'AI & Emerging Technology': 'IA y Tecnología Emergente',
  'I use AI and new technologies to enhance creativity and productivity.': 'Uso la IA y nuevas tecnologías para potenciar la creatividad y la productividad.',
  'Associate of Science (A.S.), Graphic & Interactive Design': 'Asociado en Ciencias (A.S.), Diseño Gráfico e Interactivo',
  'Expected Dec 2026': 'Graduación prevista: dic 2026',
  'Technical Certificates': 'Certificados Técnicos',
  'Interactive Design Production': 'Producción de Diseño Interactivo',
  'Interactive Design Support': 'Soporte de Diseño Interactivo',
  'Graphic Design Production': 'Producción de Diseño Gráfico',
  'Graphic Design Support': 'Soporte de Diseño Gráfico',
  'Technical Certificate, Culinary Arts': 'Certificado Técnico, Artes Culinarias',
  'Design': 'Diseño',
  'Software': 'Software',
  'Art & Illustration': 'Arte e Ilustración',
  'UI/UX Design': 'Diseño UI/UX',
  'Web Design': 'Diseño Web',
  'Responsive Web Design': 'Diseño Web Responsivo',
  'Prototyping': 'Prototipado',
  'User Flows': 'Flujos de Usuario',
  'Information Architecture': 'Arquitectura de Información',
  'Design Systems': 'Sistemas de Diseño',
  'Brand Identity & Logo Design': 'Identidad de Marca y Logotipos',
  'Typography & Layout': 'Tipografía y Diagramación',
  'Editorial Design': 'Diseño Editorial',
  'Hospitality Marketing': 'Marketing de Hospitalidad',
  'Project Management': 'Gestión de Proyectos',
  'Illustration': 'Ilustración',
  'Sketching & Drawing': 'Bocetos y Dibujo',
  'India Ink': 'Tinta China',
  'Printmaking': 'Grabado',
  'Photography': 'Fotografía',
  'Storyboarding': 'Guiones Gráficos',
  'Concept Development': 'Desarrollo de Conceptos',
  'Awards & Recognition': 'Premios y Reconocimientos',
  'Juried Student Exhibition 2024': 'Exposición Estudiantil con Jurado 2024',
  'Artwork selected, Valencia College': 'Obra seleccionada, Valencia College',
  'Three-Time Quarterly Award Recipient': 'Tres Veces Ganador del Premio Trimestral',
  'Like what you see?': '¿Te gusta lo que ves?',
  'View My Work': 'Ver Mi Trabajo',
  "Let's Work Together →": 'Trabajemos Juntos →',
  'Copy email address': 'Copiar dirección de correo',
  'Scroll to top': 'Volver arriba',
};
const esToEn = Object.fromEntries(Object.entries(enToEs).map(([en, es]) => [es, en]));

const TITLES = {
  en: 'Resume | Fredy J Yanes – Interactive Graphic Designer',
  es: 'Résumé | Fredy J Yanes – Diseñador Gráfico Interactivo',
};

let currentLanguage = 'en';

function translateString(value, lang) {
  const trimmed = value.trim();
  if (!trimmed) return value;
  const dictionary = lang === 'es' ? enToEs : esToEn;
  const translated = dictionary[trimmed];
  return translated ? value.replace(trimmed, translated) : value;
}

function translateTextNodes(lang, root = document.body) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (!parent || ['SCRIPT', 'STYLE'].includes(parent.tagName)) return NodeFilter.FILTER_REJECT;
      return node.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    }
  });
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(node => { node.nodeValue = translateString(node.nodeValue, lang); });
  qsa('[aria-label]').forEach(el => {
    if (el.id === 'language-toggle' || el.id === 'theme-toggle') return;
    el.setAttribute('aria-label', translateString(el.getAttribute('aria-label'), lang));
  });
}

// ==================== THEME + LANGUAGE ====================
const themeToggle = qs('#theme-toggle');
const languageToggle = qs('#language-toggle');

function themeLabel() {
  const isLight = document.body.classList.contains('light-theme');
  if (currentLanguage === 'es') return isLight ? 'Cambiar a modo oscuro' : 'Cambiar a modo claro';
  return isLight ? 'Switch to dark mode' : 'Switch to light mode';
}

function setTheme(theme) {
  const isLight = theme === 'light';
  document.body.classList.toggle('light-theme', isLight);
  themeToggle.setAttribute('aria-pressed', String(isLight));
  themeToggle.setAttribute('aria-label', themeLabel());
}

function setLanguage(lang) {
  const next = lang === 'es' ? 'es' : 'en';
  if (next !== currentLanguage) translateTextNodes(next);
  currentLanguage = next;
  document.documentElement.lang = next;
  document.title = TITLES[next];
  languageToggle.classList.toggle('is-spanish', next === 'es');
  languageToggle.setAttribute('aria-pressed', String(next === 'es'));
  languageToggle.setAttribute('aria-label', next === 'es' ? 'Switch to English' : 'Cambiar a español');
  themeToggle.setAttribute('aria-label', themeLabel());
}

setTheme(readSetting('portfolio-theme') || 'dark');
setLanguage(readSetting('portfolio-language') || 'en');

themeToggle.addEventListener('click', () => {
  const next = document.body.classList.contains('light-theme') ? 'dark' : 'light';
  saveSetting('portfolio-theme', next);
  setTheme(next);
});

languageToggle.addEventListener('click', () => {
  const next = currentLanguage === 'es' ? 'en' : 'es';
  saveSetting('portfolio-language', next);
  setLanguage(next);
});

// ==================== COPY EMAIL ====================
// mailto links need a mail app. For visitors without one (for example, Gmail in
// the browser), the "Copy email address" button puts the address on the clipboard.
function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text);
  }
  return new Promise((resolve, reject) => {
    const field = document.createElement('textarea');
    field.value = text;
    field.setAttribute('readonly', '');
    field.style.position = 'fixed';
    field.style.opacity = '0';
    document.body.appendChild(field);
    field.select();
    const ok = document.execCommand('copy');
    field.remove();
    ok ? resolve() : reject(new Error('copy failed'));
  });
}

qsa('.copy-email').forEach(button => {
  let resetTimer;
  button.addEventListener('click', () => {
    const email = button.dataset.email;
    const status = button.parentElement.querySelector('.copy-email-status');
    const es = currentLanguage === 'es';
    copyText(email).then(() => {
      button.textContent = es ? 'Correo copiado ✓' : 'Email copied ✓';
      button.classList.add('is-copied');
      if (status) status.textContent = es ? `${email} copiado al portapapeles` : `${email} copied to clipboard`;
    }).catch(() => {
      // Clipboard blocked: show the address so it can be copied by hand
      button.textContent = email;
      if (status) status.textContent = email;
    });
    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => {
      button.textContent = currentLanguage === 'es' ? 'Copiar dirección de correo' : 'Copy email address';
      button.classList.remove('is-copied');
      if (status) status.textContent = '';
    }, 2500);
  });
});

// ==================== SECTION NAV ====================
qsa('[data-detail-section]').forEach(link => {
  link.addEventListener('click', e => {
    const target = qs(`#detail-${link.dataset.detailSection}`);
    if (!target) return;
    e.preventDefault();
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    history.replaceState(null, '', `#detail-${link.dataset.detailSection}`);
  });
});

// Scrollspy + back-to-top button
const sectionIds = ['overview', 'experience', 'education', 'skills', 'awards'];
const scrollTopBtn = qs('#scroll-top-btn');

function onScroll() {
  let current = sectionIds[0];
  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
  if (atBottom) {
    current = sectionIds[sectionIds.length - 1];
  } else {
    for (const id of sectionIds) {
      const el = qs(`#detail-${id}`);
      if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.35) current = id;
    }
  }
  qsa('.detail-nav-btn').forEach(b => {
    const active = b.dataset.detailSection === current;
    b.classList.toggle('active', active);
    if (active) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
  });
  scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

scrollTopBtn.addEventListener('click', () => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
});
