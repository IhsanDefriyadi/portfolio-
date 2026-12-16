(() => {
  'use strict';

  /* ========================================================================
     Data proyek - satu-satunya sumber kebenaran untuk kartu & modal.
     Semua data berasal dari CV/PRD resmi Ihsan Defriyadi dan aset lokal.
     ======================================================================== */
  const PROJECTS = [
    {
      id: 'ivo-report-generator',
      title: 'Ivo Report Generator & Data Streamer',
      period: '2026',
      category: 'FULLSTACK & DATA PIPELINE',
      image: 'assets/images/project-ivo.png',
      imageAlt: 'Dashboard antarmuka Ivo Report Generator & Data Streamer',
      stack: ['Laravel', 'JavaScript', 'MySQL', 'Tabler UI', 'REST API'],
      summary: 'Internal reporting dashboard that fetches, cleans, and classifies social media data from the Ripple10 API into slide decks and reports.',
      highlights: [
        'Streamed 30,000+ social media records asynchronously via chunked batch fetching without HTTP 504 timeouts.',
        'Used sliding-window keyword extraction and multi-tenant JWT caching to keep long-running jobs stable.'
      ],
      statusNote: 'Internal Enterprise System \u00B7 PT Ivosights (Private Repository)'
    },
    {
      id: 'hiro-marine-data',
      title: 'Hiro: Marine Data Management Application',
      period: '2024 \u2013 2025',
      category: 'DESKTOP ENGINEERING & CLOUD DB',
      stack: ['Java', 'JavaFX', 'DAO Pattern', 'MySQL', 'Linux VPS'],
      summary: 'Desktop application built with JavaFX and the DAO pattern in IntelliJ IDEA, packaged as a Windows executable (.exe) and synced with a MySQL database on a Linux VPS.',
      highlights: [
        'Separated database queries from UI logic using the DAO pattern in Java and JavaFX.',
        'Connected the desktop client to a remote MySQL database hosted on a Linux VPS.'
      ],
      link: { label: 'View GitHub Profile \u2197', href: 'https://github.com/IhsanDefriyadi' }
    },
    {
      id: 'compost-expert-system',
      title: 'Compost Monitoring Expert System',
      period: '2025 \u2013 2026',
      category: 'AI EXPERT SYSTEM & IOT',
      stack: ['Python', 'Mamdani Fuzzy Logic', 'IoT', 'Data Logging'],
      summary: 'Rule-based expert system using Mamdani fuzzy logic to evaluate compost conditions from logged temperature and moisture data.',
      highlights: [
        'Defined membership functions and Mamdani fuzzy rules to classify compost maturity and quality.',
        'Logged temperature and moisture sensor readings for continuous monitoring.'
      ],
      link: { label: 'View GitHub Profile \u2197', href: 'https://github.com/IhsanDefriyadi' }
    },
    {
      id: 'lexi-ai',
      title: 'Lexi-AI: NLP Topic Modeling & Sentiment Engine',
      period: '2025 \u2013 2026',
      category: 'DATA SCIENCE & NLP',
      image: 'assets/images/project-nlp.png',
      imageAlt: 'Visualisasi analisis topik dan sentimen Lexi-AI NLP',
      stack: ['Python', 'NLP', 'LDA Topic Modeling', 'Bigram Analysis', 'Scikit-Learn'],
      summary: 'NLP pipeline for extracting topic clusters, bigram co-occurrences, and sentiment distributions from social media text.',
      highlights: [
        'Built text preprocessing, bigram analysis, and sliding-window context matrix workflows in Python.',
        'Generated LDA topic clusters and sentiment breakdowns for reporting.'
      ],
      link: { label: 'View GitHub Profile \u2197', href: 'https://github.com/IhsanDefriyadi' }
    },
    {
      id: 'motion-gesture-game',
      title: 'Motion Gesture Interactive Browser Game',
      period: '2026',
      category: 'COMPUTER VISION & FRONTEND',
      image: 'assets/images/project-gesture.png',
      imageAlt: 'Antarmuka permainan interaktif berbasis pengenalan gestur kamera',
      stack: ['JavaScript', 'MediaPipe', 'Canvas 2D', 'Computer Vision'],
      summary: 'Two-player browser game running at 60 FPS, controlled via real-time webcam hand-landmark tracking with no external controller.',
      highlights: [
        'Used MediaPipe hand-landmark detection to drive Canvas 2D updates at 60 FPS.',
        'Built turn-based scoring mechanics with a 21-point win condition.'
      ],
      link: { label: 'View GitHub Profile \u2197', href: 'https://github.com/IhsanDefriyadi' }
    }
  ];

  const escapeHtml = (str) =>
    String(str).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));

  /* ---------------------------------------------------------------------
     Render kartu proyek
     --------------------------------------------------------------------- */
  const grid = document.getElementById('project-grid');

  function renderProjectCards() {
    const html = PROJECTS.map((p) => `
      <button type="button" class="project-card" data-project-id="${p.id}" aria-haspopup="dialog">
        <p class="project-category">${escapeHtml(p.category)}</p>
        <h3>${escapeHtml(p.title)}</h3>
        ${p.period ? `<p class="project-period">${escapeHtml(p.period)}</p>` : ''}
        <p class="project-summary">${escapeHtml(p.summary)}</p>
        <div class="project-stack">
          ${p.stack.map((s) => `<span>${escapeHtml(s)}</span>`).join('')}
        </div>
        <p class="project-link-row">View Architecture \u2192</p>
      </button>
    `).join('');
    grid.innerHTML = html;
  }

  renderProjectCards();

  /* ---------------------------------------------------------------------
     Modal detail proyek
     --------------------------------------------------------------------- */
  const modal = document.getElementById('project-modal');
  const modalContent = document.getElementById('modal-content');
  const modalCloseBtn = document.getElementById('modal-close');
  let lastFocusedEl = null;

  function buildModalMarkup(project) {
    const previewHtml = project.image
      ? `<figure class="modal-preview"><img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.imageAlt || project.title)}" loading="lazy" onerror="this.parentElement.style.display='none'"></figure>`
      : '';

    const highlightsHtml = project.highlights.length
      ? `<ul class="modal-highlights">${project.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}</ul>`
      : '';

    const links = [project.link, project.extraLink].filter((l) => l && l.href);
    const linksHtml = links
      .map((l) => `<a href="${escapeHtml(l.href)}" target="_blank" rel="noopener" class="btn btn-ghost">${escapeHtml(l.label)}</a>`)
      .join(' ');

    const statusHtml = project.statusNote
      ? `<span class="modal-status-note">${escapeHtml(project.statusNote)}</span>`
      : '';

    const actionsHtml = (linksHtml || statusHtml)
      ? `<div class="modal-actions">${linksHtml}${statusHtml}</div>`
      : '';

    return `
      <p class="project-category">${escapeHtml(project.category)}</p>
      <h3 id="modal-title">${escapeHtml(project.title)}${project.period ? ` <span class="role-scope">(${escapeHtml(project.period)})</span>` : ''}</h3>
      <div class="project-stack">${project.stack.map((s) => `<span>${escapeHtml(s)}</span>`).join('')}</div>
      ${previewHtml}
      <p class="project-summary">${escapeHtml(project.summary)}</p>
      ${highlightsHtml}
      ${actionsHtml}
    `;
  }

  function openModal(projectId) {
    const project = PROJECTS.find((p) => p.id === projectId);
    if (!project) return;
    lastFocusedEl = document.activeElement;
    modalContent.innerHTML = buildModalMarkup(project);
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    modalCloseBtn.focus();
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedEl) lastFocusedEl.focus();
  }

  const CERTIFICATES = {
    ivosights: {
      category: 'INTERNSHIP CERTIFICATE',
      title: 'Certificate of Internship Completion',
      org: 'PT Ivosights \u00B7 Feb 2026 \u2013 Oct 2026',
      type: 'image',
      file: 'assets/gmbr/Certificate Intern Ivosights_Ihsan Defriyadi.pptx_page-0001.jpg'
    },
    asahimas: {
      category: 'INTERNSHIP CERTIFICATE',
      title: 'Certificate of Industrial Internship (PKL)',
      org: 'PT Asahimas Flat Glass \u00B7 Aug 2025 \u2013 Sep 2025',
      type: 'image',
      file: 'assets/gmbr/PKL_Asahimas.png'
    }
  };

  function openCertificateModal(certId) {
    const cert = CERTIFICATES[certId];
    if (!cert) return;
    const encodedPath = encodeURI(cert.file);
    const mediaHtml = cert.type === 'pdf'
      ? `<div class="modal-pdf-wrap"><iframe src="${escapeHtml(encodedPath)}#view=FitH" title="${escapeHtml(cert.title)}"></iframe></div>`
      : `<figure class="modal-preview modal-preview-cert"><img src="${escapeHtml(encodedPath)}" alt="${escapeHtml(cert.title)}"></figure>`;
    const actionLabel = cert.type === 'pdf' ? 'Open PDF in New Tab \u2197' : 'Open Full Image \u2197';

    lastFocusedEl = document.activeElement;
    modalContent.innerHTML = `
      <p class="project-category">${escapeHtml(cert.category)}</p>
      <h3 id="modal-title">${escapeHtml(cert.title)}</h3>
      <p class="org-line">${escapeHtml(cert.org)}</p>
      ${mediaHtml}
      <div class="modal-actions">
        <a href="${escapeHtml(encodedPath)}" target="_blank" rel="noopener" class="btn btn-ghost">${actionLabel}</a>
      </div>
    `;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    modalCloseBtn.focus();
  }

  document.querySelectorAll('.cert-btn').forEach((btn) => {
    btn.addEventListener('click', () => openCertificateModal(btn.dataset.certId));
  });

  grid.addEventListener('click', (e) => {
    const card = e.target.closest('.project-card');
    if (!card) return;
    openModal(card.dataset.projectId);
  });

  modalCloseBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });

  /* ---------------------------------------------------------------------
     Theme toggle (light / dark) dengan persistensi localStorage
     --------------------------------------------------------------------- */
  const THEME_KEY = 'ihsan-portfolio-theme';
  const root = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    themeToggle.setAttribute('aria-pressed', String(theme === 'light'));
    themeToggle.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
  }

  (function initTheme() {
    let stored = null;
    try { stored = localStorage.getItem(THEME_KEY); } catch (_) { /* storage tidak tersedia */ }
    applyTheme(stored === 'light' || stored === 'dark' ? stored : 'dark');
  })();

  themeToggle.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try { localStorage.setItem(THEME_KEY, next); } catch (_) { /* abaikan jika gagal menyimpan */ }
  });

  /* ---------------------------------------------------------------------
     Mobile navigation drawer
     --------------------------------------------------------------------- */
  const navToggle = document.getElementById('nav-toggle');
  const mainNav = document.getElementById('main-nav');

  function setNavOpen(open) {
    mainNav.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
  }

  navToggle.addEventListener('click', () => {
    setNavOpen(!mainNav.classList.contains('is-open'));
  });

  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setNavOpen(false));
  });

  /* ---------------------------------------------------------------------
     Copy email button
     --------------------------------------------------------------------- */
  const copyBtn = document.getElementById('copy-email');

  copyBtn.addEventListener('click', async () => {
    const email = copyBtn.dataset.email;
    const originalText = 'Copy Email';
    try {
      await navigator.clipboard.writeText(email);
    } catch (_) {
      const tempInput = document.createElement('input');
      tempInput.value = email;
      document.body.appendChild(tempInput);
      tempInput.select();
      document.execCommand('copy');
      document.body.removeChild(tempInput);
    }
    copyBtn.textContent = 'Copied!';
    copyBtn.dataset.copied = 'true';
    setTimeout(() => {
      copyBtn.textContent = originalText;
      copyBtn.dataset.copied = 'false';
    }, 2000);
  });

  /* ---------------------------------------------------------------------
     Validasi form kontak (client-side, tanpa backend)
     --------------------------------------------------------------------- */
  const form = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  function setFieldError(fieldName, message) {
    const row = form.querySelector(`#${fieldName}`).closest('.form-row');
    const errorEl = form.querySelector(`[data-error-for="${fieldName}"]`);
    row.classList.toggle('has-error', Boolean(message));
    errorEl.textContent = message || '';
  }

  function validateForm() {
    let valid = true;

    const name = form.name.value.trim();
    if (!name) { setFieldError('name', 'Please enter your full name.'); valid = false; }
    else setFieldError('name', '');

    const email = form.email.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) { setFieldError('email', 'Please enter your email address.'); valid = false; }
    else if (!emailPattern.test(email)) { setFieldError('email', 'Please enter a valid email address.'); valid = false; }
    else setFieldError('email', '');

    const message = form.message.value.trim();
    if (!message) { setFieldError('message', 'Please enter a message.'); valid = false; }
    else setFieldError('message', '');

    return valid;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validateForm()) {
      formStatus.textContent = 'Please fix the highlighted fields above.';
      return;
    }
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name.value.trim()}`);
    const body = encodeURIComponent(`${form.message.value.trim()}\n\n\u2014 ${form.name.value.trim()} (${form.email.value.trim()})`);
    window.location.href = `mailto:ihsandefriyadi25@gmail.com?subject=${subject}&body=${body}`;
    formStatus.textContent = 'Opening your email client to send this message\u2026';
  });

  /* ---------------------------------------------------------------------
     Hero diagram interactive node popovers
     --------------------------------------------------------------------- */
  const diagramStage = document.getElementById('diagram-stage');
  const popover = document.getElementById('node-popover');
  const popoverHeader = document.getElementById('node-popover-header');
  const popoverMedia = document.getElementById('node-popover-media');
  const popoverCaption = document.getElementById('node-popover-caption');

  if (diagramStage && popover) {
    // Placeholder SVG sementara untuk Automation - ganti dengan path screenshot Anda nanti,
    // misalnya: 'assets/gmbr/Automation.png'
    const AUTOMATION_PLACEHOLDER = 'data:image/svg+xml;utf8,' + encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200">' +
      '<rect width="320" height="200" fill="#0B0D10"/>' +
      '<rect x="14" y="14" width="292" height="172" rx="3" fill="#12161B" stroke="#242A31"/>' +
      '<path d="M36 60h72v44H36zM136 60h56v44h-56zM220 60h64v44h-64z" fill="#161B21" stroke="#2DD4BF" stroke-width="1.2"/>' +
      '<path d="M108 82h28M192 82h28" stroke="#2DD4BF" stroke-width="1.5" stroke-dasharray="3 3"/>' +
      '<text x="72" y="86" fill="#ECEEF0" font-family="monospace" font-size="10" text-anchor="middle">PLC / HMI</text>' +
      '<text x="164" y="86" fill="#ECEEF0" font-family="monospace" font-size="10" text-anchor="middle">FR-A800</text>' +
      '<text x="252" y="86" fill="#ECEEF0" font-family="monospace" font-size="10" text-anchor="middle">M-410</text>' +
      '<text x="160" y="145" fill="#949EA8" font-family="monospace" font-size="10" text-anchor="middle">Automation Preview (Add SS)</text>' +
      '</svg>'
    );

    const DIAGRAM_NODES = {
      software: {
        title: 'SOFTWARE',
        image: 'assets/gmbr/Gesture-game.png',
        alt: 'Preview Motion Gesture Interactive Browser Game',
        caption: 'Motion Gesture Browser Game',
        projectId: 'motion-gesture-game'
      },
      'ai-nlp': {
        title: 'AI / NLP',
        image: 'assets/gmbr/Dashboard.png',
        alt: 'Preview Ivo Report Generator PT Ivosights',
        caption: 'Ivo Report Generator (PT Ivosights)',
        projectId: 'ivo-report-generator'
      },
      automation: {
        title: 'AUTOMATION',
        image: 'assets/gmbr/Automation.png',
        alt: 'Preview Project Automation',
        caption: 'Compost Monitoring Expert System',
        projectId: 'compost-expert-systemm'
      },
      center: {
        isProfile: true,
        image: 'assets/gmbr/Foto_Profil.jpeg',
        alt: 'Ihsan Defriyadi',
        scrollTarget: '#about'
      }
    };

    const heroProfileExpand = document.getElementById('hero-profile-expand');
    const heroProfileTimer = document.getElementById('hero-profile-timer');
    const nodes = diagramStage.querySelectorAll('.diagram-node');
    let activeNodeKey = null;
    let centerHoverTimer = null;
    let centerHoldTimer = null;
    let centerFadeTimer = null;

    function collapseCenterProfile() {
      clearTimeout(centerHoldTimer);
      centerHoldTimer = null;
      if (!heroProfileExpand || heroProfileExpand.hidden || heroProfileExpand.classList.contains('is-leaving')) return;
      heroProfileExpand.classList.add('is-leaving');
      clearTimeout(centerFadeTimer);
      centerFadeTimer = setTimeout(() => {
        heroProfileExpand.hidden = true;
        heroProfileExpand.classList.remove('is-leaving');
        heroProfileExpand.setAttribute('aria-hidden', 'true');
        centerFadeTimer = null;
      }, 320);
    }

    function expandCenterProfile() {
      if (!heroProfileExpand) return;
      hideNodePopover();
      clearTimeout(centerHoldTimer);
      clearTimeout(centerFadeTimer);
      centerFadeTimer = null;
      heroProfileExpand.classList.remove('is-leaving');
      if (heroProfileTimer) {
        heroProfileTimer.style.animation = 'none';
        void heroProfileTimer.offsetWidth;
        heroProfileTimer.style.animation = '';
      }
      heroProfileExpand.hidden = false;
      heroProfileExpand.setAttribute('aria-hidden', 'false');
      centerHoldTimer = setTimeout(collapseCenterProfile, 5000);
    }

    if (heroProfileExpand) {
      heroProfileExpand.addEventListener('click', collapseCenterProfile);
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !heroProfileExpand.hidden) collapseCenterProfile();
      });
    }

    function showNodePopover(nodeEl) {
      const key = nodeEl.dataset.node;
      const data = DIAGRAM_NODES[key];
      if (!data) return;
      if (heroProfileExpand && !heroProfileExpand.hidden) return;

      activeNodeKey = key;
      nodes.forEach((n) => n.classList.toggle('is-active', n === nodeEl));

      const xPct = (Number(nodeEl.dataset.x) / 360) * 100;
      const yPct = (Number(nodeEl.dataset.y) / 360) * 100;
      popover.style.left = `${xPct}%`;
      popover.style.top = `${yPct}%`;

      popover.classList.toggle('is-profile', Boolean(data.isProfile));
      popoverHeader.textContent = data.isProfile ? '' : data.title;
      popoverMedia.innerHTML = `<img src="${escapeHtml(data.image)}" alt="${escapeHtml(data.alt)}">`;
      popoverCaption.textContent = data.caption || '';
      popover.hidden = false;

      clearTimeout(centerHoverTimer);
      if (key === 'center') {
        centerHoverTimer = setTimeout(expandCenterProfile, 2000);
      }
    }

    function hideNodePopover() {
      clearTimeout(centerHoverTimer);
      centerHoverTimer = null;
      activeNodeKey = null;
      nodes.forEach((n) => n.classList.remove('is-active'));
      popover.hidden = true;
    }

    nodes.forEach((nodeEl) => {
      nodeEl.addEventListener('pointerenter', () => showNodePopover(nodeEl));
      nodeEl.addEventListener('focus', () => showNodePopover(nodeEl));
      nodeEl.addEventListener('pointerleave', hideNodePopover);
      nodeEl.addEventListener('blur', hideNodePopover);

      nodeEl.addEventListener('click', () => {
        const key = nodeEl.dataset.node;
        const data = DIAGRAM_NODES[key];
        if (!data) return;

        if (activeNodeKey !== key) {
          showNodePopover(nodeEl);
          return;
        }
        if (data.projectId) {
          hideNodePopover();
          openModal(data.projectId);
        } else if (data.scrollTarget) {
          hideNodePopover();
          const target = document.querySelector(data.scrollTarget);
          if (target) target.scrollIntoView({ behavior: 'smooth' });
        }
      });

      nodeEl.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          nodeEl.click();
        } else if (e.key === 'Escape') {
          hideNodePopover();
        }
      });
    });

    document.addEventListener('pointerdown', (e) => {
      if (!diagramStage.contains(e.target)) hideNodePopover();
    });
  }
})();
