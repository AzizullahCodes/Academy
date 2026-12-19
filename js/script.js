/* =====================================================================
   Mianwali Coders Academy — Main JavaScript (Vanilla ES6+ Only)
   Tagline: Learn Today, Build Tomorrow.
   ===================================================================== */

'use strict';

/* ---------------------------------------------------------------------
   1. CENTRAL CONFIGURATION (Edit values here for easy maintenance)
   --------------------------------------------------------------------- */
const ACADEMY_CONFIG = {
  academyName: 'Mianwali Coders Academy',
  // CHANGE_THIS: Replace with your official WhatsApp number (international format, digits only)
  whatsappNumber: '923000000000',
  salaryYear: '2026',
  // Future Backend Endpoint Placeholder (leave empty until backend API is connected)
  admissionApiEndpoint: '',
};

const EUROPE_COUNTRY_CURRENCIES = {
  Germany: 'EUR',
  'United Kingdom': 'GBP',
  Netherlands: 'EUR',
  France: 'EUR',
  Sweden: 'SEK',
  Ireland: 'EUR',
};

const COURSES_DATA = {
  frontend: {
    trackLabel: 'Part 01 • Frontend Track',
    title: 'Frontend Web Development',
    duration: 'First 6 Months (3 Days/Week • 2 hrs/day)',
    career: 'Frontend Web Developer',
    selectValue: 'Frontend Web Development Only — 6 Months',
    summary:
      'Designed for complete beginners to master modern user interface engineering, responsive design systems, modern JavaScript (ES6+), TypeScript fundamentals, React.js, and Next.js through hands-on practical projects.',
    tech: [
      'HTML5',
      'CSS3',
      'Bootstrap 5',
      'JavaScript ES6+',
      'TypeScript',
      'React.js',
      'Next.js',
      'Git & GitHub',
    ],
    projects: [
      'Personal Portfolio Website',
      'Responsive Business Website',
      'Landing Page',
      'Interactive JavaScript Applications',
      'React Dashboard',
      'Next.js Website',
    ],
    outcomes: [
      'Build clean, mobile-first responsive websites',
      'Understand modern JavaScript logic & ES6+ syntax',
      'Develop reusable React components and hooks',
      'Consume REST APIs and handle dynamic states',
      'Create modern Next.js applications',
      'Deploy live frontend projects to the web',
    ],
  },
  mern: {
    trackLabel: 'Part 02 • Backend & Full Stack',
    title: 'MERN Stack Web Development',
    duration: 'Next 6 Months (3 Days/Week • 2 hrs/day)',
    career: 'MERN Stack / Full Stack Web Developer',
    selectValue: 'MERN Stack Web Development Only — 6 Months',
    summary:
      'Take your frontend skills into complete full-stack software development by building REST APIs with Node.js and Express.js, modeling MongoDB databases, implementing JWT authentication and authorization, and deploying production-ready apps.',
    tech: [
      'Node.js',
      'Express.js',
      'MongoDB',
      'Mongoose',
      'REST APIs',
      'JWT Authentication',
      'Cookies',
      'Authorization',
      'Frontend & Backend Integration',
      'Deployment',
    ],
    projects: [
      'REST API Application',
      'User Authentication System',
      'Admin Dashboard',
      'Ecommerce Application',
      'Full Stack Management System',
      'Final Professional Full Stack Project',
    ],
    outcomes: [
      'Develop structured backend services and middleware',
      'Design and document clean REST APIs',
      'Model and query MongoDB databases with Mongoose',
      'Implement authentication, cookies, JWT & role access',
      'Integrate frontend clients securely with backend APIs',
      'Deploy complete full-stack applications online',
    ],
  },
};

