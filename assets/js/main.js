(() => {
  // ---------- screenshot carousels ----------
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.querySelectorAll('[data-carousel]').forEach((carousel) => {
    const slides = [...carousel.querySelectorAll('.carousel-slide')];
    const dotsWrap = carousel.querySelector('.carousel-dots');
    const prev = carousel.querySelector('.carousel-arrow.prev');
    const next = carousel.querySelector('.carousel-arrow.next');
    let validSlides = [];
    let index = 0;
    let timer = null;
    let initialized = false;

    const finalize = () => {
      if (initialized) return;
      const pending = slides.some((slide) => slide.dataset.state === 'pending');
      if (pending) return;
      initialized = true;
      validSlides = slides.filter((slide) => slide.dataset.state === 'ok');
      if (!validSlides.length) return;

      carousel.classList.add('has-images');
      if (validSlides.length === 1) carousel.classList.add('single');
      dotsWrap.innerHTML = '';
      validSlides.forEach((_, i) => {
        const dot = document.createElement('button');
        dot.className = 'carousel-dot';
        dot.type = 'button';
        dot.setAttribute('aria-label', `查看第 ${i + 1} 张截图`);
        dot.addEventListener('click', () => go(i, true));
        dotsWrap.appendChild(dot);
      });
      go(0, false);
      start();
    };

    const go = (nextIndex, manual = false) => {
      if (!validSlides.length) return;
      index = (nextIndex + validSlides.length) % validSlides.length;
      validSlides.forEach((slide, i) => slide.classList.toggle('is-active', i === index));
      [...dotsWrap.children].forEach((dot, i) => dot.classList.toggle('is-active', i === index));
      if (manual) restart();
    };

    const stop = () => { if (timer) clearInterval(timer); timer = null; };
    const start = () => {
      stop();
      if (reduceMotion || validSlides.length < 2) return;
      const delay = Number(carousel.dataset.autoplay || 6000);
      timer = setInterval(() => go(index + 1), delay);
    };
    const restart = () => { stop(); start(); };

    prev?.addEventListener('click', () => go(index - 1, true));
    next?.addEventListener('click', () => go(index + 1, true));
    carousel.addEventListener('mouseenter', stop);
    carousel.addEventListener('mouseleave', start);

    // basic swipe support
    let startX = null;
    carousel.addEventListener('pointerdown', (e) => { startX = e.clientX; });
    carousel.addEventListener('pointerup', (e) => {
      if (startX == null || validSlides.length < 2) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 45) go(index + (dx < 0 ? 1 : -1), true);
      startX = null;
    });

    slides.forEach((slide) => {
      slide.dataset.state = 'pending';
      const img = slide.querySelector('img');
      if (!img) { slide.dataset.state = 'bad'; finalize(); return; }
      const success = () => { slide.dataset.state = 'ok'; finalize(); };
      const failure = () => { slide.dataset.state = 'bad'; slide.classList.add('is-invalid'); finalize(); };
      if (img.complete) {
        img.naturalWidth > 0 ? success() : failure();
      } else {
        img.addEventListener('load', success, { once: true });
        img.addEventListener('error', failure, { once: true });
      }
    });
  });

  // ---------- active nav ----------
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

  // ---------- subtle particle field ----------
  const canvas = document.getElementById('particle-canvas');
  if (!canvas || reduceMotion) return;
  const ctx = canvas.getContext('2d', { alpha: true });
  const DPR = Math.min(window.devicePixelRatio || 1, 2);
  let width = 0, height = 0, particles = [];

  const resize = () => {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * DPR);
    canvas.height = Math.round(height * DPR);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    const count = Math.max(26, Math.min(62, Math.floor(width / 24)));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - .5) * .12,
      vy: (Math.random() - .5) * .10,
      r: .6 + Math.random() * 1.4,
      a: .16 + Math.random() * .34
    }));
  };

  const draw = () => {
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx; p.y += p.vy;
      if (p.x < -10) p.x = width + 10; if (p.x > width + 10) p.x = -10;
      if (p.y < -10) p.y = height + 10; if (p.y > height + 10) p.y = -10;
      const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
      g.addColorStop(0, `rgba(190,205,255,${p.a})`);
      g.addColorStop(.55, `rgba(117,137,255,${p.a * .33})`);
      g.addColorStop(1, 'rgba(80,120,255,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 4, 0, Math.PI * 2); ctx.fill();
    }

    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const a = particles[i], b = particles[j];
        const dx = a.x - b.x, dy = a.y - b.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 125 * 125) {
          const alpha = (1 - Math.sqrt(d2) / 125) * .07;
          ctx.strokeStyle = `rgba(126,154,255,${alpha})`;
          ctx.lineWidth = .6;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  };

  window.addEventListener('resize', resize, { passive: true });
  resize();
  draw();
})();
