(() => {
  const STORAGE_KEY = 'lang';

  const DICT = {
    'pt-BR': {
      'meta.title': 'Samucka · UI Designer & UX/UI em evolução',
      'meta.description': 'Portfólio de Samucka, UI Designer estudando UX/UI Design, construído com Material Design 3 e Google Sans Flex.',

      'nav.home': 'Início',
      'nav.about': 'Sobre',
      'nav.process': 'Processo',
      'nav.projects': 'Estudos de Caso',
      'nav.railProjects': 'Case',
      'nav.skills': 'Habilidades',
      'nav.railSkills': 'Skills',
      'nav.contact': 'Contato',
      'nav.expandRail': 'Expandir navegação',
      'nav.collapseRail': 'Recolher navegação',
      'nav.themeDark': 'Ativar tema escuro',
      'nav.themeLight': 'Ativar tema claro',
      'nav.openMenu': 'Abrir menu',
      'nav.closeMenu': 'Fechar menu',
      'nav.langSwitch': 'Mudar idioma para inglês',
      'nav.langLabel': 'EN',

      'hero.chip': 'UI Designer · Estudando UX/UI Design',
      'hero.title': 'Interfaces pensadas com estética, clareza e intenção.',
      'hero.subtitleHtml': 'Olá, eu sou <strong>Samucka</strong>. Atuo como UI Designer e estou aprofundando meus estudos em UX/UI Design para unir apelo visual, usabilidade e sistemas consistentes.',
      'hero.ctaPrimary': 'Ver estudos de caso',
      'hero.ctaSecondary': 'Vamos conversar',
      'hero.showcasePill': 'M3 Expressive · Roxo',
      'hero.metaSpecialtyLabel': 'Especialidade',
      'hero.metaSpecialtyValue': 'UI Design & Sistemas',
      'hero.metaEvolvingLabel': 'Em evolução',
      'hero.metaEvolvingValue': 'UX Research & Fluxos',

      'about.eyebrow': 'Sobre mim',
      'about.title': 'De telas bonitas para experiências completas',
      'about.p1Html': 'Como UI Designer, meu foco sempre foi transformar ideias em interfaces limpas, expressivas e funcionais. Hoje estou expandindo minha bagagem para <strong>UX/UI Design</strong>, estudando pesquisa com usuários, arquitetura da informação, fluxos de navegação e testes de usabilidade para que cada decisão visual tenha um porquê claro.',
      'about.p2': 'Acredito em interfaces acessíveis, com contraste equilibrado, hierarquia tipográfica definida e componentes organizados em torno de tokens reutilizáveis.',
      'about.focusLabel': 'Foco atual',
      'about.focusValue': 'UI Design · Evoluindo para UX/UI',
      'about.studyingLabel': 'Estudando',
      'about.studyingValue': 'Heurísticas, Fluxos & Prototipagem',
      'about.availabilityLabel': 'Disponibilidade',
      'about.availabilityValue': 'Projetos & Oportunidades · Remoto',

      'process.eyebrow': 'Processo de Design',
      'process.title': 'Como penso um produto digital',
      'process.intro': 'Estruturando meus estudos de caso em quatro etapas essenciais entre descoberta de UX e acabamento de UI.',
      'process.s1Title': 'Descoberta & UX',
      'process.s1Desc': 'Entendimento do problema, contexto de uso, dores reais e definição clara do objetivo da interface.',
      'process.s2Title': 'Fluxos & Wireframes',
      'process.s2Desc': 'Organização da arquitetura da informação, jornadas e rascunhos de baixa fidelidade antes do visual.',
      'process.s3Title': 'UI Design & Sistemas',
      'process.s3Desc': 'Aplicação de grid, tipografia, contraste mínimo acessível, estados interativos e bibliotecas de componentes.',
      'process.s4Title': 'Protótipo & Validação',
      'process.s4Desc': 'Protótipos navegáveis no Figma, revisão de heurísticas e ajustes contínuos com base em feedback.',

      'projects.eyebrow': 'Portfólio',
      'projects.title': 'Estudo de Caso',
      'projects.intro': 'Projeto em andamento documentando estratégia, pesquisa e construção de interface.',
      'case.diet.badge': 'Em andamento • Fase 1: Strategy',
      'case.diet.tag': 'Case End-to-End',
      'case.diet.title': 'Dieta Saudável Sempre à Disposição',
      'case.diet.desc': 'Projeto completo de UX/UI focado em reduzir o atrito entre planos alimentares prescritos por nutricionistas e a rotina diária de preparo e consumo.',
      'case.diet.cta': 'Ler estudo de caso',
      'case.diet.roadmap': 'Roadmap',

      'skills.eyebrow': 'Competências',
      'skills.title': 'Habilidades & Ferramentas',
      'skills.uiTitle': 'UI Design',
      'skills.ui1': 'Design Visual',
      'skills.ui2': 'Material Design 3',
      'skills.ui3': 'Design Systems',
      'skills.ui4': 'Tipografia & Grids',
      'skills.ui5': 'Acessibilidade & Contraste',
      'skills.uxTitle': 'UX em Estudo',
      'skills.ux1': 'Arquitetura da Informação',
      'skills.ux2': 'User Flows',
      'skills.ux3': 'Wireframing',
      'skills.ux4': 'Heurísticas de Usabilidade',
      'skills.ux5': 'Estudos de Caso',
      'skills.toolsTitle': 'Ferramentas & Handoff',
      'skills.t1': 'Figma',
      'skills.t2': 'Auto Layout & Variáveis',
      'skills.t3': 'Prototipagem',
      'skills.t4': 'HTML & CSS',
      'skills.t5': 'Git & GitHub',

      'contact.eyebrow': 'Contato',
      'contact.title': 'Vamos criar algo juntos?',
      'contact.intro': 'Estou aberto a feedbacks, trocas sobre UX/UI, projetos freelance e novas oportunidades.',
      'contact.sendEmail': 'Enviar E-mail',
      'contact.moreActions': 'Mais ações',
      'contact.copyEmail': 'Copiar E-mail',
      'contact.phoneTitle': 'Telefone / WhatsApp',
      'contact.phoneDesc': 'Entre em contato para solicitar meu número.',
      'contact.copied': 'E-mail copiado: {email}',
      'contact.copyManual': 'Copie manualmente: {email}',

      'fab.top': 'Voltar ao topo',
      'footer.role': 'Samucka · UI Designer estudando UX/UI.',
      'footer.themeEditor': 'Editor de tema',
      'snackbar.close': 'Fechar',
    },
    en: {
      'meta.title': 'Samucka · UI Designer & Aspiring UX/UI Designer',
      'meta.description': 'Portfolio of Samucka, a UI Designer studying UX/UI Design, built with Material Design 3 and Google Sans Flex.',

      'nav.home': 'Home',
      'nav.about': 'About',
      'nav.process': 'Process',
      'nav.projects': 'Case Studies',
      'nav.railProjects': 'Case',
      'nav.skills': 'Skills',
      'nav.railSkills': 'Skills',
      'nav.contact': 'Contact',
      'nav.expandRail': 'Expand navigation',
      'nav.collapseRail': 'Collapse navigation',
      'nav.themeDark': 'Switch to dark theme',
      'nav.themeLight': 'Switch to light theme',
      'nav.openMenu': 'Open menu',
      'nav.closeMenu': 'Close menu',
      'nav.langSwitch': 'Switch language to Portuguese',
      'nav.langLabel': 'BR',

      'hero.chip': 'UI Designer · Studying UX/UI Design',
      'hero.title': 'Interfaces crafted with aesthetics, clarity, and intent.',
      'hero.subtitleHtml': "Hi, I'm <strong>Samucka</strong>. I work as a UI Designer and I'm deepening my studies in UX/UI Design to combine visual appeal, usability, and consistent systems.",
      'hero.ctaPrimary': 'View case study',
      'hero.ctaSecondary': "Let's talk",
      'hero.showcasePill': 'M3 Expressive · Purple',
      'hero.metaSpecialtyLabel': 'Specialty',
      'hero.metaSpecialtyValue': 'UI Design & Systems',
      'hero.metaEvolvingLabel': 'Growing in',
      'hero.metaEvolvingValue': 'UX Research & Flows',

      'about.eyebrow': 'About me',
      'about.title': 'From clean screens to complete experiences',
      'about.p1Html': 'As a UI Designer, my focus has always been turning ideas into clean, expressive, and functional interfaces. Today I am expanding my skill set into <strong>UX/UI Design</strong>, studying user research, information architecture, navigation flows, and usability testing so every visual decision has a clear purpose.',
      'about.p2': 'I believe in accessible interfaces with balanced contrast, clear typographic hierarchy, and components organized around reusable tokens.',
      'about.focusLabel': 'Current focus',
      'about.focusValue': 'UI Design · Growing into UX/UI',
      'about.studyingLabel': 'Studying',
      'about.studyingValue': 'Heuristics, Flows & Prototyping',
      'about.availabilityLabel': 'Availability',
      'about.availabilityValue': 'Projects & Opportunities · Remote',

      'process.eyebrow': 'Design Process',
      'process.title': 'How I approach a digital product',
      'process.intro': 'Structuring my case studies around four essential stages between UX discovery and UI craft.',
      'process.s1Title': 'Discovery & UX',
      'process.s1Desc': 'Understanding the problem, usage context, real pain points, and clearly defining the interface goal.',
      'process.s2Title': 'Flows & Wireframes',
      'process.s2Desc': 'Organizing information architecture, user journeys, and low-fidelity drafts before visual design.',
      'process.s3Title': 'UI Design & Systems',
      'process.s3Desc': 'Applying grids, typography, accessible contrast, interactive states, and reusable component libraries.',
      'process.s4Title': 'Prototype & Validation',
      'process.s4Desc': 'Clickable prototypes in Figma, heuristic reviews, and continuous iterations based on feedback.',

      'projects.eyebrow': 'Portfolio',
      'projects.title': 'Case Study',
      'projects.intro': 'Ongoing project documenting strategy, research, and interface design.',
      'case.diet.badge': 'In progress • Phase 1: Strategy',
      'case.diet.tag': 'End-to-End Case',
      'case.diet.title': 'Healthy Diet Always Within Reach',
      'case.diet.desc': 'End-to-end UX/UI project focused on reducing friction between nutritionist-prescribed meal plans and daily preparation and consumption.',
      'case.diet.cta': 'Read case study',
      'case.diet.roadmap': 'Roadmap',

      'skills.eyebrow': 'Capabilities',
      'skills.title': 'Skills & Tools',
      'skills.uiTitle': 'UI Design',
      'skills.ui1': 'Visual Design',
      'skills.ui2': 'Material Design 3',
      'skills.ui3': 'Design Systems',
      'skills.ui4': 'Typography & Grids',
      'skills.ui5': 'Accessibility & Contrast',
      'skills.uxTitle': 'UX in Progress',
      'skills.ux1': 'Information Architecture',
      'skills.ux2': 'User Flows',
      'skills.ux3': 'Wireframing',
      'skills.ux4': 'Usability Heuristics',
      'skills.ux5': 'Case Studies',
      'skills.toolsTitle': 'Tools & Handoff',
      'skills.t1': 'Figma',
      'skills.t2': 'Auto Layout & Variables',
      'skills.t3': 'Prototyping',
      'skills.t4': 'HTML & CSS',
      'skills.t5': 'Git & GitHub',

      'contact.eyebrow': 'Contact',
      'contact.title': "Let's build something together?",
      'contact.intro': "I'm open to feedback, UX/UI conversations, freelance projects, and new opportunities.",
      'contact.sendEmail': 'Send Email',
      'contact.moreActions': 'More actions',
      'contact.copyEmail': 'Copy Email',
      'contact.phoneTitle': 'Phone / WhatsApp',
      'contact.phoneDesc': 'Reach out to request my phone number.',
      'contact.copied': 'Email copied: {email}',
      'contact.copyManual': 'Copy manually: {email}',

      'fab.top': 'Back to top',
      'footer.role': 'Samucka · UI Designer studying UX/UI.',
      'footer.themeEditor': 'Theme editor',
      'snackbar.close': 'Close',
    },
  };

  function detectLang() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'pt-BR' || saved === 'en') return saved;
    const navLang = (navigator.language || '').toLowerCase();
    return navLang.startsWith('en') ? 'en' : 'pt-BR';
  }

  let currentLang = detectLang();

  function t(key, vars = {}) {
    const table = DICT[currentLang] || DICT['pt-BR'];
    let text = table[key] ?? DICT['pt-BR'][key] ?? key;
    for (const [k, v] of Object.entries(vars)) {
      text = text.replace(`{${k}}`, String(v));
    }
    return text;
  }

  function applyLang(lang) {
    currentLang = lang === 'en' ? 'en' : 'pt-BR';
    localStorage.setItem(STORAGE_KEY, currentLang);
    document.documentElement.lang = currentLang;

    document.title = t('meta.title');
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', t('meta.description'));

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      el.innerHTML = t(el.dataset.i18nHtml);
    });

    document.querySelectorAll('[data-i18n-tooltip]').forEach((el) => {
      const val = t(el.dataset.i18nTooltip);
      el.dataset.tooltip = val;
      if (el.hasAttribute('aria-label')) {
        el.setAttribute('aria-label', val);
      }
    });

    document.querySelectorAll('.lang-toggle').forEach((btn) => {
      const label = btn.querySelector('.lang-label');
      if (label) label.textContent = t('nav.langLabel');
      btn.setAttribute('aria-label', t('nav.langSwitch'));
      btn.dataset.tooltip = t('nav.langSwitch');
    });

    document.dispatchEvent(new CustomEvent('portfolio:langchange', { detail: { lang: currentLang } }));
  }

  window.portfolioI18n = {
    getLang: () => currentLang,
    setLang: applyLang,
    toggleLang: () => applyLang(currentLang === 'en' ? 'pt-BR' : 'en'),
    t,
  };

  document.addEventListener('click', (event) => {
    const toggle = event.target.closest?.('.lang-toggle');
    if (toggle) {
      window.portfolioI18n.toggleLang();
    }
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => applyLang(currentLang));
  } else {
    applyLang(currentLang);
  }
})();
