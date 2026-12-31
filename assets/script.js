const root = document.documentElement;
const siteHeader = document.getElementById('site-header');
const themeButtons = document.querySelectorAll('.theme-toggle');
const navRail = document.getElementById('nav-rail');
const railToggle = document.getElementById('rail-toggle');
const railScrim = document.getElementById('nav-rail-scrim');
const railItems = document.querySelectorAll('.rail-item');
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');
const copyEmailBtn = document.getElementById('copy-email');
const splitCopyEmailBtn = document.getElementById('split-copy-email');
const splitToggle = document.getElementById('contact-split-toggle');
const splitMenu = document.getElementById('contact-split-menu');
const splitWrapper = document.getElementById('contact-split');
const snackbar = document.getElementById('m3-snackbar');
const snackbarText = document.getElementById('snackbar-text');
const snackbarClose = document.getElementById('snackbar-close');
const scrollTopFab = document.getElementById('scroll-top-fab');
const yearSpan = document.getElementById('current-year');
const filterButtons = document.querySelectorAll('.m3-connected-btn');
const projectCards = document.querySelectorAll('.project-card');

let snackbarTimer;

/* Tema (padrao Agnus tema.js) */
function updateThemeTooltips(dark) {
  const t = window.portfolioI18n?.t;
  const label = t
    ? t(dark ? 'nav.themeLight' : 'nav.themeDark')
    : (dark ? 'Ativar tema claro' : 'Ativar tema escuro');
  themeButtons.forEach((btn) => {
    btn.setAttribute('aria-pressed', String(dark));
    btn.dataset.tooltip = label;
    btn.setAttribute('aria-label', label);
    const icon = btn.querySelector('.material-symbols-rounded');
    if (icon) {
      icon.textContent = dark ? 'light_mode' : 'dark_mode';
    }
  });
}

function applyTheme(dark) {
  if (dark) {
    root.setAttribute('data-theme', 'dark');
    localStorage.setItem('theme', 'dark');
  } else {
    root.removeAttribute('data-theme');
    localStorage.setItem('theme', 'light');
  }

  updateThemeTooltips(dark);
}

applyTheme(localStorage.getItem('theme') === 'dark');

document.addEventListener('portfolio:langchange', () => {
  updateThemeTooltips(root.getAttribute('data-theme') === 'dark');
});

themeButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const isDark = root.getAttribute('data-theme') === 'dark';
    applyTheme(!isDark);
  });
});

/* Snackbar (padrao Agnus snackbar.css) */
function hideSnackbar() {
  clearTimeout(snackbarTimer);
  if (snackbar) {
    snackbar.hidden = true;
    snackbar.classList.remove('sucesso');
  }
}

function showSnackbar(message, isSuccess = false) {
  if (!snackbar || !snackbarText) return;
  snackbarText.textContent = message;
  snackbar.classList.toggle('sucesso', isSuccess);
  snackbar.hidden = false;
  clearTimeout(snackbarTimer);
  snackbarTimer = setTimeout(hideSnackbar, 3500);
}

snackbarClose?.addEventListener('click', hideSnackbar);

/* Scroll header + FAB */
function handleScroll() {
  siteHeader?.classList.toggle('is-scrolled', window.scrollY > 24);
  scrollTopFab?.classList.toggle('is-visible', window.scrollY > 360);
}

handleScroll();
window.addEventListener('scroll', handleScroll, { passive: true });

scrollTopFab?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* Navigation Rail (M3 Collapsed 96px / Expanded 240px / Mobile Modal) */
function isMobileRail() {
  return window.innerWidth < 600;
}

function updateRailToggleLabel(expanded) {
  const t = window.portfolioI18n?.t;
  const label = t
    ? t(expanded ? 'nav.collapseRail' : 'nav.expandRail')
    : (expanded ? 'Recolher navegação' : 'Expandir navegação');
  if (railToggle) {
    railToggle.setAttribute('aria-expanded', String(expanded));
    railToggle.setAttribute('aria-label', label);
    railToggle.dataset.tooltip = label;
    const icon = railToggle.querySelector('.material-symbols-rounded');
    if (icon) icon.textContent = expanded ? 'menu_open' : 'menu';
  }
}

function setRailExpanded(expanded) {
  if (!navRail) return;
  if (isMobileRail()) {
    navRail.classList.toggle('is-mobile-open', expanded);
    navRail.classList.toggle('is-expanded', expanded);
    document.body.classList.remove('rail-expanded');
    if (railScrim) {
      railScrim.hidden = !expanded;
      requestAnimationFrame(() => railScrim.classList.toggle('is-open', expanded));
    }
    setMobileMenuState(expanded);
  } else {
    navRail.classList.toggle('is-expanded', expanded);
    navRail.classList.remove('is-mobile-open');
    document.body.classList.toggle('rail-expanded', expanded);
    if (railScrim) {
      railScrim.classList.remove('is-open');
      railScrim.hidden = true;
    }
  }
  updateRailToggleLabel(expanded);
}

