(() => {
  const root = document.documentElement;
  const toggle = document.getElementById('theme-toggle');
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  function setTheme(value) {
    root.dataset.theme = value;
    const dark = value === 'dark';
    toggle.querySelector('span').textContent = dark ? '☀' : '☾';
    toggle.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    toggle.title = toggle.getAttribute('aria-label');
    if (themeMeta) themeMeta.content = dark ? '#111318' : '#ffffff';
    try { localStorage.setItem('sr-theme-v2', value); } catch {}
  }
  setTheme(root.dataset.theme === 'dark' ? 'dark' : 'light');
  toggle.addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));
  const menu = document.getElementById('menu-toggle');
  const nav = document.getElementById('site-nav');
  function setMenu(open) {
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); } });
  document.addEventListener('click', e => { if (!e.target.closest('.site-header')) setMenu(false); });
  const sections = [...document.querySelectorAll('main section[id]')];
  const links = [...nav.querySelectorAll('a')];
  function activeSection() {
    let id = 'home';
    const boundary = document.querySelector('.site-header').offsetHeight + 105;
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= boundary) id = section.id;
    }
    if (window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 5) id = 'contact';
    links.forEach(link => {
      const active = link.hash === '#' + id;
      link.classList.toggle('current', active);
      if (active) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current');
    });
  }
  let pending = false;
  window.addEventListener('scroll', () => {
    if (!pending) {
      pending = true;
      requestAnimationFrame(() => { activeSection(); pending = false; });
    }
  }, {passive: true});
  window.addEventListener('resize', activeSection);
  window.addEventListener('load', activeSection);
  document.querySelectorAll('details').forEach(detail => detail.addEventListener('toggle', activeSection));
  activeSection();
  document.getElementById('year').textContent = new Date().getFullYear();
})();
