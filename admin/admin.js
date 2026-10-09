(() => {
  const tabs = [...document.querySelectorAll('[data-platform]')];
  const forms = [...document.querySelectorAll('[data-form-platform]')];
  const activate = key => {
    tabs.forEach(el => { const selected = el.dataset.platform === key; el.classList.toggle('active', selected); el.setAttribute('aria-selected', String(selected)); });
    forms.forEach(el => { el.hidden = el.dataset.formPlatform !== key; });
    try {sessionStorage.setItem('jiuliu-admin-platform', key);} catch (_) {}
  };
  if (tabs.length) {
    tabs.forEach(t => t.addEventListener('click', () => activate(t.dataset.platform)));
    let preferred = 'windows';
    try { preferred = sessionStorage.getItem('jiuliu-admin-platform') || preferred; } catch (_) {}
    activate(tabs.some(t => t.dataset.platform === preferred) ? preferred : tabs[0].dataset.platform);
  }
  document.querySelectorAll('form[data-confirm]').forEach(form => form.addEventListener('submit', ev => { if (!confirm(form.dataset.confirm)) ev.preventDefault(); }));
})();