const PROJECTS_DATA = {
  portfolio: {
    category: 'Frontend • Track 01',
    title: 'Personal Portfolio Website',
    scope:
      'Students build a polished, mobile-first personal portfolio to present their skills, bio, live deployed projects, and direct contact links to employers and freelance clients.',
    features: [
      'Semantic HTML5 structure and accessible navigation',
      'Responsive hero, skills, projects, and contact sections',
      'Smooth scrolling and interactive UI polish',
      'Live deployment via GitHub Pages or static hosting',
    ],
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design', 'GitHub'],
    demoUrl: '#projects',
    githubUrl: 'https://github.com/AzizullahCodes',
  },
  business: {
    category: 'Frontend • Track 01',
    title: 'Responsive Business Website',
    scope:
      'A multi-section company website replicating real freelance client requirements with clean service cards, pricing/info blocks, and cross-device consistency.',
    features: [
      'Bootstrap 5 grid layout with custom CSS styling',
      'Services showcase, FAQ area, and call-to-action banners',
      'Clean typography hierarchy and balanced spacing',
      'Mobile hamburger menu and responsive footer',
    ],
    tech: ['HTML5', 'CSS3', 'Bootstrap 5', 'Responsive UI'],
    demoUrl: '#projects',
    githubUrl: 'https://github.com/AzizullahCodes',
  },
  'ecom-frontend': {
    category: 'Frontend • Track 01',
    title: 'Ecommerce Frontend',
    scope:
      'An interactive online shopping interface focused on component architecture, dynamic filtering, cart state management, and smooth user journeys.',
    features: [
      'Product catalog grid with category & search filters',
      'Product detail view with image and quantity controls',
      'Add-to-cart, remove, and subtotal calculation state',
      'API-driven product listing integration',
    ],
    tech: ['React.js', 'REST API', 'CSS3', 'State Management'],
    demoUrl: '#projects',
    githubUrl: 'https://github.com/AzizullahCodes',
  },
  'react-dashboard': {
    category: 'Frontend • Track 01',
    title: 'React Admin Dashboard',
    scope:
      'A modern analytics and management dashboard teaching reusable UI patterns, TypeScript safety, responsive tables, and clean sidebar navigation.',
    features: [
      'Collapsible sidebar and responsive topbar layout',
      'KPI metric cards and visual progress summaries',
      'Searchable, sortable data tables with status badges',
      'Reusable typed React components and custom hooks',
    ],
    tech: ['React.js', 'TypeScript', 'React Hooks', 'CSS Grid'],
    demoUrl: '#projects',
    githubUrl: 'https://github.com/AzizullahCodes',
  },
  'school-system': {
    category: 'Full Stack • Track 02',
    title: 'School Management System',
    scope:
      'A full-stack academic administration portal built to organize student profiles, classes, attendance records, and role-based workflows.',
    features: [
      'CRUD records for students, classes, and teachers',
      'Backend REST API validation with Express & Mongoose',
      'Searchable enrollment tables and attendance tracking',
      'Protected admin routes with authentication middleware',
    ],
    tech: ['Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'React.js'],
    demoUrl: '#projects',
    githubUrl: 'https://github.com/AzizullahCodes',
  },
  'task-app': {
    category: 'Full Stack • Track 02',
    title: 'Task Management Application',
    scope:
      'A personal and team task workspace featuring persistent database storage, secure login, status boards, and priority filtering.',
    features: [
      'User registration, login, and JWT/cookie session handling',
      'Create, edit, complete, and delete tasks via REST APIs',
      'Filter by status (To Do, In Progress, Done) and priority',
      'Per-user private data authorization',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT'],
    demoUrl: '#projects',
    githubUrl: 'https://github.com/AzizullahCodes',
  },
  'mern-ecom': {
    category: 'Full Stack • Track 02',
    title: 'MERN Stack Ecommerce Application',
    scope:
      'A complete full-stack online store combining customer storefront UI, persistent cart/order storage, authentication, and an admin management dashboard.',
    features: [
      'Product catalog, categories, search, and pagination',
      'Secure user accounts with role-based authorization',
      'Order placement flow and order history tracking',
      'Admin panel for products, stock, and order statuses',
    ],
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'JWT', 'Cookies'],
    demoUrl: '#projects',
    githubUrl: 'https://github.com/AzizullahCodes',
  },
  capstone: {
    category: 'Capstone • Months 11–12',
    title: 'Complete Full Stack Final Year Project',
    scope:
      'The flagship capstone project where students design, architect, code, document, and deploy a real-world full-stack web application from scratch.',
    features: [
      'End-to-end architecture planning and GitHub repo hygiene',
      'Modern responsive frontend integrated with secure REST API',
      'Database indexing, validation, and authentication security',
      'Live cloud deployment + portfolio case study walkthrough',
    ],
    tech: ['Next.js', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'GitHub'],
    demoUrl: '#projects',
    githubUrl: 'https://github.com/AzizullahCodes',
  },
};

/* ---------------------------------------------------------------------
   2. HELPER UTILITIES
   --------------------------------------------------------------------- */
function buildWhatsAppUrl(message) {
  const cleanNumber = ACADEMY_CONFIG.whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

function buildGoogleSearchUrl(query) {
  return `https://www.google.com/search?q=${encodeURIComponent(query)}`;
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/* ---------------------------------------------------------------------
   3. WHATSAPP LINKS SYNC
   --------------------------------------------------------------------- */
function initWhatsAppLinks() {
  const links = document.querySelectorAll('.js-whatsapp-link');
  links.forEach((link) => {
    const customMessage =
      link.getAttribute('data-wa-message') ||
      `Assalam-o-Alaikum, I would like information about ${ACADEMY_CONFIG.academyName}.`;
    link.setAttribute('href', buildWhatsAppUrl(customMessage));
  });
}

/* ---------------------------------------------------------------------
   4. NAVBAR: SCROLL STATE, MOBILE DRAWER, DROPDOWN & SCROLL-SPY
   --------------------------------------------------------------------- */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navOverlay = document.getElementById('navOverlay');
  const dropdown = document.getElementById('careersDropdown');
  const dropdownBtn = document.getElementById('careersDropdownBtn');
  const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');
  const spySections = document.querySelectorAll('main section[id]');

  function setDrawerState(isOpen) {
    if (!navToggle || !navMenu || !navOverlay) return;
    navToggle.classList.toggle('active', isOpen);
    navMenu.classList.toggle('open', isOpen);
    navOverlay.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.setAttribute(
      'aria-label',
      isOpen ? 'Close navigation menu' : 'Open navigation menu'
    );
    document.body.classList.toggle('menu-open', isOpen);
  }

  function setDropdownState(isOpen) {
    if (!dropdown || !dropdownBtn) return;
    dropdown.classList.toggle('open', isOpen);
    dropdownBtn.setAttribute('aria-expanded', String(isOpen));
  }

  // Toggle mobile menu
  navToggle?.addEventListener('click', () => {
    const willOpen = !navMenu.classList.contains('open');
    setDrawerState(willOpen);
  });

  navOverlay?.addEventListener('click', () => setDrawerState(false));

  // Toggle Careers dropdown
  dropdownBtn?.addEventListener('click', (event) => {
    event.stopPropagation();
    const willOpen = !dropdown.classList.contains('open');
    setDropdownState(willOpen);
  });

  // Close dropdown when clicking outside
  document.addEventListener('click', (event) => {
    if (dropdown && !dropdown.contains(event.target)) {
      setDropdownState(false);
    }
  });

  // Close mobile drawer and dropdown on link click
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      setDrawerState(false);
      setDropdownState(false);
    });
  });

  // Escape key closes mobile drawer and dropdown
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      setDropdownState(false);
      if (navMenu?.classList.contains('open')) {
        setDrawerState(false);
        navToggle?.focus();
      }
    }
  });

  // Sticky navbar frosted background on scroll
  function handleScrollStyle() {
    if (!navbar) return;
    navbar.classList.toggle('scrolled', window.scrollY > 24);
  }

  // Scroll-spy active link highlighting
  function handleScrollSpy() {
    const scrollPosition = window.scrollY + 140;
    let activeId = 'home';

    spySections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPosition >= top && scrollPosition < top + height) {
        activeId = section.id;
      }
    });

    const careerSectionIds = ['careers', 'salaries', 'skills'];
    document.querySelectorAll('.nav-list > li > .nav-link').forEach((link) => {
      const href = link.getAttribute('href');
      if (href) {
        link.classList.toggle('active', href === `#${activeId}`);
      } else if (link.id === 'careersDropdownBtn') {
        link.classList.toggle('active', careerSectionIds.includes(activeId));
      }
    });
  }

  window.addEventListener('scroll', () => {
    handleScrollStyle();
    handleScrollSpy();
  }, { passive: true });

  handleScrollStyle();
  handleScrollSpy();
}

