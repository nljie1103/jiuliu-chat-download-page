(() => {
  document.querySelectorAll('[data-shot]').forEach((box) => {
    const img = box.querySelector('img');
    if (!img) return;
    const show = () => box.classList.add('has-image');
    const hide = () => { box.classList.remove('has-image'); img.classList.add('is-missing'); };
    if (img.complete) {
      if (img.naturalWidth > 0) show(); else hide();
    }
    img.addEventListener('load', show);
    img.addEventListener('error', hide);
  });

  const sections = [...document.querySelectorAll('main section[id]')];
  const links = [...document.querySelectorAll('.nav-links a')];
  const activate = () => {
    let current = 'top';
    for (const section of sections) {
      if (window.scrollY + 160 >= section.offsetTop) current = section.id;
    }
    links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${current}` || (current === 'top' && a.getAttribute('href') === '#top')));
  };
  window.addEventListener('scroll', activate, { passive: true });
  activate();
})();