railToggle?.addEventListener('click', () => {
  const expanded = isMobileRail()
    ? !navRail?.classList.contains('is-mobile-open')
    : !navRail?.classList.contains('is-expanded');
  setRailExpanded(expanded);
});

railScrim?.addEventListener('click', () => setRailExpanded(false));

document.addEventListener('portfolio:langchange', () => {
  const expanded = Boolean(navRail?.classList.contains('is-expanded') || navRail?.classList.contains('is-mobile-open'));
  updateRailToggleLabel(expanded);
});

railItems.forEach((item) => {
  item.addEventListener('click', () => {
    if (isMobileRail()) {
      setRailExpanded(false);
    }
  });
});

window.addEventListener('resize', () => {
  if (isMobileRail()) {
    if (!navRail?.classList.contains('is-mobile-open')) {
      navRail?.classList.remove('is-expanded');
      document.body.classList.remove('rail-expanded');
      updateRailToggleLabel(false);
    }
  } else if (railScrim && !railScrim.hidden) {
    railScrim.classList.remove('is-open');
    railScrim.hidden = true;
    navRail?.classList.remove('is-mobile-open');
  }
}, { passive: true });

/* Scroll Spy for Navigation Rail active indicator */
if (railItems.length) {
  const sectionIds = Array.from(railItems)
    .map((el) => el.dataset.section)
    .filter(Boolean);
  const sections = sectionIds
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  let activeId = null;
  let rafPending = false;

  const setActiveSection = (id) => {
    if (!id || id === activeId) return;
    activeId = id;
    railItems.forEach((item) => {
      const active = item.dataset.section === id;
      item.classList.toggle('is-active', active);
      if (active) {
        item.setAttribute('aria-current', 'location');
      } else {
        item.removeAttribute('aria-current');
      }
    });
  };

  const updateScrollSpy = () => {
    rafPending = false;
    if (!sections.length) return;

    const atTop = window.scrollY <= 10;
    const atBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;

    if (atTop) {
      setActiveSection(sections[0].id);
      return;
    }

    if (atBottom) {
      setActiveSection(sections[sections.length - 1].id);
      return;
    }

    const triggerY = window.innerHeight * 0.35;
    let current = sections[0].id;
    for (const sec of sections) {
      if (sec.getBoundingClientRect().top <= triggerY) {
        current = sec.id;
      } else {
        break;
      }
    }
    setActiveSection(current);
  };

  const scheduleScrollSpy = () => {
    if (rafPending) return;
    rafPending = true;
    requestAnimationFrame(updateScrollSpy);
  };

  updateScrollSpy();
  window.addEventListener('scroll', scheduleScrollSpy, { passive: true });
  window.addEventListener('resize', scheduleScrollSpy, { passive: true });
}

/* Menu mobile */
function setMobileMenuState(isOpen) {
  menuToggle?.setAttribute('aria-expanded', String(isOpen));
  menuToggle?.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
  if (menuToggle) {
    menuToggle.dataset.tooltip = isOpen ? 'Fechar menu' : 'Abrir menu';
  }
  menuToggle?.classList.toggle('ativo', isOpen);
  const icon = menuToggle?.querySelector('.material-symbols-rounded');
  if (icon) {
    icon.textContent = isOpen ? 'close' : 'menu';
  }
}

menuToggle?.addEventListener('click', () => {
  if (navRail && isMobileRail()) {
    setRailExpanded(!navRail.classList.contains('is-mobile-open'));
    return;
  }
  const isOpen = Boolean(navLinks?.classList.toggle('open'));
  setMobileMenuState(isOpen);
});

navLinks?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    setMobileMenuState(false);
  });
});

/* Connected Button Group */
filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const selected = button.dataset.filter || 'all';
    filterButtons.forEach((item) => {
      const isSelected = item === button;
      item.classList.toggle('ativo', isSelected);
      item.setAttribute('aria-pressed', String(isSelected));
    });

    projectCards.forEach((card) => {
      const category = card.dataset.category || '';
      const shouldShow = selected === 'all' || category === selected;
      card.classList.toggle('is-hidden', !shouldShow);
    });
  });
});

/* Split Button (padrao Agnus split-button.css) */
function setSplitMenuOpen(open) {
  splitMenu?.classList.toggle('open', open);
  splitToggle?.classList.toggle('ativo', open);
  splitToggle?.setAttribute('aria-expanded', String(open));
}

splitToggle?.addEventListener('click', (event) => {
  event.stopPropagation();
  const next = !splitMenu?.classList.contains('open');
  setSplitMenuOpen(next);
});