/* ---------------------------------------------------------------------
   5. SCROLL REVEAL ANIMATIONS (IntersectionObserver)
   --------------------------------------------------------------------- */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced || !('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
  );

  elements.forEach((el) => observer.observe(el));
}

/* ---------------------------------------------------------------------
   6. ROADMAP TIMELINE PROGRESS HIGHLIGHT
   --------------------------------------------------------------------- */
function initRoadmapProgress() {
  const timeline = document.getElementById('roadmapTimeline');
  const progressBar = document.getElementById('timelineProgress');
  const items = document.querySelectorAll('#roadmapTimeline .timeline-item');
  if (!timeline || !progressBar || !items.length) return;

  function updateTimeline() {
    const rect = timeline.getBoundingClientRect();
    const windowHeight = window.innerHeight;
    const startPoint = windowHeight * 0.78;
    const totalScrollable = rect.height;
    const progressed = Math.min(Math.max(startPoint - rect.top, 0), totalScrollable);
    const percent = totalScrollable > 0 ? (progressed / totalScrollable) * 100 : 0;

    progressBar.style.height = `${percent}%`;

    items.forEach((item) => {
      const nodeRect = item.getBoundingClientRect();
      item.classList.toggle('active', nodeRect.top < windowHeight * 0.72);
    });
  }

  window.addEventListener('scroll', updateTimeline, { passive: true });
  window.addEventListener('resize', updateTimeline);
  updateTimeline();
}

