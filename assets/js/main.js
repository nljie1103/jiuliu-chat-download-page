(() => {
  const THEME_KEY = 'jiuliu-theme';
  const LANG_KEY = 'jiuliu-lang';
  const root = document.documentElement;
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  const themeToggle = document.getElementById('theme-toggle');
  const langToggle = document.getElementById('lang-toggle');
  const langLabel = document.getElementById('lang-label');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const messages = {
    'zh-CN': {
      'meta.title': '九流 Chat · 自由表达，私密连接',
      'meta.description': '九流 Chat 官方下载页。自由表达，私密连接。Windows、Android 客户端下载。',
      'brand.name': '九流 Chat', 'brand.sub': 'PRIVATE MESSENGER', 'brand.homeAria': '九流 Chat 首页',
      'nav.aria': '主导航', 'nav.home': '首页', 'nav.product': '产品', 'nav.interface': '界面', 'nav.download': '下载', 'nav.about': '关于', 'nav.downloadClient': '下载客户端',
      'theme.toLight': '切换到白天模式', 'theme.toDark': '切换到夜晚模式', 'lang.switch': '切换到 English',
      'hero.eyebrow': 'OPEN · PRIVATE · SELF-HOSTED', 'hero.title1': '自由表达，', 'hero.title2': '私密连接。',
      'hero.lead': '属于你和朋友的私人聊天空间。想说就说，数据由自己掌控；Windows 与 Android 客户端通过统一 Gateway 接入自己的服务器。',
      'download.windows': 'Windows 下载', 'download.exe': 'EXE 安装包', 'download.android': 'Android 下载', 'download.apk': 'APK 安装包',
      'hero.currentClient': '当前客户端', 'hero.privateDeploy': '私有部署', 'hero.production': '正式环境', 'hero.serverOnline': '私有服务器在线',
      'trust.aria': '产品特征', 'trust.open': '开放表达', 'trust.server': '自己的服务器', 'trust.devices': 'Windows / Android', 'trust.gateway': 'Gateway 统一入口',
      'feature1.title': '服务器在你手里，<br>聊天也更可控。',
      'feature1.desc': '不做公共聊天广场。九流 Chat 更适合朋友、小团队或私人环境：客户端只连接你配置的服务端，数据路径清楚，部署边界也清楚。',
      'feature1.p1': '自托管', 'feature1.p2': '独立账号体系', 'feature1.p3': '统一 API 入口',
      'feature2.title': '桌面和手机，<br>保持同一套体验。',
      'feature2.desc': 'Windows 负责长时间聊天与文件处理，Android 负责随身使用。官网只展示真正存在的客户端，不为尚未发布的平台堆一排灰色卡片。',
      'feature2.link': '查看可下载版本',
      'feature3.title': '界面本身，<br>就是官网最好的视觉素材。',
      'feature3.desc': '真实截图会成为页面主要的色彩来源。轮播切换不同界面，同时保留轻微环境光，让产品自己成为视觉主体。',
      'placeholder.heroTitle': '这里放九流 Chat 真实主界面截图', 'placeholder.heroDesc': '最多 3 张，建议 16:10 / 16:9 横图',
      'placeholder.chatTitle': '预留：聊天 / 群聊 / 联系人', 'placeholder.chatDesc': '同一个位置可轮播展示多张桌面端界面',
      'placeholder.mobileTitle': '预留：Android 客户端', 'placeholder.mobileDesc': '最多 3 张，建议 9:19.5 手机竖屏截图',
      'placeholder.detailTitle': '预留：设置 / 文件 / 好友等界面', 'placeholder.detailDesc': '这里适合展示第二组横向软件截图',
      'download.title': '选择你的客户端', 'download.desc': '直接下载，不绕到复杂的发布页面。正式上线后可在这里补充版本号、文件大小和更新日期。',
      'download.windowsClient': 'Windows 客户端', 'download.windowsDesc': '推荐 · 适用于日常桌面使用', 'download.exeButton': '下载 EXE', 'download.msiButton': '下载 MSI',
      'download.androidClient': 'Android 客户端', 'download.androidDesc': 'APK · 手机端安装包', 'download.apkButton': '下载 APK',
      'download.more': '更多平台', 'download.moreDesc': 'macOS、Linux、iOS 等平台待后续确认后再展示下载入口。',
      'about.title': '开放表达，私密连接，<br>把聊天留在自己的圈子里。',
      'about.desc': '客户端通过 <strong>chat-api.jiuliu.org</strong> 接入 Gateway，官网与管理后台使用独立域名。公网只暴露需要的 Web 入口，数据库与基础组件留在服务器内部。',
      'footer.text': '九流 Chat 私有聊天客户端下载站',
      'carousel.prev': '上一张', 'carousel.next': '下一张', 'carousel.switch': '截图切换', 'carousel.view': '查看第 {n} 张截图',
      'alt.hero1': '九流 Chat Windows 主界面截图 1', 'alt.hero2': '九流 Chat Windows 主界面截图 2', 'alt.hero3': '九流 Chat Windows 主界面截图 3',
      'alt.chat1': '九流 Chat 聊天界面截图 1', 'alt.chat2': '九流 Chat 聊天界面截图 2', 'alt.chat3': '九流 Chat 聊天界面截图 3',
      'alt.mobile1': '九流 Chat Android 客户端截图 1', 'alt.mobile2': '九流 Chat Android 客户端截图 2', 'alt.mobile3': '九流 Chat Android 客户端截图 3',
      'alt.detail1': '九流 Chat 细节页面截图 1', 'alt.detail2': '九流 Chat 细节页面截图 2', 'alt.detail3': '九流 Chat 细节页面截图 3'
    },
    en: {
      'meta.title': 'JiuLiu Chat · Speak freely. Stay private.',
      'meta.description': 'Official JiuLiu Chat download page. Speak freely. Stay private. Download for Windows and Android.',
      'brand.name': 'JiuLiu Chat', 'brand.sub': 'PRIVATE MESSENGER', 'brand.homeAria': 'JiuLiu Chat home',
      'nav.aria': 'Primary navigation', 'nav.home': 'Home', 'nav.product': 'Product', 'nav.interface': 'Screens', 'nav.download': 'Download', 'nav.about': 'About', 'nav.downloadClient': 'Download',
      'theme.toLight': 'Switch to light mode', 'theme.toDark': 'Switch to dark mode', 'lang.switch': '切换到中文',
      'hero.eyebrow': 'OPEN · PRIVATE · SELF-HOSTED', 'hero.title1': 'Speak freely.', 'hero.title2': 'Stay private.',
      'hero.lead': 'A private chat space for you and your friends. Say what you want, keep control of your data, and connect Windows and Android clients to your own server through one Gateway.',
      'download.windows': 'Windows', 'download.exe': 'EXE installer', 'download.android': 'Android', 'download.apk': 'APK package',
      'hero.currentClient': 'current client', 'hero.privateDeploy': 'private deployment', 'hero.production': 'production', 'hero.serverOnline': 'Private server online',
      'trust.aria': 'Product highlights', 'trust.open': 'Open expression', 'trust.server': 'Your own server', 'trust.devices': 'Windows / Android', 'trust.gateway': 'One Gateway',
      'feature1.title': 'Your server.<br>Your conversations.',
      'feature1.desc': 'JiuLiu Chat is not another public chat plaza. It is built for friends, small teams and private spaces: clients connect only to the server you configure, with clear data paths and deployment boundaries.',
      'feature1.p1': 'Self-hosted', 'feature1.p2': 'Independent accounts', 'feature1.p3': 'Unified API',
      'feature2.title': 'Desktop and mobile,<br>one consistent experience.',
      'feature2.desc': 'Use Windows for longer conversations and file handling, and Android when you are on the move. The site only shows clients that actually exist instead of filling the page with unavailable platforms.',
      'feature2.link': 'See available downloads',
      'feature3.title': 'The product itself<br>should lead the visuals.',
      'feature3.desc': 'Real screenshots provide the main color and character of the page. Carousels show different views while subtle ambient light keeps the product in focus.',
      'placeholder.heroTitle': 'Place real JiuLiu Chat screenshots here', 'placeholder.heroDesc': 'Up to 3 images · 16:10 or 16:9 recommended',
      'placeholder.chatTitle': 'Reserved: chats / groups / contacts', 'placeholder.chatDesc': 'Cycle through multiple desktop screens in one place',
      'placeholder.mobileTitle': 'Reserved: Android client', 'placeholder.mobileDesc': 'Up to 3 portrait screenshots · 9:19.5 recommended',
      'placeholder.detailTitle': 'Reserved: settings / files / contacts', 'placeholder.detailDesc': 'Use this carousel for a second set of desktop screenshots',
      'download.title': 'Choose your client', 'download.desc': 'Download directly without going through a complex release page. Version, file size and update date can be added here when the site goes live.',
      'download.windowsClient': 'Windows client', 'download.windowsDesc': 'Recommended · for everyday desktop use', 'download.exeButton': 'Download EXE', 'download.msiButton': 'Download MSI',
      'download.androidClient': 'Android client', 'download.androidDesc': 'APK · mobile package', 'download.apkButton': 'Download APK',
      'download.more': 'More platforms', 'download.moreDesc': 'macOS, Linux and iOS downloads can be added after those clients are confirmed.',
      'about.title': 'Open expression. Private connection.<br>Keep chat inside your own circle.',
      'about.desc': 'Clients connect to the Gateway through <strong>chat-api.jiuliu.org</strong>. The website and admin panel use separate domains, while databases and infrastructure stay behind the public Web edge.',
      'footer.text': 'Official JiuLiu Chat client download site',
      'carousel.prev': 'Previous image', 'carousel.next': 'Next image', 'carousel.switch': 'Screenshot selector', 'carousel.view': 'View screenshot {n}',
      'alt.hero1': 'JiuLiu Chat Windows main screen 1', 'alt.hero2': 'JiuLiu Chat Windows main screen 2', 'alt.hero3': 'JiuLiu Chat Windows main screen 3',
      'alt.chat1': 'JiuLiu Chat desktop chat screen 1', 'alt.chat2': 'JiuLiu Chat desktop chat screen 2', 'alt.chat3': 'JiuLiu Chat desktop chat screen 3',
      'alt.mobile1': 'JiuLiu Chat Android screen 1', 'alt.mobile2': 'JiuLiu Chat Android screen 2', 'alt.mobile3': 'JiuLiu Chat Android screen 3',
      'alt.detail1': 'JiuLiu Chat detail screen 1', 'alt.detail2': 'JiuLiu Chat detail screen 2', 'alt.detail3': 'JiuLiu Chat detail screen 3'
    }
  };

  const getCurrentLang = () => root.dataset.lang === 'en' ? 'en' : 'zh-CN';
  const t = (key) => messages[getCurrentLang()][key] ?? messages['zh-CN'][key] ?? key;

  const applyTheme = (theme, { persist = false } = {}) => {
    root.dataset.theme = theme;
    if (persist) localStorage.setItem(THEME_KEY, theme);
    if (themeMeta) themeMeta.setAttribute('content', theme === 'light' ? '#eef3fb' : '#10162b');
    if (themeToggle) {
      const nextLabel = theme === 'light' ? t('theme.toDark') : t('theme.toLight');
      themeToggle.setAttribute('aria-label', nextLabel);
      themeToggle.title = nextLabel;
    }
  };

  const applyLanguage = (lang, { persist = false } = {}) => {
    lang = lang === 'en' ? 'en' : 'zh-CN';
    root.dataset.lang = lang;
    root.lang = lang;
    if (persist) localStorage.setItem(LANG_KEY, lang);

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const value = messages[lang][el.dataset.i18n];
      if (value == null) return;
      if (value.includes('<br>') || value.includes('<strong>')) el.innerHTML = value;
      else el.textContent = value;
    });
    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const value = messages[lang][el.dataset.i18nAria];
      if (value != null) el.setAttribute('aria-label', value);
    });
    document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
      const value = messages[lang][el.dataset.i18nAlt];
      if (value != null) el.alt = value;
    });

    document.title = messages[lang]['meta.title'];
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', messages[lang]['meta.description']);
    if (langLabel) langLabel.textContent = lang === 'zh-CN' ? '中文' : 'EN';
    if (langToggle) {
      langToggle.setAttribute('aria-label', messages[lang]['lang.switch']);
      langToggle.title = messages[lang]['lang.switch'];
    }
    applyTheme(root.dataset.theme || 'dark');
    updateCarouselDotLabels();
  };

  themeToggle?.addEventListener('click', () => {
    applyTheme(root.dataset.theme === 'light' ? 'dark' : 'light', { persist: true });
  });
  langToggle?.addEventListener('click', () => {
    applyLanguage(getCurrentLang() === 'zh-CN' ? 'en' : 'zh-CN', { persist: true });
  });

  // If the user never chose a theme manually, follow local device time while the page remains open.
  const refreshAutoTheme = () => {
    if (localStorage.getItem(THEME_KEY)) return;
    const hour = new Date().getHours();
    applyTheme(hour >= 7 && hour < 19 ? 'light' : 'dark');
  };
  setInterval(refreshAutoTheme, 60 * 1000);

  // ---------- screenshot carousels ----------
  const carouselStates = [];

  document.querySelectorAll('[data-carousel]').forEach((carousel) => {
    const slides = [...carousel.querySelectorAll('.carousel-slide')];
    const dotsWrap = carousel.querySelector('.carousel-dots');
    const prev = carousel.querySelector('.carousel-arrow.prev');
    const next = carousel.querySelector('.carousel-arrow.next');
    let validSlides = [];
    let index = 0;
    let timer = null;
    let initialized = false;

    const updateDots = () => {
      [...dotsWrap.children].forEach((dot, i) => {
        dot.setAttribute('aria-label', t('carousel.view').replace('{n}', String(i + 1)));
      });
    };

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
        dot.addEventListener('click', () => go(i, true));
        dotsWrap.appendChild(dot);
      });
      updateDots();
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
      if (img.complete) img.naturalWidth > 0 ? success() : failure();
      else {
        img.addEventListener('load', success, { once: true });
        img.addEventListener('error', failure, { once: true });
      }
    });

    carouselStates.push({ updateDots });
  });

  function updateCarouselDotLabels() {
    carouselStates.forEach((state) => state.updateDots());
  }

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
  let particleLight = root.dataset.theme === 'light';
  const themeObserver = new MutationObserver(() => { particleLight = root.dataset.theme === 'light'; });
  themeObserver.observe(root, { attributes: true, attributeFilter: ['data-theme'] });

  if (canvas && !reduceMotion) {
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
        if (particleLight) {
          g.addColorStop(0, `rgba(84,104,166,${p.a * .55})`);
          g.addColorStop(.55, `rgba(110,107,190,${p.a * .20})`);
          g.addColorStop(1, 'rgba(90,120,180,0)');
        } else {
          g.addColorStop(0, `rgba(190,205,255,${p.a})`);
          g.addColorStop(.55, `rgba(117,137,255,${p.a * .33})`);
          g.addColorStop(1, 'rgba(80,120,255,0)');
        }
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 4, 0, Math.PI * 2); ctx.fill();
      }

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i], b = particles[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 125 * 125) {
            const alpha = (1 - Math.sqrt(d2) / 125) * (particleLight ? .045 : .07);
            ctx.strokeStyle = particleLight ? `rgba(77,91,151,${alpha})` : `rgba(126,154,255,${alpha})`;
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
  }

  applyLanguage(root.dataset.lang || 'zh-CN');
  refreshAutoTheme();
})();
