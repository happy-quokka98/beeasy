// BEEASY — site interactions
(() => {
  const body = document.body;
  const header = document.querySelector('.header');

  // Mobile menu
  const burger = document.querySelector('.burger');
  burger?.addEventListener('click', () => {
    if (!body.classList.contains('menu-open')) {
      // Start the menu panel right under the header, wherever it currently sits
      document.documentElement.style.setProperty('--nav-top', Math.round(header.getBoundingClientRect().bottom) + 'px');
    }
    const open = body.classList.toggle('menu-open');
    burger.setAttribute('aria-expanded', open);
  });

  // Dropdowns (click for touch / keyboard, hover handled in CSS)
  document.querySelectorAll('.has-dropdown > .nav__toggle').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const li = btn.parentElement;
      const open = !li.classList.contains('open');
      document.querySelectorAll('.has-dropdown.open').forEach(x => x !== li && x.classList.remove('open'));
      li.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', open);
    });
  });
  document.addEventListener('click', () => document.querySelectorAll('.has-dropdown.open').forEach(x => x.classList.remove('open')));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.has-dropdown.open').forEach(x => x.classList.remove('open'));
      body.classList.remove('menu-open');
    }
  });

  // Mark current page
  const here = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav a[href]').forEach(a => {
    if (a.getAttribute('href') === here) a.setAttribute('aria-current', 'page');
  });

  // Header shadow + back-to-top
  const toTop = document.querySelector('.to-top');
  const onScroll = () => {
    const y = window.scrollY;
    header?.classList.toggle('scrolled', y > 10);
    toTop?.classList.toggle('show', y > 600);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  toTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Reveal on scroll
  const io = 'IntersectionObserver' in window && new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach(el => io ? io.observe(el) : el.classList.add('in'));

  // Animated counters
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = +el.dataset.count, suffix = el.dataset.suffix || '';
    const run = () => {
      const t0 = performance.now(), dur = 1400;
      const step = t => {
        const p = Math.min(Math.max((t - t0) / dur, 0), 1);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + suffix;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    if (!io) return run();
    new IntersectionObserver((en, o) => { if (en[0].isIntersecting) { run(); o.disconnect(); } }).observe(el);
  });

  // Forms: no backend yet, so open the visitor's mail app with the message filled in
  document.querySelectorAll('form[data-mailto]').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      const subject = form.dataset.subject || 'Website enquiry';
      const lines = [...data.entries()].map(([k, v]) => `${k}: ${v}`).join('\n');
      window.location.href = `mailto:${form.dataset.mailto}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines)}`;
      form.classList.add('sent');
      form.reset();
    });
  });

  // Year
  document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
})();