/* ---------------------------------------------------------------------
   7. ANIMATED STATS COUNTERS (Run once)
   --------------------------------------------------------------------- */
function initStatsCounters() {
  const statsSection = document.getElementById('stats');
  const counters = document.querySelectorAll('.stat-number[data-count]');
  if (!statsSection || !counters.length) return;

  let hasRun = false;

  function animateCounter(el) {
    const target = Number(el.getAttribute('data-count')) || 0;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      el.textContent = String(target);
      return;
    }

    const duration = target > 100 ? 1500 : 900;
    const startTime = performance.now();

    function tick(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = String(Math.round(eased * target));

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = String(target);
      }
    }

    requestAnimationFrame(tick);
  }

  if (!('IntersectionObserver' in window)) {
    counters.forEach(animateCounter);
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !hasRun) {
          hasRun = true;
          counters.forEach(animateCounter);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.35 }
  );

  observer.observe(statsSection);
}

/* ---------------------------------------------------------------------
   8. SALARY GUIDE: GOOGLE SEARCH LINKS & EUROPE COUNTRY SELECTOR
   --------------------------------------------------------------------- */
function initSalaryGuide() {
  // Sync static salary links using central year config
  document.querySelectorAll('.js-salary-link').forEach((link) => {
    const rawQuery = link.getAttribute('data-query');
    if (rawQuery) {
      link.setAttribute('href', buildGoogleSearchUrl(rawQuery));
    }
  });

  // Dynamic Europe country selector
  const countrySelect = document.getElementById('europeCountry');
  const currencyBadge = document.getElementById('europeCurrencyBadge');
  const countryLabels = document.querySelectorAll('.js-europe-country-label');
  const europeLinks = document.querySelectorAll('.js-europe-link');

  if (!countrySelect || !currencyBadge) return;

  function updateEuropeSalaries() {
    const country = countrySelect.value;
    const currency = EUROPE_COUNTRY_CURRENCIES[country] || 'EUR';

    currencyBadge.textContent = currency;
    countryLabels.forEach((label) => {
      label.textContent = `${country} • ${currency}`;
    });

    europeLinks.forEach((link) => {
      const level = link.getAttribute('data-level') || 'Junior';
      const query = `${level} Web Developer Salary in ${country} ${currency} ${ACADEMY_CONFIG.salaryYear}`;
      link.setAttribute('href', buildGoogleSearchUrl(query));
      link.setAttribute('aria-label', `Check ${level} Web Developer Salary in ${country} (${currency}) on Google Search`);
    });
  }

  countrySelect.addEventListener('change', updateEuropeSalaries);
  updateEuropeSalaries();
}

