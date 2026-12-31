(() => {
  /* =========================
     DESK RESEARCH TABS
  ========================= */
  const tabButtons = Array.from(document.querySelectorAll('.case-tab-btn[role="tab"]'));
  const tabPanels = Array.from(document.querySelectorAll('.research-panel[role="tabpanel"]'));

  function activateTab(selectedBtn, moveFocus = false) {
    const targetId = selectedBtn.getAttribute('aria-controls');

    tabButtons.forEach((btn) => {
      const isSelected = btn === selectedBtn;
      btn.classList.toggle('is-active', isSelected);
      btn.classList.toggle('ativo', isSelected);
      btn.setAttribute('aria-selected', String(isSelected));
      btn.setAttribute('tabindex', isSelected ? '0' : '-1');
    });

    tabPanels.forEach((panel) => {
      const isMatch = panel.id === targetId;
      panel.hidden = !isMatch;
    });

    if (moveFocus) {
      selectedBtn.focus();
    }
  }

  tabButtons.forEach((btn, index) => {
    btn.addEventListener('click', () => activateTab(btn, false));

    btn.addEventListener('keydown', (event) => {
      if (!tabButtons.length) return;
      let nextIndex = null;

      if (event.key === 'ArrowRight') {
        nextIndex = (index + 1) % tabButtons.length;
      } else if (event.key === 'ArrowLeft') {
        nextIndex = (index - 1 + tabButtons.length) % tabButtons.length;
      } else if (event.key === 'Home') {
        nextIndex = 0;
      } else if (event.key === 'End') {
        nextIndex = tabButtons.length - 1;
      }

      if (nextIndex !== null) {
        event.preventDefault();
        activateTab(tabButtons[nextIndex], true);
      }
    });
  });

  /* =========================
     STICKY TOC & MOBILE ANCHOR HIGHLIGHTING
  ========================= */
  const tocLinks = Array.from(document.querySelectorAll('.toc-link, .case-mobile-link'));
  const trackedIds = [
    'visao-geral',
    'mapeamento-problema',
    'problem-statement',
    'desk-research',
    'duvidas-estrategicas',
    'roadmap',
  ];

  const observedSections = trackedIds
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function setActiveAnchor(id) {
    tocLinks.forEach((link) => {
      const href = link.getAttribute('href');
      const isMatch = href === `#${id}`;
      link.classList.toggle('is-active', isMatch);
      if (isMatch && link.classList.contains('case-mobile-link')) {
        link.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    });
  }

  if ('IntersectionObserver' in window && observedSections.length) {
    let activeId = trackedIds[0];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0) {
          activeId = visible[0].target.id;
          setActiveAnchor(activeId);
        }
      },
      {
        rootMargin: '-20% 0px -65% 0px',
        threshold: 0.05,
      }
    );

    observedSections.forEach((section) => observer.observe(section));
  }
})();
