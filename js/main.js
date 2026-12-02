(function () {
  const root = document.documentElement;

  // ---------- Dark mode ----------
  document.getElementById('theme-toggle').addEventListener('click', () => {
    const dark = root.classList.toggle('dark');
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  });

  // ---------- Language (EN / KO) ----------
  const langBtn = document.getElementById('lang-toggle');
  const translatable = document.querySelectorAll('[data-en][data-ko]');
  let lang = localStorage.getItem('lang') ||
    ((navigator.language || '').toLowerCase().startsWith('ko') ? 'ko' : 'en');

  function applyLang() {
    root.lang = lang;
    translatable.forEach((el) => { el.textContent = el.dataset[lang]; });
    langBtn.textContent = lang === 'en' ? 'KO' : 'EN';
  }
  langBtn.addEventListener('click', () => {
    lang = lang === 'en' ? 'ko' : 'en';
    localStorage.setItem('lang', lang);
    applyLang();
  });
  applyLang();

  // ---------- Mobile menu ----------
  const menuBtn = document.getElementById('menu-toggle');
  const menu = document.getElementById('mobile-menu');
  menuBtn.addEventListener('click', () => {
    const open = menu.classList.toggle('hidden') === false;
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  menu.querySelectorAll('a').forEach((a) =>
    a.addEventListener('click', () => {
      menu.classList.add('hidden');
      menuBtn.setAttribute('aria-expanded', 'false');
    })
  );

  // ---------- Count-up ----------
  function countUp(el) {
    const target = +el.dataset.target;
    const duration = 1200;
    const start = performance.now();
    (function tick(now) {
      const p = Math.min((now - start) / duration, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    })(start);
  }

  // ---------- Scroll reveal ----------
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');
      entry.target.querySelectorAll('.count').forEach(countUp);
      io.unobserve(entry.target);
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
})();