/* ---------------------------------------------------------------------
   9. REUSABLE MODALS: COURSES & PROJECTS
   --------------------------------------------------------------------- */
function initModals() {
  let activeModal = null;
  let lastTriggerEl = null;

  function openModal(modalId, triggerEl) {
    const modal = document.getElementById(modalId);
    if (!modal) return;

    lastTriggerEl = triggerEl || document.activeElement;
    activeModal = modal;
    modal.hidden = false;
    document.body.classList.add('modal-open');

    // Trigger CSS fade/scale on next frame
    requestAnimationFrame(() => {
      modal.classList.add('is-open');
      const closeBtn = modal.querySelector('.modal-close');
      closeBtn?.focus();
    });
  }

  function closeModal(modal) {
    if (!modal) return;
    modal.classList.remove('is-open');
    document.body.classList.remove('modal-open');

    setTimeout(() => {
      if (!modal.classList.contains('is-open')) {
        modal.hidden = true;
      }
    }, 260);

    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
    activeModal = null;
  }

  // Close buttons & backdrop click
  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const modalId = btn.getAttribute('data-close-modal');
      closeModal(document.getElementById(modalId));
    });
  });

  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (event) => {
      if (event.target === backdrop) {
        closeModal(backdrop);
      }
    });
  });

  // Escape key closes active modal
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && activeModal) {
      closeModal(activeModal);
    }
  });

  // Course Details Modal binding
  const enrollBtn = document.getElementById('enrollTrackBtn');
  let selectedTrackCourseValue = '';

  document.querySelectorAll('[data-open-course]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const courseId = btn.getAttribute('data-open-course');
      const data = COURSES_DATA[courseId];
      if (!data) return;

      selectedTrackCourseValue = data.selectValue;

      document.getElementById('courseModalTrack').textContent = data.trackLabel;
      document.getElementById('courseModalTitle').textContent = data.title;
      document.getElementById('courseModalSummary').textContent = data.summary;
      document.getElementById('courseModalDuration').textContent = data.duration;
      document.getElementById('courseModalCareer').textContent = data.career;

      const techEl = document.getElementById('courseModalTech');
      techEl.innerHTML = data.tech
        .map((item) => `<span class="tag">${escapeHtml(item)}</span>`)
        .join('');

      const projectsEl = document.getElementById('courseModalProjects');
      projectsEl.innerHTML = data.projects
        .map((item) => `<li>${escapeHtml(item)}</li>`)
        .join('');

      const outcomesEl = document.getElementById('courseModalOutcomes');
      outcomesEl.innerHTML = data.outcomes
        .map((item) => `<li>${escapeHtml(item)}</li>`)
        .join('');

      openModal('courseModal', btn);
    });
  });

  enrollBtn?.addEventListener('click', () => {
    const courseModal = document.getElementById('courseModal');
    const admissionSection = document.getElementById('admission');
    const selectEl = document.getElementById('selectedCourse');

    closeModal(courseModal);

    if (selectEl && selectedTrackCourseValue) {
      selectEl.value = selectedTrackCourseValue;
      selectEl.classList.remove('is-invalid');
      selectEl.classList.add('is-valid');
      const errEl = document.getElementById('error-selectedCourse');
      if (errEl) errEl.textContent = '';
    }

    admissionSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => {
      document.getElementById('fullName')?.focus({ preventScroll: true });
    }, 550);
  });

  // Project Details Modal binding
  document.querySelectorAll('[data-open-project]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const projectId = btn.getAttribute('data-open-project');
      const data = PROJECTS_DATA[projectId];
      if (!data) return;

      document.getElementById('projectModalCategory').textContent = data.category;
      document.getElementById('projectModalTitle').textContent = data.title;
      document.getElementById('projectModalScope').textContent = data.scope;

      const featuresEl = document.getElementById('projectModalFeatures');
      featuresEl.innerHTML = data.features
        .map((item) => `<li>${escapeHtml(item)}</li>`)
        .join('');

      const techEl = document.getElementById('projectModalTech');
      techEl.innerHTML = data.tech
        .map((item) => `<span class="tag">${escapeHtml(item)}</span>`)
        .join('');

      const demoLink = document.getElementById('projectModalDemo');
      const githubLink = document.getElementById('projectModalGithub');
      demoLink?.setAttribute('href', data.demoUrl);
      githubLink?.setAttribute('href', data.githubUrl);

      openModal('projectModal', btn);
    });
  });
}

