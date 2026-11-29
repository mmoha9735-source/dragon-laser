const { COMPANY_INFO, MACHINES, SPARE_PARTS } = window.DL_DATA;
const TRANSLATIONS = window.DL_TRANSLATIONS;

const state = {
  lang: localStorage.getItem('dl_lang') || 'ar',
  theme: localStorage.getItem('dl_theme') || 'dark',
  route: (window.location.hash || '#home').replace('#', '') || 'home',
  machineFilter: 'all',
  partFilter: 'all'
};

const VALID_ROUTES = ['home', 'machines', 'parts', 'about', 'contact'];
if (!VALID_ROUTES.includes(state.route)) {
  state.route = 'home';
}

const appRoot = document.getElementById('app-root');
const themeToggleBtn = document.getElementById('theme-toggle');
const langToggleBtn = document.getElementById('lang-toggle');
const langLabel = document.getElementById('lang-label');
const menuToggleBtn = document.getElementById('menu-toggle');
const mainNav = document.getElementById('main-nav');
const footerAddress = document.getElementById('footer-address');
const floatingWhatsapp = document.getElementById('floating-whatsapp');

function t(path) {
  const keys = path.split('.');
  let current = TRANSLATIONS[state.lang];
  for (const k of keys) {
    if (current && k in current) {
      current = current[k];
    } else {
      return path;
    }
  }
  return current;
}

function buildWhatsappUrl(message) {
  return `https://wa.me/${COMPANY_INFO.whatsappIntl}?text=${encodeURIComponent(message)}`;
}

function applyLanguage() {
  const isAr = state.lang === 'ar';
  document.documentElement.lang = state.lang;
  document.documentElement.dir = isAr ? 'rtl' : 'ltr';
  document.title = isAr
    ? 'Dragon Laser | قوة الحفر الحقيقية'
    : 'Dragon Laser | The Real Power of Engraving';

  langLabel.textContent = t('langToggle');
  footerAddress.textContent = isAr ? COMPANY_INFO.addressAr : COMPANY_INFO.addressEn;
  floatingWhatsapp.href = buildWhatsappUrl(t('whatsappMessages.general'));

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    el.textContent = t(key);
  });
}

function applyTheme() {
  document.documentElement.setAttribute('data-theme', state.theme);
  const label = state.theme === 'dark' ? t('theme.toLight') : t('theme.toDark');
  themeToggleBtn.setAttribute('aria-label', label);
  themeToggleBtn.setAttribute('title', label);
}

function updateActiveNav() {
  document.querySelectorAll('.nav-link').forEach((link) => {
    const route = link.getAttribute('data-route');
    link.classList.toggle('active', route === state.route);
  });
}

function renderMachineCard(machine) {
  const isAr = state.lang === 'ar';
  const name = isAr ? machine.nameAr : machine.nameEn;
  const power = isAr ? machine.powerAr : machine.powerEn;
  const area = isAr ? machine.areaAr : machine.areaEn;
  const desc = isAr ? machine.descAr : machine.descEn;
  const waHref = buildWhatsappUrl(`${t('whatsappMessages.machine')}${name}`);

  return `
    <article class="product-card">
      <div class="product-img-wrap">
        <img src="${machine.image}" alt="${name}" loading="lazy" />
      </div>
      <div class="product-body">
        <h3 class="product-title">${name}</h3>
        <p class="product-desc">${desc}</p>
        <div class="specs-list">
          <div class="spec-row">
            <span class="spec-label">${t('machines.powerLabel')}</span>
            <span class="spec-value">${power}</span>
          </div>
          <div class="spec-row">
            <span class="spec-label">${t('machines.areaLabel')}</span>
            <span class="spec-value">${area}</span>
          </div>
        </div>
        <div class="product-footer">
          <a href="${waHref}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-full">
            ${t('machines.checkPriceWhatsapp')}
          </a>
        </div>
      </div>
    </article>
  `;
}

function renderPartCard(part) {
  const isAr = state.lang === 'ar';
  const name = isAr ? part.nameAr : part.nameEn;
  const spec = isAr ? part.specAr : part.specEn;
  const waHref = buildWhatsappUrl(`${t('whatsappMessages.part')}${name}`);

  return `
    <article class="product-card">
      <div class="product-img-wrap">
        <img src="${part.image}" alt="${name}" loading="lazy" />
      </div>
      <div class="product-body">
        <h3 class="product-title">${name}</h3>
        <p class="product-desc">${spec}</p>
        <div class="product-footer">
          <a href="${waHref}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-full">
            ${t('parts.checkPriceWhatsapp')}
          </a>
        </div>
      </div>
    </article>
  `;
}

