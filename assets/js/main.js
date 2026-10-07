(() => {
  const THEME_KEY = 'jiuliu-theme';
  const LANG_KEY = 'jiuliu-lang';
  const root = document.documentElement;
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  const themeToggle = document.getElementById('theme-toggle');
  const langToggle = document.getElementById('lang-toggle');
  const langLabel = document.getElementById('lang-label');
  document.querySelectorAll('[data-brand-logo]').forEach((img) => {
    const wrap = img.closest('.brand-logo-wrap');
    const markMissing = () => wrap?.classList.add('is-missing');
    if (img.complete && !img.naturalWidth) markMissing();
    else img.addEventListener('error', markMissing, { once: true });
  });
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const messages = {
    'zh-CN': {
      'meta.title': '九流 Chat · 自由表达，私密连接',
      'meta.description': '九流 Chat 官方下载页。自由表达，私密连接。Windows、Android 客户端下载。',
      'brand.name': '九流 Chat', 'brand.sub': 'PRIVATE MESSENGER', 'brand.homeAria': '九流 Chat 首页',
      'nav.aria': '主导航', 'nav.home': '首页', 'nav.product': '产品', 'nav.interface': '界面', 'nav.download': '下载', 'nav.about': '关于我们', 'nav.downloadClient': '下载客户端',
      'theme.toLight': '切换到白天模式', 'theme.toDark': '切换到夜晚模式', 'lang.switch': '切换到 English',
      'hero.eyebrow': 'OPEN · PRIVATE · SELF-HOSTED', 'hero.title1': '自由表达，', 'hero.title2': '私密连接。',
      'hero.lead': '属于你和朋友的私人聊天空间。想说就说，交流留在自己的圈子里；Windows 与 Android 客户端保持一致的聊天体验。',
      'download.windows': 'Windows 下载', 'download.exe': 'EXE 安装包', 'download.android': 'Android 下载', 'download.apk': 'APK 安装包',
      'hero.currentClient': '当前客户端', 'hero.privateDeploy': '私有部署', 'hero.production': '正式环境', 'hero.serverOnline': '私有服务器在线',
      'trust.aria': '产品特征', 'trust.open': '开放表达', 'trust.server': '私有空间', 'trust.devices': 'Windows / Android', 'trust.gateway': '简单连接',
      'feature1.title': '服务器在你手里，<br>聊天也更可控。',
      'feature1.desc': '不做公共聊天广场。九流 Chat 更适合朋友、小团队或私人环境，把聊天、联系人与日常交流留在更熟悉、更可控的范围里。',
      'feature1.p1': '私有部署', 'feature1.p2': '独立账号', 'feature1.p3': '多端连接',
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
      'homeAbout.title': '不是公共广场，<br>而是自己的聊天空间。',
      'homeAbout.desc': '九流 Chat 希望把开放表达、私人关系和自主选择放在一起：少一点公共流量的噪音，多一点朋友之间真正想说的话。',
      'homeAbout.aboutLink': '了解九流 Chat', 'homeAbout.privacyLink': '查看隐私政策',
      'footer.about': '关于我们', 'footer.privacy': '隐私政策', 'footer.copyright': '© 2026 九流 Chat. 保留所有权利。',

      'aboutPage.meta.title': '关于我们 · 九流 Chat', 'aboutPage.meta.description': '了解九流 Chat 的理念、定位与开源基础。',
      'aboutPage.eyebrow': 'ABOUT JIULIU CHAT', 'aboutPage.title': '让聊天回到朋友之间。',
      'aboutPage.lead': '九流 Chat 是一个面向朋友、小团队与私人社群的聊天项目。我们希望交流可以更自由、更少噪音，同时让用户更清楚自己在使用什么、和谁交流。',
      'aboutPage.storyTitle': '我们为什么做九流 Chat', 'aboutPage.story': '很多聊天产品围绕公共内容、推荐和流量建立。九流 Chat 选择相反的方向：把重点放在熟人关系、主动连接和日常聊天本身。它不试图成为另一个公共广场，而是希望成为一个安静、可控、属于自己圈子的空间。',
      'aboutPage.value1Title': '自由表达', 'aboutPage.value1Desc': '尊重不同观点与表达方式，减少公共流量和推荐机制对交流的塑形。',
      'aboutPage.value2Title': '私密连接', 'aboutPage.value2Desc': '优先服务朋友、小团队和受邀请成员，让关系本身比曝光量更重要。',
      'aboutPage.value3Title': '自主选择', 'aboutPage.value3Desc': '用户和运营者可以更清楚地决定账号、成员、客户端与服务的使用方式。',
      'aboutPage.boundaryTitle': '开放，但不是无边界', 'aboutPage.boundary': '开放表达不等于鼓励骚扰、滥用或违法行为。九流 Chat 尊重表达自由，也要求使用者遵守适用法律以及成员之间共同认可的规则。',
      'aboutPage.openSourceTitle': '开源基础', 'aboutPage.openSource': '九流 Chat 基于 HuLa 开源项目进行二次构建。HuLa 使用 Apache License 2.0 开源；原项目的版权与许可声明仍归其各自权利人所有。',
      'aboutPage.back': '返回下载页',
      'privacy.meta.title': '隐私政策 · 九流 Chat', 'privacy.meta.description': '九流 Chat 隐私政策。了解官网和聊天服务如何处理必要的信息。',
      'privacy.eyebrow': 'PRIVACY POLICY', 'privacy.title': '隐私政策', 'privacy.updated': '最后更新：2026 年 10 月 7 日',
      'privacy.intro': '九流 Chat 重视私人交流。本政策说明官方网页和九流 Chat 服务在提供功能时可能处理哪些信息、为什么处理，以及你可以如何管理自己的信息。',
      'privacy.scopeTitle': '1. 适用范围', 'privacy.scope': '本政策适用于九流 Chat 官方网站、官方客户端以及由我们运营的聊天服务。如果你使用的是其他人自行部署的九流 Chat 实例，其数据处理方式应以该实例运营者提供的说明为准。',
      'privacy.collectTitle': '2. 我们可能处理的信息', 'privacy.collect': '为了完成注册、登录、消息同步、文件传输和故障排查，服务可能处理账号信息、你主动提交的资料、聊天消息与附件，以及必要的设备、网络和运行日志信息。具体处理内容取决于你实际使用的功能。',
      'privacy.useTitle': '3. 信息如何被使用', 'privacy.use': '这些信息主要用于身份验证、消息投递与同步、文件服务、安全防护、故障排查和服务维护。我们不会把个人信息出售给广告商，也不会为了广告画像而主动分析你的聊天内容。',
      'privacy.siteTitle': '4. 官网与本地偏好', 'privacy.site': '官网下载页无需登录。当前网页仅使用浏览器 localStorage 保存你手动选择的深浅色模式和语言偏好；首次访问时会读取设备本地时间、浏览器语言和时区来决定默认显示。网页不会为了这些设置请求你的精确位置。',
      'privacy.messageTitle': '5. 关于聊天内容', 'privacy.message': '九流 Chat 的“私密”主要指私人部署、受控成员和更明确的数据边界。除非客户端明确标注某项功能已启用端到端加密，否则不应假设服务器无法处理消息内容。为了实现消息投递、历史记录、同步或附件功能，服务端可能需要处理或保存相关内容。',
      'privacy.shareTitle': '6. 信息共享', 'privacy.share': '除提供服务所必需的基础设施、邮件等服务商，或法律法规、司法和监管要求的情形外，我们不会主动向无关第三方提供你的个人信息。',
      'privacy.retentionTitle': '7. 保存与删除', 'privacy.retention': '信息仅在提供服务、保障安全或满足必要合规要求所需的期限内保存。账号、消息或文件的实际保留时间可能受服务配置影响；能够由用户删除的内容以客户端和服务端实际提供的功能为准。',
      'privacy.securityTitle': '8. 安全', 'privacy.security': '我们会采用合理的访问控制、传输保护、权限隔离和系统维护措施降低数据泄露、未授权访问和滥用风险。但任何网络服务都无法承诺绝对安全，请妥善保护账号、密码和设备。',
      'privacy.changesTitle': '9. 政策更新', 'privacy.changes': '如果功能、数据处理方式或法律要求发生明显变化，我们会更新本政策及其“最后更新”日期。重大变化将在适当位置进行提示。',
      'privacy.contactTitle': '10. 联系我们', 'privacy.contact': '如果你对隐私或数据处理有疑问，可以通过 chat@mail.jiuliu.org 联系我们。',
      'privacy.back': '返回下载页',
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
      'hero.lead': 'A private chat space for you and your friends. Speak freely, keep conversations inside your own circle, and enjoy a consistent experience across Windows and Android.',
      'download.windows': 'Windows', 'download.exe': 'EXE installer', 'download.android': 'Android', 'download.apk': 'APK package',
      'hero.currentClient': 'current client', 'hero.privateDeploy': 'private deployment', 'hero.production': 'production', 'hero.serverOnline': 'Private server online',
      'trust.aria': 'Product highlights', 'trust.open': 'Open expression', 'trust.server': 'Private space', 'trust.devices': 'Windows / Android', 'trust.gateway': 'Simple connection',
      'feature1.title': 'Your server.<br>Your conversations.',
      'feature1.desc': 'JiuLiu Chat is not another public chat plaza. It is designed for friends, small teams and private spaces, keeping chats, contacts and everyday conversations within a more familiar and controllable circle.',
      'feature1.p1': 'Private deployment', 'feature1.p2': 'Independent accounts', 'feature1.p3': 'Multi-device',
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
      'homeAbout.title': 'Not a public plaza.<br>Your own chat space.',
      'homeAbout.desc': 'JiuLiu Chat brings open expression, private relationships and personal choice together: less noise from public traffic, more of what friends actually want to say.',
      'homeAbout.aboutLink': 'About JiuLiu Chat', 'homeAbout.privacyLink': 'Privacy policy',
      'footer.about': 'About', 'footer.privacy': 'Privacy', 'footer.copyright': '© 2026 JiuLiu Chat. All rights reserved.',

      'aboutPage.meta.title': 'About · JiuLiu Chat', 'aboutPage.meta.description': 'Learn about JiuLiu Chat, its principles, positioning and open-source foundation.',
      'aboutPage.eyebrow': 'ABOUT JIULIU CHAT', 'aboutPage.title': 'Bring chat back to friends.',
      'aboutPage.lead': 'JiuLiu Chat is a messaging project for friends, small teams and private communities. We want conversations to feel freer and less noisy, while making it clearer what you are using and who you are talking with.',
      'aboutPage.storyTitle': 'Why JiuLiu Chat exists', 'aboutPage.story': 'Many messaging products are built around public content, recommendations and traffic. JiuLiu Chat takes the opposite direction: familiar relationships, intentional connections and everyday conversation come first. It is not trying to become another public plaza; it aims to be a quieter, more controllable space for your own circle.',
      'aboutPage.value1Title': 'Open expression', 'aboutPage.value1Desc': 'Respect different views and styles of expression, with less pressure from public traffic and recommendation systems.',
      'aboutPage.value2Title': 'Private connection', 'aboutPage.value2Desc': 'Prioritize friends, small teams and invited members, so relationships matter more than reach.',
      'aboutPage.value3Title': 'Personal choice', 'aboutPage.value3Desc': 'Give users and operators clearer choices over accounts, membership, clients and how the service is used.',
      'aboutPage.boundaryTitle': 'Open does not mean boundaryless', 'aboutPage.boundary': 'Open expression is not an endorsement of harassment, abuse or illegal conduct. JiuLiu Chat respects expression while requiring users to follow applicable law and the rules agreed by members of their community.',
      'aboutPage.openSourceTitle': 'Open-source foundation', 'aboutPage.openSource': 'JiuLiu Chat is built on the open-source HuLa project. HuLa is distributed under the Apache License 2.0; original copyright and attribution notices remain with their respective owners.',
      'aboutPage.back': 'Back to downloads',
      'privacy.meta.title': 'Privacy Policy · JiuLiu Chat', 'privacy.meta.description': 'JiuLiu Chat privacy policy. Learn how the website and chat service handle necessary information.',
      'privacy.eyebrow': 'PRIVACY POLICY', 'privacy.title': 'Privacy Policy', 'privacy.updated': 'Last updated: October 7, 2026',
      'privacy.intro': 'JiuLiu Chat values private communication. This policy explains what information the official website and JiuLiu Chat service may process, why it is processed, and how you can manage your information.',
      'privacy.scopeTitle': '1. Scope', 'privacy.scope': 'This policy applies to the official JiuLiu Chat website, official clients and chat service operated by us. If you use a JiuLiu Chat instance operated by someone else, its data practices are governed by that operator’s own notice.',
      'privacy.collectTitle': '2. Information we may process', 'privacy.collect': 'To provide registration, sign-in, message sync, file transfer and troubleshooting, the service may process account information, details you submit, chat messages and attachments, and necessary device, network and operational log information. The exact data depends on the features you use.',
      'privacy.useTitle': '3. How information is used', 'privacy.use': 'Information is mainly used for authentication, message delivery and sync, file services, security, troubleshooting and maintenance. We do not sell personal information to advertisers, and we do not intentionally analyze chat content to build advertising profiles.',
      'privacy.siteTitle': '4. Website and local preferences', 'privacy.site': 'The download website can be viewed without signing in. The current site only uses browser localStorage to remember your manually selected theme and language. On first visit it reads local device time, browser language and time zone to choose defaults. It does not request precise location for these settings.',
      'privacy.messageTitle': '5. About chat content', 'privacy.message': '“Private” in JiuLiu Chat primarily refers to private deployment, controlled membership and clearer data boundaries. Unless a client feature explicitly states that end-to-end encryption is enabled, you should not assume the server is unable to process message content. Message delivery, history, sync or attachments may require the server to process or store related content.',
      'privacy.shareTitle': '6. Sharing', 'privacy.share': 'We do not intentionally provide personal information to unrelated third parties except where necessary infrastructure or mail providers support the service, or where disclosure is required by applicable law, courts or regulators.',
      'privacy.retentionTitle': '7. Retention and deletion', 'privacy.retention': 'Information is kept only for as long as needed to provide the service, protect security or meet necessary legal obligations. Actual retention of accounts, messages and files may depend on service configuration; user deletion is subject to the features actually provided by the client and server.',
      'privacy.securityTitle': '8. Security', 'privacy.security': 'We use reasonable access controls, transport protection, permission separation and system maintenance measures to reduce risks of leakage, unauthorized access and abuse. No network service can promise absolute security, so please protect your account, password and devices.',
      'privacy.changesTitle': '9. Changes to this policy', 'privacy.changes': 'If features, data practices or legal requirements change materially, we will update this policy and the “Last updated” date. Significant changes will be highlighted where appropriate.',
      'privacy.contactTitle': '10. Contact', 'privacy.contact': 'For privacy or data-handling questions, contact us at chat@mail.jiuliu.org.',
      'privacy.back': 'Back to downloads',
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

    const page = document.body?.dataset.page || 'home';
    const titleKey = page === 'about' ? 'aboutPage.meta.title' : page === 'privacy' ? 'privacy.meta.title' : 'meta.title';
    const descKey = page === 'about' ? 'aboutPage.meta.description' : page === 'privacy' ? 'privacy.meta.description' : 'meta.description';
    document.title = messages[lang][titleKey] || messages[lang]['meta.title'];
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', messages[lang][descKey] || messages[lang]['meta.description']);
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
  if ((document.body?.dataset.page || 'home') === 'home') {
    const sections = [...document.querySelectorAll('main section[id]')];
    const links = [...document.querySelectorAll('.nav-links a[href^="#"]')];
    const activate = () => {
      let current = 'top';
      for (const section of sections) {
        if (window.scrollY + 160 >= section.offsetTop) current = section.id;
      }
      links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${current}` || (current === 'top' && a.getAttribute('href') === '#top')));
    };
    window.addEventListener('scroll', activate, { passive: true });
    activate();
  }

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
