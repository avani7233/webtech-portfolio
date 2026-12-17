/* ==========================================================================
   Avani Timmanagoudar - Web Tech Portfolio Interactivity
   ========================================================================== */

(function () {
  const SITE_PAGES = [
    {
      title: 'Home',
      url: 'index.html',
      keywords: 'avani timmanagoudar roll no 109 usn 01fe25bcs012 division a web tech portfolio cta full stack',
      desc: 'Main portfolio landing page for Avani Timmanagoudar (Roll No: 109, USN: 01fe25bcs012, Division: A).'
    },
    {
      title: 'About Me',
      url: 'about-me.html',
      keywords: 'about me avani timmanagoudar 01fe25bcs012 roll 109 division a cse department bio sql git',
      desc: 'Academic details, Roll No 109, USN 01fe25bcs012, Division A, and full-stack background.'
    },
    {
      title: 'Learning',
      url: 'learning.html',
      keywords: 'learning technologies responsive web design react node express sql',
      desc: 'Overview of core web technologies learnt during the Web Technology course.'
    },
    {
      title: 'Learning — HTML',
      url: 'learning/html.html',
      keywords: 'html structure attributes lists forms links images travel blog',
      desc: 'HTML fundamentals and Travel Blog showcase.'
    },
    {
      title: 'Learning — CSS',
      url: 'learning/css.html',
      keywords: 'css inline internal external colors fonts border margin styles.css',
      desc: 'CSS styling techniques and Travel Blog stylesheet.'
    },
    {
      title: 'Learning — JavaScript',
      url: 'learning/javascript.html',
      keywords: 'javascript js variables datatypes functions loops conditionals dom airline reservation system',
      desc: 'JavaScript core concepts and Airline Reservation System project.'
    },
    {
      title: 'Learning — Node.js',
      url: 'learning/node-js.html',
      keywords: 'nodejs node express mysql movie management crud api fs http path events',
      desc: 'Node.js architecture, core modules, and Movie Management REST API.'
    },
    {
      title: 'Learning — React.js',
      url: 'learning/react-js.html',
      keywords: 'reactjs react components jsx state props hooks virtual dom online pizza order',
      desc: 'React.js concepts and Online Pizza Order application showcase.'
    },
    {
      title: 'Assignments',
      url: 'assignments.html',
      keywords: 'assignments evaluation 1 eval 2 travel package booking apartment maintenance management',
      desc: 'Course assignments overview linking to Evaluation 1 and Eval 2.'
    },
    {
      title: 'Assignments — Evaluation 1',
      url: 'assignments/evaluation-1.html',
      keywords: 'evaluation 1 online travel package booking portal html css javascript basic standard 5000 8000',
      desc: 'Online Travel Package Booking Portal using HTML, CSS, and JavaScript.'
    },
    {
      title: 'Assignments — Eval 2',
      url: 'assignments/eval-2.html',
      keywords: 'eval 2 odd numbers apartment maintenance management node.js express mysql login complaint payment',
      desc: 'Odd Numbers: Apartment Maintenance Management Application using Node.js.'
    },
    {
      title: 'Skills',
      url: 'skills.html',
      keywords: 'skills html css javascript node express react sql',
      desc: 'Technical skill summary across frontend and backend web development.'
    },
    {
      title: 'Projects',
      url: 'projects.html',
      keywords: 'projects result analysis using react block diagram modules registration login admin report alerts',
      desc: 'Major Web Development Project: Result Analysis using React (8 modules & architecture).'
    },
    {
      title: 'Contact',
      url: 'contact.html',
      keywords: 'contact email avani timmanagoudar 01fe25bcs012 roll no 109 division a',
      desc: 'Contact information and email link for Avani Timmanagoudar.'
    }
  ];

  // Determine root prefix for pages inside /learning/
  const rootPrefix = window.PORTFOLIO_ROOT || '';

  // Sticky header scroll behavior
  const header = document.querySelector('.site-header');
  if (header) {
    const updateScroll = () => {
      if (window.scrollY > 24) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    };
    window.addEventListener('scroll', updateScroll, { passive: true });
    updateScroll();
  }

  // Dropdown toggle (click support for touch / keyboard)
  const dropdownToggles = document.querySelectorAll('.dropdown-toggle');
  dropdownToggles.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const parent = btn.closest('.nav-item');
      const isOpen = parent.classList.contains('open');
      document.querySelectorAll('.nav-item.open').forEach((el) => el.classList.remove('open'));
      if (!isOpen) parent.classList.add('open');
    });
  });

  document.addEventListener('click', () => {
    document.querySelectorAll('.nav-item.open').forEach((el) => el.classList.remove('open'));
  });

  // Mobile menu toggle
  const mobileBtn = document.querySelector('.mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');
  if (mobileBtn && navLinks) {
    mobileBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      navLinks.classList.toggle('mobile-open');
    });
  }

  // Search Modal
  const searchBtn = document.querySelector('.search-btn');
  if (searchBtn) {
    const overlay = document.createElement('div');
    overlay.className = 'search-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-label', 'Search portfolio');
    overlay.innerHTML = `
      <div class="search-modal">
        <div class="search-input-wrap">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#64748b" stroke-width="2">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <input type="search" id="portfolio-search-input" placeholder="Search portfolio pages, projects, skills, Roll No, USN..." />
          <button type="button" class="search-close-btn" aria-label="Close search">&times;</button>
        </div>
        <ul class="search-results" id="portfolio-search-results"></ul>
      </div>
    `;
    document.body.appendChild(overlay);

    const input = overlay.querySelector('#portfolio-search-input');
    const resultsList = overlay.querySelector('#portfolio-search-results');
    const closeBtn = overlay.querySelector('.search-close-btn');

    const renderResults = (query) => {
      const q = query.trim().toLowerCase();
      const matches = q
        ? SITE_PAGES.filter(
            (p) =>
              p.title.toLowerCase().includes(q) ||
              p.keywords.toLowerCase().includes(q) ||
              p.desc.toLowerCase().includes(q)
          )
        : SITE_PAGES;

      if (!matches.length) {
        resultsList.innerHTML =
          '<li style="padding:14px 18px;color:#64748b;font-size:0.9rem;">No matching pages found.</li>';
        return;
      }

      resultsList.innerHTML = matches
        .map(
          (p) => `
          <li>
            <a href="${rootPrefix}${p.url}">
              <div class="search-result-title">${p.title}</div>
              <div class="search-result-desc">${p.desc}</div>
            </a>
          </li>
        `
        )
        .join('');
    };

    const openSearch = () => {
      overlay.classList.add('open');
      renderResults('');
      setTimeout(() => input.focus(), 50);
    };

    const closeSearch = () => overlay.classList.remove('open');

    searchBtn.addEventListener('click', openSearch);
    closeBtn.addEventListener('click', closeSearch);
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeSearch();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeSearch();
    });
    input.addEventListener('input', (e) => renderResults(e.target.value));
  }

  // Copy code buttons
  document.querySelectorAll('.copy-code-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const pre = btn.closest('.code-card').querySelector('pre');
      if (!pre) return;
      navigator.clipboard.writeText(pre.innerText).then(() => {
        const orig = btn.textContent;
        btn.textContent = 'Copied!';
        setTimeout(() => {
          btn.textContent = orig;
        }, 1500);
      });
    });
  });

  // Bottom-left info FAB
  const infoFab = document.querySelector('.site-info-fab');
  if (infoFab) {
    const btn = infoFab.querySelector('.info-fab-btn');
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      infoFab.classList.toggle('open');
    });
    document.addEventListener('click', () => infoFab.classList.remove('open'));
  }
})();