document.addEventListener('click', (event) => {
  if (splitWrapper && !splitWrapper.contains(event.target)) {
    setSplitMenuOpen(false);
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    setSplitMenuOpen(false);
    if (isMobileRail() && navRail?.classList.contains('is-mobile-open')) {
      setRailExpanded(false);
    }
  }
});

/* Copiar e-mail */
async function copyContactEmail() {
  const email = splitCopyEmailBtn?.dataset.email || copyEmailBtn?.dataset.email || 'contato@samucka.com';
  const t = window.portfolioI18n?.t;
  try {
    await navigator.clipboard.writeText(email);
    showSnackbar(t ? t('contact.copied', { email }) : `E-mail copiado: ${email}`, true);
  } catch {
    showSnackbar(t ? t('contact.copyManual', { email }) : `Copie manualmente: ${email}`);
  }
}

copyEmailBtn?.addEventListener('click', copyContactEmail);
splitCopyEmailBtn?.addEventListener('click', () => {
  setSplitMenuOpen(false);
  copyContactEmail();
});

/* Global Tooltip (portado de Agnus scripts/components/tooltip.js) */
function iniciarTooltip() {
  const tooltipGlobal = document.createElement('div');
  tooltipGlobal.className = 'tooltip-global';
  const suportaPopover = typeof tooltipGlobal.showPopover === 'function';
  if (suportaPopover) {
    tooltipGlobal.setAttribute('popover', 'manual');
  }
  document.body.appendChild(tooltipGlobal);

  let elementoAtual = null;
  let elementoSuprimido = null;
  let timerAutoOcultar = null;

  function esconderTooltip() {
    clearTimeout(timerAutoOcultar);
    elementoAtual = null;
    tooltipGlobal.classList.remove('ativo');
    if (suportaPopover && tooltipGlobal.matches(':popover-open')) {
      try {
        tooltipGlobal.hidePopover();
      } catch {
        /* ignora se ja fechado */
      }
    }
  }

  function suprimirTooltipNoClique(event) {
    const alvo = event.target.closest?.('[data-tooltip]');
    if (alvo) {
      elementoSuprimido = alvo;
    }
    esconderTooltip();
  }

  function posicionarTooltip(el) {
    tooltipGlobal.style.left = '0px';
    tooltipGlobal.style.top = '0px';

    const rect = el.getBoundingClientRect();
    const largura = tooltipGlobal.offsetWidth;
    const altura = tooltipGlobal.offsetHeight;

    let left = rect.left + rect.width / 2 - largura / 2;
    left = Math.max(8, Math.min(left, window.innerWidth - largura - 8));

    let top = rect.bottom + 8;
    if (top + altura > window.innerHeight - 8) {
      top = Math.max(8, rect.top - altura - 8);
    }

    tooltipGlobal.style.left = `${left}px`;
    tooltipGlobal.style.top = `${top}px`;
  }

  function mostrarTooltip(el, porToque) {
    const texto = el?.dataset?.tooltip;
    if (!texto || el === elementoSuprimido || el.getAttribute('aria-expanded') === 'true') {
      esconderTooltip();
      return;
    }

    elementoAtual = el;
    if (suportaPopover && !tooltipGlobal.matches(':popover-open')) {
      try {
        tooltipGlobal.showPopover();
      } catch {
        /* fallback normal */
      }
    }

    tooltipGlobal.textContent = texto;
    tooltipGlobal.classList.add('ativo');
    posicionarTooltip(el);

    clearTimeout(timerAutoOcultar);
    if (porToque) {
      timerAutoOcultar = setTimeout(esconderTooltip, 1500);
    }
  }

  document.addEventListener('pointerdown', suprimirTooltipNoClique, { capture: true });
  document.addEventListener('click', suprimirTooltipNoClique, { capture: true });

  document.addEventListener('pointerover', (event) => {
    const alvo = event.target.closest?.('[data-tooltip]');
    if (!alvo || !alvo.dataset.tooltip) return;
    mostrarTooltip(alvo, event.pointerType !== 'mouse');
  });

  document.addEventListener('pointerout', (event) => {
    if (event.pointerType !== 'mouse') return;
    const alvo = event.target.closest?.('[data-tooltip]');
    if (!alvo) return;
    if (event.relatedTarget && alvo.contains(event.relatedTarget)) return;
    if (alvo === elementoSuprimido) {
      elementoSuprimido = null;
    }
    if (alvo === elementoAtual) {
      esconderTooltip();
    }
  });

  window.addEventListener('scroll', esconderTooltip, { capture: true, passive: true });
  window.addEventListener('resize', esconderTooltip, { passive: true });
  window.addEventListener('blur', esconderTooltip);
}

iniciarTooltip();

if (yearSpan) {
  yearSpan.textContent = String(new Date().getFullYear());
}