function renderHome() {
  const featuredMachines = MACHINES.filter((m) => m.featured);
  const arrow = state.lang === 'ar' ? '←' : '→';

  return `
    <section class="hero">
      <div class="hero-bg">
        <img src="assets/images/hero-laser.jpg" alt="Dragon Laser Cutting Metal" />
        <div class="hero-overlay"></div>
      </div>
      <div class="container hero-content">
        <div class="hero-badge">${t('hero.badge')}</div>
        <h1 class="hero-title">${t('hero.headline')}</h1>
        <p class="hero-subtitle">${t('hero.subheadline')}</p>
        <div class="hero-actions">
          <a href="#machines" class="btn btn-primary" data-route="machines">
            ${t('hero.ctaMachines')}
          </a>
          <a href="${buildWhatsappUrl(t('whatsappMessages.general'))}" target="_blank" rel="noopener" class="btn btn-outline">
            ${t('hero.ctaWhatsapp')}
          </a>
        </div>
        <div class="hero-stats">
          <div>
            <div class="stat-num">${t('hero.stat1Num')}</div>
            <div class="stat-label">${t('hero.stat1Label')}</div>
          </div>
          <div>
            <div class="stat-num">${t('hero.stat2Num')}</div>
            <div class="stat-label">${t('hero.stat2Label')}</div>
          </div>
          <div>
            <div class="stat-num">${t('hero.stat3Num')}</div>
            <div class="stat-label">${t('hero.stat3Label')}</div>
          </div>
        </div>
      </div>
    </section>

    <section class="page-section teasers-section">
      <div class="container">
        <div class="page-header">
          <h2 class="page-title">${t('teasers.sectionTitle')}</h2>
          <p class="page-subtitle">${t('teasers.sectionSub')}</p>
        </div>
        <div class="teasers-grid">
          <a href="#machines" class="teaser-card" data-route="machines">
            <div class="teaser-icon">⚡</div>
            <h3 class="teaser-title">${t('teasers.machinesTitle')}</h3>
            <p class="teaser-desc">${t('teasers.machinesDesc')}</p>
            <span class="teaser-link">${t('teasers.machinesCta')} ${arrow}</span>
          </a>
          <a href="#parts" class="teaser-card" data-route="parts">
            <div class="teaser-icon">⚙️</div>
            <h3 class="teaser-title">${t('teasers.partsTitle')}</h3>
            <p class="teaser-desc">${t('teasers.partsDesc')}</p>
            <span class="teaser-link">${t('teasers.partsCta')} ${arrow}</span>
          </a>
          <a href="#about" class="teaser-card" data-route="about">
            <div class="teaser-icon">🛡️</div>
            <h3 class="teaser-title">${t('teasers.aboutTitle')}</h3>
            <p class="teaser-desc">${t('teasers.aboutDesc')}</p>
            <span class="teaser-link">${t('teasers.aboutCta')} ${arrow}</span>
          </a>
          <a href="#contact" class="teaser-card" data-route="contact">
            <div class="teaser-icon">📍</div>
            <h3 class="teaser-title">${t('teasers.contactTitle')}</h3>
            <p class="teaser-desc">${t('teasers.contactDesc')}</p>
            <span class="teaser-link">${t('teasers.contactCta')} ${arrow}</span>
          </a>
        </div>
      </div>
    </section>

    <section class="page-section">
      <div class="container">
        <div class="section-top-bar">
          <h2 class="section-heading">${t('machines.bestSellingTitle')}</h2>
          <a href="#machines" class="btn btn-outline" data-route="machines">${t('machines.bestSellingCta')} ${arrow}</a>
        </div>
        <div class="cards-grid">
          ${featuredMachines.map(renderMachineCard).join('')}
        </div>
      </div>
    </section>
  `;
}