/* ---------------------------------------------------------------------
   10. FAQ INTERACTIVE ACCORDION
   --------------------------------------------------------------------- */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('#faqAccordion .faq-item');
  if (!faqItems.length) return;

  faqItems.forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    if (!trigger) return;

    trigger.addEventListener('click', () => {
      const isCurrentlyOpen = item.classList.contains('open');

      // Close other open items for clean readability
      faqItems.forEach((other) => {
        other.classList.remove('open');
        const otherBtn = other.querySelector('.faq-trigger');
        otherBtn?.setAttribute('aria-expanded', 'false');
      });

      if (!isCurrentlyOpen) {
        item.classList.add('open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/* ---------------------------------------------------------------------
   11. ONLINE ADMISSION FORM VALIDATION & WHATSAPP HANDOFF
   --------------------------------------------------------------------- */
function isValidPakistaniPhone(value) {
  const trimmed = value.trim();
  // Accepts: 03XX-XXXXXXX, 03XXXXXXXXX, or +92 3XX XXXXXXX (flexible spacing/dashes)
  const pkRegex = /^(?:\+92[\s-]?3\d{2}[\s-]?\d{7}|03\d{2}[\s-]?\d{7})$/;
  return pkRegex.test(trimmed);
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
}

/**
 * Prepares a clean JSON payload ready for future backend API integration.
 */
function buildApplicationPayload(form) {
  const formData = new FormData(form);
  return {
    academy: ACADEMY_CONFIG.academyName,
    submittedAt: new Date().toISOString(),
    fullName: String(formData.get('fullName') || '').trim(),
    fatherName: String(formData.get('fatherName') || '').trim(),
    email: String(formData.get('email') || '').trim(),
    phone: String(formData.get('phone') || '').trim(),
    whatsapp: String(formData.get('whatsapp') || '').trim(),
    city: String(formData.get('city') || '').trim(),
    qualification: String(formData.get('qualification') || '').trim(),
    selectedCourse: String(formData.get('selectedCourse') || '').trim(),
    experience: String(formData.get('experience') || '').trim(),
    batch: String(formData.get('batch') || '').trim(),
    message: String(formData.get('message') || '').trim(),
  };
}

function buildAdmissionWhatsAppMessage(payload) {
  const lines = [
    `Assalam-o-Alaikum, I would like to apply for admission at ${ACADEMY_CONFIG.academyName}.`,
    '',
    `Full Name: ${payload.fullName}`,
    `Father's Name: ${payload.fatherName}`,
    `Email: ${payload.email}`,
    `Phone: ${payload.phone}`,
    `WhatsApp: ${payload.whatsapp}`,
    `City: ${payload.city}`,
    `Education: ${payload.qualification}`,
    `Selected Course: ${payload.selectedCourse}`,
    `Programming Experience: ${payload.experience}`,
    `Preferred Batch: ${payload.batch}`,
  ];
  if (payload.message) {
    lines.push(`Message / Questions: ${payload.message}`);
  }
  return lines.join('\n');
}

function initAdmissionForm() {
  const form = document.getElementById('admissionForm');
  const formStatus = document.getElementById('formStatus');
  const confirmationCard = document.getElementById('formConfirmation');
  const summaryDetails = document.getElementById('summaryDetails');
  const sendWhatsAppBtn = document.getElementById('sendWhatsAppAppBtn');
  const editBtn = document.getElementById('editApplicationBtn');
  const resetBtn = document.getElementById('resetFormBtn');
  const phoneInput = document.getElementById('phone');
  const whatsappInput = document.getElementById('whatsapp');
  const sameAsPhoneCheck = document.getElementById('sameAsPhone');

  if (!form) return;

  function setFieldError(fieldName, message) {
    const input = form.elements[fieldName];
    const errorEl = document.getElementById(`error-${fieldName}`);
    if (errorEl) errorEl.textContent = message;
    if (input && input.classList) {
      input.classList.toggle('is-invalid', Boolean(message));
      input.classList.toggle('is-valid', !message && input.value.trim() !== '');
      input.setAttribute('aria-invalid', message ? 'true' : 'false');
    }
  }

  function showFormStatus(type, message) {
    if (!formStatus) return;
    formStatus.className = `form-status ${type}`;
    formStatus.textContent = message;
    formStatus.hidden = false;
  }

  function clearFormStatus() {
    if (!formStatus) return;
    formStatus.hidden = true;
    formStatus.textContent = '';
  }

  // Same as Phone Number sync checkbox
  function syncWhatsAppWithPhone() {
    if (!sameAsPhoneCheck || !phoneInput || !whatsappInput) return;
    if (sameAsPhoneCheck.checked) {
      whatsappInput.value = phoneInput.value;
      whatsappInput.readOnly = true;
      if (phoneInput.value.trim()) {
        validateSingleField('whatsapp');
      }
    } else {
      whatsappInput.readOnly = false;
    }
  }

  sameAsPhoneCheck?.addEventListener('change', syncWhatsAppWithPhone);
  phoneInput?.addEventListener('input', () => {
    if (sameAsPhoneCheck?.checked) {
      whatsappInput.value = phoneInput.value;
    }
  });

  function validateSingleField(fieldName) {
    const input = form.elements[fieldName];
    if (!input) return true;
    const val = input.value.trim();

    switch (fieldName) {
      case 'fullName':
        if (val.length < 3) {
          setFieldError(fieldName, 'Please enter your full name (at least 3 characters).');
          return false;
        }
        break;
      case 'fatherName':
        if (val.length < 3) {
          setFieldError(fieldName, "Please enter your father's name (at least 3 characters).");
          return false;
        }
        break;
      case 'email':
        if (!isValidEmail(val)) {
          setFieldError(fieldName, 'Please enter a valid email address.');
          return false;
        }
        break;
      case 'phone':
        if (!isValidPakistaniPhone(val)) {
          setFieldError(
            fieldName,
            'Enter a valid Pakistani mobile number (03XX-XXXXXXX, 03XXXXXXXXX, or +92 3XX XXXXXXX).'
          );
          return false;
        }
        break;
      case 'whatsapp':
        if (!isValidPakistaniPhone(val)) {
          setFieldError(
            fieldName,
            'Enter a valid Pakistani WhatsApp number (03XX-XXXXXXX, 03XXXXXXXXX, or +92 3XX XXXXXXX).'
          );
          return false;
        }
        break;
      case 'city':
        if (val.length < 2) {
          setFieldError(fieldName, 'Please enter your city name.');
          return false;
        }
        break;
      case 'qualification':
        if (val.length < 2) {
          setFieldError(fieldName, 'Please enter your education qualification (e.g., Matric).');
          return false;
        }
        break;
      case 'selectedCourse':
        if (!val) {
          setFieldError(fieldName, 'Please select a course or learning track.');
          return false;
        }
        break;
      default:
        break;
    }

    setFieldError(fieldName, '');
    return true;
  }

  const requiredFields = [
    'fullName',
    'fatherName',
    'email',
    'phone',
    'whatsapp',
    'city',
    'qualification',
    'selectedCourse',
  ];

  // Live blur/input validation
  requiredFields.forEach((fieldName) => {
    const input = form.elements[fieldName];
    if (!input) return;
    input.addEventListener('blur', () => validateSingleField(fieldName));
    input.addEventListener('input', () => {
      if (input.classList.contains('is-invalid')) {
        validateSingleField(fieldName);
      }
    });
    input.addEventListener('change', () => validateSingleField(fieldName));
  });

  // Form submit handler
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    clearFormStatus();

    if (sameAsPhoneCheck?.checked && phoneInput && whatsappInput) {
      whatsappInput.value = phoneInput.value;
    }

    let firstInvalidField = null;
    let isFormValid = true;

    requiredFields.forEach((fieldName) => {
      const valid = validateSingleField(fieldName);
      if (!valid) {
        isFormValid = false;
        if (!firstInvalidField) firstInvalidField = form.elements[fieldName];
      }
    });

    if (!isFormValid) {
      showFormStatus('error', 'Please fix the highlighted fields before continuing.');
      firstInvalidField?.focus();
      return;
    }

    const payload = buildApplicationPayload(form);

    /*
      Future Backend API Integration Placeholder:
      if (ACADEMY_CONFIG.admissionApiEndpoint) {
        fetch(ACADEMY_CONFIG.admissionApiEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
      }
    */

    // Populate confirmation summary card safely
    const displayRows = [
      ['Full Name', payload.fullName],
      ["Father's Name", payload.fatherName],
      ['Email Address', payload.email],
      ['Phone Number', payload.phone],
      ['WhatsApp Number', payload.whatsapp],
      ['City', payload.city],
      ['Education Qualification', payload.qualification],
      ['Selected Course', payload.selectedCourse],
      ['Programming Experience', payload.experience],
      ['Preferred Batch', payload.batch],
    ];
    if (payload.message) {
      displayRows.push(['Message / Questions', payload.message]);
    }

    summaryDetails.innerHTML = displayRows
      .map(
        ([label, value]) =>
          `<div class="summary-row"><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd></div>`
      )
      .join('');

    sendWhatsAppBtn.setAttribute(
      'href',
      buildWhatsAppUrl(buildAdmissionWhatsAppMessage(payload))
    );

    form.hidden = true;
    confirmationCard.hidden = false;
    showFormStatus(
      'success',
      'Demo Preview: Form validated locally — backend storage is not connected yet. Use the button below to send your details on WhatsApp.'
    );
    confirmationCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  // Edit button returns to form with entered values intact
  editBtn?.addEventListener('click', () => {
    confirmationCard.hidden = true;
    form.hidden = false;
    clearFormStatus();
    form.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  // Reset button clears validation states
  resetBtn?.addEventListener('click', () => {
    clearFormStatus();
    requiredFields.forEach((fieldName) => {
      setFieldError(fieldName, '');
      const input = form.elements[fieldName];
      input?.classList.remove('is-valid', 'is-invalid');
    });
    if (whatsappInput) whatsappInput.readOnly = false;
  });
}

/* ---------------------------------------------------------------------
   12. BACK TO TOP BUTTON
   --------------------------------------------------------------------- */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  btn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ---------------------------------------------------------------------
   13. INITIALIZE ON DOM READY
   --------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  initWhatsAppLinks();
  initNavbar();
  initScrollReveal();
  initRoadmapProgress();
  initStatsCounters();
  initSalaryGuide();
  initModals();
  initFaqAccordion();
  initAdmissionForm();
  initBackToTop();
});
