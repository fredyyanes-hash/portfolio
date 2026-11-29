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
    const rx = getComputedStyle(button).borderRadius;
    qsa('rect', button).forEach(rect => rect.setAttribute('rx', rx));
  });
}
enhanceGlowButtons();

// ==================== TRANSLATIONS ====================
const enToEs = {
  'Skip to content': 'Saltar al contenido',
  'Portfolio': 'Portafolio',
  'Resume sections': 'Secciones del currículum',
  'Resume': 'Currículum',
  'Profile': 'Perfil',
  'Experience': 'Experiencia',
  'Education': 'Educación',
  'Skills': 'Habilidades',
  'Awards': 'Premios',
  'Interactive Graphic Designer · Orlando, FL': 'Diseñador Gráfico Interactivo · Orlando, FL',
  "Intentional and strategic by nature, I am an Interactive Graphic Designer who blends the craftsmanship of high-pressure culinary leadership with UI/UX design, web design, and visual communication to create refined menus, promotions, branding, and websites for the hospitality industry, work that's as functional as it is tasteful.": 'Intencional y estratégico por naturaleza, soy un Diseñador Gráfico Interactivo que combina la artesanía del liderazgo culinario bajo presión con el diseño UI/UX, el diseño web y la comunicación visual para crear menús, promociones, marcas y sitios web refinados para la industria de la hospitalidad, un trabajo tan funcional como sabroso.',
  'Download PDF': 'Descargar PDF',
  'Internal Communications Designer': 'Diseñador de Comunicaciones Internas',
  'Jan 2024 – Present': 'Ene 2024 – Presente',
  "Citricos Restaurant – Disney's Grand Floridian Resort & Spa · Orlando, FL": "Restaurante Citricos – Disney's Grand Floridian Resort & Spa · Orlando, FL",
  'Design and art direct a monthly editorial publication.': 'Diseño y dirijo el arte de una publicación editorial mensual.',
  'Create visual assets, seasonal campaigns, and internal marketing materials.': 'Creo recursos visuales, campañas de temporada y materiales de marketing interno.',
  'Apply typography, layout, and branding principles to improve communication.': 'Aplico principios de tipografía, diagramación y marca para mejorar la comunicación.',
  'Design Studio Intern': 'Pasante del Estudio de Diseño',
  'Jan 2026 – May 2026': 'Ene 2026 – May 2026',
  'Led multidisciplinary student design projects.': 'Dirigí proyectos de diseño estudiantiles multidisciplinarios.',
  'Created wireframes, prototypes, design systems, and responsive layouts.': 'Creé wireframes, prototipos, sistemas de diseño y diseños responsivos.',
  'Collaborated with stakeholders and incorporated feedback.': 'Colaboré con las partes interesadas e incorporé sus comentarios.',
  'Associate in Science, Graphic & Interactive Design': 'Asociado en Ciencias, Diseño Gráfico e Interactivo',
  'Expected May 2027': 'Graduación prevista: mayo 2027',
  'Technical Certificate, Interactive Design Production': 'Certificado Técnico, Producción de Diseño Interactivo',
  'Technical Certificate, Culinary Arts': 'Certificado Técnico, Artes Culinarias',
  'Design': 'Diseño',
  'Process': 'Proceso',
  'Tools & Code': 'Herramientas y Código',
  'UI/UX Design': 'Diseño UI/UX',
  'Web Design': 'Diseño Web',
  'Visual Communication': 'Comunicación Visual',
  'Typography': 'Tipografía',
  'Layout Design': 'Diagramación',
  'Branding': 'Marca',
  'Responsive Design': 'Diseño Responsivo',
  'User Research': 'Investigación de Usuarios',
  'Information Architecture': 'Arquitectura de Información',
  'Wireframing': 'Wireframes',
  'Prototyping': 'Prototipado',
  'Project Management': 'Gestión de Proyectos',
  'Juried Student Exhibition 2024': 'Exposición Estudiantil con Jurado 2024',
  'Three-Time Quarterly Award Recipient': 'Tres Veces Ganador del Premio Trimestral',
  'Additional Information': 'Información Adicional',
  'Fluent in English and Spanish': 'Dominio del inglés y el español',
  'Hospitality leadership in Michelin Guide Recommended and AAA Five Diamond dining': 'Liderazgo en hospitalidad en restaurantes recomendados por la Guía Michelin y AAA Cinco Diamantes',
  'Passionate about AI-assisted design workflows': 'Apasionado por los flujos de diseño asistidos por IA',
  'Second Harvest Food Bank of Central Florida volunteer': 'Voluntario en Second Harvest Food Bank of Central Florida',
  'Like what you see?': '¿Te gusta lo que ves?',
  'View My Work': 'Ver Mi Trabajo',
  "Let's Work Together →": 'Trabajemos Juntos →',
  'Scroll to top': 'Volver arriba',
};
const esToEn = Object.fromEntries(Object.entries(enToEs).map(([en, es]) => [es, en]));

const TITLES = {
  en: 'Resume | Fredy J Yanes – Interactive Graphic Designer',
  es: 'Currículum | Fredy J Yanes – Diseñador Gráfico Interactivo',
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