function renderMachines() {
  const filters = [
    { key: 'all', label: t('machines.filterAll') },
    { key: 'co2', label: t('machines.filterCo2') },
    { key: 'fiber', label: t('machines.filterFiber') },
    { key: 'vibrating', label: t('machines.filterVibrating') },
    { key: 'router', label: t('machines.filterRouter') }
  ];

  const filtered = state.machineFilter === 'all'
    ? MACHINES
    : MACHINES.filter((m) => m.category === state.machineFilter);

  return `
    <section class="page-section">
      <div class="container">
        <div class="page-header">
          <h1 class="page-title">${t('machines.pageTitle')}</h1>
          <p class="page-subtitle">${t('machines.pageSub')}</p>
        </div>

        <div class="filter-bar" role="group" aria-label="Machine Categories">
          ${filters.map((f) => `
            <button
              type="button"
              class="filter-btn ${state.machineFilter === f.key ? 'active' : ''}"
              data-machine-filter="${f.key}"
            >${f.label}</button>
          `).join('')}
        </div>

        <div class="cards-grid">
          ${filtered.map(renderMachineCard).join('')}
        </div>
      </div>
    </section>
  `;
}

function renderParts() {
  const filters = [
    { key: 'all', label: t('parts.filterAll') },
    { key: 'lenses', label: t('parts.filterLenses') },
    { key: 'tubes', label: t('parts.filterTubes') },
    { key: 'motion', label: t('parts.filterMotion') },
    { key: 'electrics', label: t('parts.filterElectrics') },
    { key: 'cooling', label: t('parts.filterCooling') },
    { key: 'extraction', label: t('parts.filterExtraction') }
  ];

  const filtered = state.partFilter === 'all'
    ? SPARE_PARTS
    : SPARE_PARTS.filter((p) => p.category === state.partFilter);

  return `
    <section class="page-section">
      <div class="container">
        <div class="page-header">
          <h1 class="page-title">${t('parts.pageTitle')}</h1>
          <p class="page-subtitle">${t('parts.pageSub')}</p>
        </div>

        <div class="filter-bar" role="group" aria-label="Spare Parts Categories">
          ${filters.map((f) => `
            <button
              type="button"
              class="filter-btn ${state.partFilter === f.key ? 'active' : ''}"
              data-part-filter="${f.key}"
            >${f.label}</button>
          `).join('')}
        </div>

        <div class="cards-grid">
          ${filtered.map(renderPartCard).join('')}
        </div>
      </div>
    </section>
  `;
}

function renderAbout() {
  return `
    <section class="page-section">
      <div class="container">
        <div class="page-header">
          <h1 class="page-title">${t('about.pageTitle')}</h1>
          <p class="page-subtitle">${t('about.pageSub')}</p>
        </div>

        <div class="about-story-box">
          <h2>${t('about.storyTitle')}</h2>
          <p>${t('about.storyP1')}</p>
          <p>${t('about.storyP2')}</p>
        </div>

        <div class="features-grid">
          <div class="feature-card">
            <h3>🛡️ ${t('about.feat1Title')}</h3>
            <p>${t('about.feat1Desc')}</p>
          </div>
          <div class="feature-card">
            <h3>🔧 ${t('about.feat2Title')}</h3>
            <p>${t('about.feat2Desc')}</p>
          </div>
          <div class="feature-card">
            <h3>🎓 ${t('about.feat3Title')}</h3>
            <p>${t('about.feat3Desc')}</p>
          </div>
          <div class="feature-card">
            <h3>⚙️ ${t('about.feat4Title')}</h3>
            <p>${t('about.feat4Desc')}</p>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderContact() {
  const isAr = state.lang === 'ar';
  const address = isAr ? COMPANY_INFO.addressAr : COMPANY_INFO.addressEn;

  return `
    <section class="page-section">
      <div class="container">
        <div class="page-header">
          <h1 class="page-title">${t('contact.pageTitle')}</h1>
          <p class="page-subtitle">${t('contact.pageSub')}</p>
        </div>

        <div class="contact-layout">
          <div class="contact-info-card">
            <div class="contact-block">
              <h3>📍 ${t('contact.addressTitle')}</h3>
              <p class="address-text">${address}</p>
              <a href="${COMPANY_INFO.mapsUrl}" target="_blank" rel="noopener" class="btn btn-primary">
                ${t('contact.openMaps')}
              </a>
            </div>

            <div class="contact-block">
              <h3>📞 ${t('contact.phonesTitle')}</h3>
              <div class="phones-grid">
                ${COMPANY_INFO.phones.map((p) => {
                  if (p.isPrimaryWhatsapp) {
                    return `
                      <a href="${buildWhatsappUrl(t('whatsappMessages.general'))}" target="_blank" rel="noopener" class="phone-pill primary-wa" dir="ltr">
                        <span>${p.number}</span>
                        <span class="wa-badge">${t('contact.primaryWaBadge')}</span>
                      </a>
                    `;
                  }
                  return `
                    <a href="tel:${p.number}" class="phone-pill" dir="ltr">
                      <span>${p.number}</span>
                      <span>📲</span>
                    </a>
                  `;
                }).join('')}
              </div>
            </div>
          </div>

          <div class="contact-form-card">
            <h2 style="margin-bottom: 1.25rem; font-size: 1.35rem;">${t('contact.formTitle')}</h2>
            <form id="contact-form">
              <div class="form-group">
                <label for="cf-name">${t('contact.nameLabel')}</label>
                <input id="cf-name" type="text" class="form-control" required placeholder="${t('contact.namePlaceholder')}" />
              </div>
              <div class="form-group">
                <label for="cf-phone">${t('contact.phoneLabel')}</label>
                <input id="cf-phone" type="tel" class="form-control" required placeholder="${t('contact.phonePlaceholder')}" dir="ltr" />
              </div>
              <div class="form-group">
                <label for="cf-machine">${t('contact.machineLabel')}</label>
                <input id="cf-machine" type="text" class="form-control" placeholder="${t('contact.machinePlaceholder')}" />
              </div>
              <div class="form-group">
                <label for="cf-msg">${t('contact.messageLabel')}</label>
                <textarea id="cf-msg" class="form-control" required placeholder="${t('contact.messagePlaceholder')}"></textarea>
              </div>
              <button type="submit" class="btn btn-whatsapp btn-full">
                ${t('contact.submitBtn')}
              </button>
              <div id="form-feedback" class="form-feedback">${t('contact.formSuccess')}</div>
            </form>
          </div>
        </div>
      </div>
    </section>
  `;
}

function render() {
  applyLanguage();
  applyTheme();
  updateActiveNav();

  switch (state.route) {
    case 'machines':
      appRoot.innerHTML = renderMachines();
      break;
    case 'parts':
      appRoot.innerHTML = renderParts();
      break;
    case 'about':
      appRoot.innerHTML = renderAbout();
      break;
    case 'contact':
      appRoot.innerHTML = renderContact();
      break;
    case 'home':
    default:
      appRoot.innerHTML = renderHome();
      break;
  }

  bindViewEvents();
}

function bindViewEvents() {
  document.querySelectorAll('[data-machine-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.machineFilter = btn.getAttribute('data-machine-filter');
      render();
    });
  });

  document.querySelectorAll('[data-part-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.partFilter = btn.getAttribute('data-part-filter');
      render();
    });
  });

  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('cf-name').value.trim();
      const phone = document.getElementById('cf-phone').value.trim();
      const machine = document.getElementById('cf-machine').value.trim();
      const msg = document.getElementById('cf-msg').value.trim();

      const fullText = [
        `Dragon Laser Inquiry`,
        `Name: ${name}`,
        `Phone: ${phone}`,
        machine ? `Interest: ${machine}` : '',
        `Details: ${msg}`
      ].filter(Boolean).join('\n');

      const feedback = document.getElementById('form-feedback');
      feedback.classList.add('visible');
      window.open(buildWhatsappUrl(fullText), '_blank', 'noopener');
    });
  }
}

function navigateTo(route) {
  if (!VALID_ROUTES.includes(route)) route = 'home';
  state.route = route;
  if (window.location.hash !== `#${route}`) {
    window.location.hash = `#${route}`;
  }
  mainNav.classList.remove('open');
  menuToggleBtn.setAttribute('aria-expanded', 'false');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  render();
}

// Global event listeners
document.addEventListener('click', (e) => {
  const routeEl = e.target.closest('[data-route]');
  if (routeEl) {
    e.preventDefault();
    navigateTo(routeEl.getAttribute('data-route'));
  }
});

window.addEventListener('hashchange', () => {
  const nextRoute = (window.location.hash || '#home').replace('#', '');
  if (VALID_ROUTES.includes(nextRoute) && nextRoute !== state.route) {
    state.route = nextRoute;
    render();
  }
});

themeToggleBtn.addEventListener('click', () => {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('dl_theme', state.theme);
  applyTheme();
});

langToggleBtn.addEventListener('click', () => {
  state.lang = state.lang === 'ar' ? 'en' : 'ar';
  localStorage.setItem('dl_lang', state.lang);
  render();
});

menuToggleBtn.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggleBtn.setAttribute('aria-expanded', String(isOpen));
});

render();
