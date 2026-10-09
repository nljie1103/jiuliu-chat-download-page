(() => {
  const THEME_KEY = 'jiuliu-theme';
  const LANG_KEY = 'jiuliu-lang';
  const root = document.documentElement;
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  const themeToggle = document.getElementById('theme-toggle');
  const langToggle = document.getElementById('lang-toggle');
  const langLabel = document.getElementById('lang-label');
  let assetManifest = null;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const messages = {
    'zh-CN': {
      "studio.kicker": "为真实的关系，留一处空间",
      "studio.heroLine1": "不止是聊天，",
      "studio.heroLine2": "更是自在连接。",
      "studio.heroDesc": "没有喧嚣的推荐和陌生的广场。打开九流Chat，和重要的人保持联系。Windows 与 Android，属于你的小小聊天圈。",
      "studio.heroBottom": "桌面与手机，保持连接",
      "studio.footLeft": "简单一点，真实一点。",
      "studio.introTag": "真实的日常交流",
      "studio.introTitle": "让每一次交流，<br>都回到熟悉的人之间。",
      "studio.introBody": "无需庞大社区，也不必复杂的运营系统。九流Chat 将桌面上的长对话和手机上的即时联系，放进你自己掌控的空间。",
      "studio.aboutLink": "了解这个项目 ↗",
      "studio.posterPlaceholder": "聊天界面 · 真实截图",
      "studio.galleryTag": "两端，一样自在",
      "studio.galleryTitle": "真正的软件界面，<br>不需要过度包装。",
      "studio.galleryDesc": "打开电脑，继续交流；拿起手机，带走联系。展示来自开源 HuLa 的真实界面，实际以你的九流Chat 构建版本为准。",
      "studio.value1Title": "为熟人而设计",
      "studio.value1Desc": "把注意力放回每一次对话，而不是推荐与流量。",
      "studio.value2Title": "自有服务空间",
      "studio.value2Desc": "服务器自行部署，账户与运行环境由运营者管理。",
      "studio.value3Title": "桌面与移动端",
      "studio.value3Desc": "在 Windows 和 Android 之间选择适合自己的方式。",
      "studio.downloadTag": "现在就开始",
      "studio.downloadTitle": "下一段对话，<br>从这里开始。",
      "studio.endingTitle": "聊得开心，<br>就足够了。",
      "studio.endingBody": "让聊天更接近聊天本来的样子。自由表达、私人空间、熟悉的人。不为热闹而热闹，只为连接而连接。",
      'meta.title': '九流Chat · 属于自己的聊天空间',
      'meta.description': '九流Chat 官方下载页：Windows 与 Android 客户端、版本更新与安装包校验。',
      'brand.name': '九流Chat', 'brand.sub': 'PRIVATE MESSENGER', 'brand.homeAria': '九流Chat 首页',
      'nav.aria': '主导航', 'nav.home': '首页', 'nav.product': '产品', 'nav.interface': '界面', 'nav.download': '下载', 'nav.about': '关于我们', 'nav.downloadClient': '下载客户端',
      'theme.toLight': '切换到白天模式', 'theme.toDark': '切换到夜晚模式', 'lang.switch': '切换到 English',
      'hero.eyebrow': 'JIULIU CHAT · FOR YOUR CIRCLE', 'hero.title1': '聊天，', 'hero.title2': '就该自在一点。',
      'hero.lead': '和熟悉的人，聊真正想聊的事。九流Chat 为私人圈子而来，桌面与手机随时连接，聊天空间由自己掌控。',
      'download.windows': 'Windows 下载', 'download.exe': 'EXE 安装包', 'download.android': 'Android 下载', 'download.apk': 'APK 安装包',
      'hero.currentClient': '当前客户端', 'hero.privateDeploy': '私有部署', 'hero.production': '正式环境', 'hero.serverOnline': '私有服务器在线', 'visual.credit': '演示素材来自 HuLa 官方开源项目 · 实际界面以安装版本为准',
      'trust.aria': '产品特征', 'trust.open': '开放表达', 'trust.server': '私有空间', 'trust.devices': 'Windows / Android', 'trust.gateway': '简单连接',
      'feature1.title': '服务器在你手里，<br>聊天也更可控。',
      'feature1.desc': '不做公共聊天广场。九流Chat 更适合朋友、小团队或私人环境，把聊天、联系人与日常交流留在更熟悉、更可控的范围里。',
      'feature1.p1': '私有部署', 'feature1.p2': '独立账号', 'feature1.p3': '多端连接',
      'feature2.title': '桌面和手机，<br>保持同一套体验。',
      'feature2.desc': 'Windows 负责长时间聊天与文件处理，Android 负责随身使用。官网只展示真正存在的客户端，不为尚未发布的平台堆一排灰色卡片。',
      'feature2.link': '查看可下载版本',
      'feature3.title': '界面本身，<br>就是官网最好的视觉素材。',
      'feature3.desc': '真实截图会成为页面主要的色彩来源。轮播切换不同界面，同时保留轻微环境光，让产品自己成为视觉主体。',
      'placeholder.heroTitle': '这里放九流Chat 真实主界面截图', 'placeholder.heroDesc': '自动读取 /main1 · 数量与尺寸不限',
      'placeholder.chatTitle': '预留：聊天 / 群聊 / 联系人', 'placeholder.chatDesc': '自动读取 /main2 · 按修改时间稳定排序',
      'placeholder.mobileTitle': '预留：Android 客户端', 'placeholder.mobileDesc': '自动读取 /main3 · 任意数量与尺寸',
      'placeholder.detailTitle': '预留：设置 / 文件 / 好友等界面', 'placeholder.detailDesc': '自动读取 /main4 · 任意数量与尺寸',
      'download.title': '选择你的客户端', 'download.desc': '按设备选择安装包。版本号、更新日志和 SHA-256 校验信息由发布后台统一管理。',
      'download.windowsClient': 'Windows 客户端', 'download.windowsDesc': '推荐 · 适用于日常桌面使用', 'download.exeButton': '下载 EXE', 'download.msiButton': '下载 MSI',
      'download.androidClient': 'Android 客户端', 'download.androidDesc': 'APK · 手机端安装包', 'download.apkButton': '下载 APK',
      'download.more': '更多平台', 'download.moreDesc': 'macOS、Linux、iOS 等平台待后续确认后再展示下载入口。',
      'download.scanning': '正在读取安装包…', 'download.scanningDesc': '自动扫描 /app，并为每种后缀选择修改时间最新的文件。',
      'download.none': '暂未检测到安装包', 'download.noneDesc': '把客户端文件放进 /app 后，下载入口会自动出现。',
      'download.error': '资源目录读取失败', 'download.errorDesc': '请确认网站启用了 PHP，并且 manifest.php 可以正常访问。',
      'download.autoLatest': '最新发布安装包', 'download.unavailable': '暂未提供',
      'homeAbout.title': '不是公共广场，<br>而是自己的聊天空间。',
      'homeAbout.desc': '九流Chat 希望把开放表达、私人关系和自主选择放在一起：少一点公共流量的噪音，多一点朋友之间真正想说的话。',
      'homeAbout.aboutLink': '了解九流Chat', 'homeAbout.privacyLink': '查看隐私政策',
      'footer.about': '关于我们', 'footer.privacy': '隐私政策', 'footer.copyright': '© 2026 九流Chat. 保留所有权利。',

      'aboutPage.meta.title': '关于我们 · 九流Chat', 'aboutPage.meta.description': '了解九流Chat 的理念、定位与开源基础。',
      'aboutPage.eyebrow': 'ABOUT JIULIU CHAT', 'aboutPage.title': '让聊天回到朋友之间。',
      'aboutPage.lead': '九流Chat 是一个面向朋友、小团队与私人社群的聊天项目。我们希望交流可以更自由、更少噪音，同时让用户更清楚自己在使用什么、和谁交流。',
      'aboutPage.storyTitle': '我们为什么做九流Chat', 'aboutPage.story': '很多聊天产品围绕公共内容、推荐和流量建立。九流Chat 选择相反的方向：把重点放在熟人关系、主动连接和日常聊天本身。它不试图成为另一个公共广场，而是希望成为一个安静、可控、属于自己圈子的空间。',
      'aboutPage.value1Title': '自由表达', 'aboutPage.value1Desc': '尊重不同观点与表达方式，减少公共流量和推荐机制对交流的塑形。',
      'aboutPage.value2Title': '私密连接', 'aboutPage.value2Desc': '优先服务朋友、小团队和受邀请成员，让关系本身比曝光量更重要。',
      'aboutPage.value3Title': '自主选择', 'aboutPage.value3Desc': '用户和运营者可以更清楚地决定账号、成员、客户端与服务的使用方式。',
      'aboutPage.boundaryTitle': '开放，但不是无边界', 'aboutPage.boundary': '开放表达不等于鼓励骚扰、滥用或违法行为。九流Chat 尊重表达自由，也要求使用者遵守适用法律以及成员之间共同认可的规则。',
      'aboutPage.openSourceTitle': '开源基础', 'aboutPage.openSource': '九流Chat 基于 HuLa 开源项目进行二次构建。HuLa 使用 Apache License 2.0 开源；原项目的版权与许可声明仍归其各自权利人所有。',
      'aboutPage.back': '返回下载页',
      'privacy.meta.title': '隐私政策 · 九流Chat', 'privacy.meta.description': '九流Chat 隐私政策。了解官网和聊天服务如何处理必要的信息。',
      'privacy.eyebrow': 'PRIVACY POLICY', 'privacy.title': '隐私政策', 'privacy.updated': '最后更新：2026 年 10 月 7 日',
      'privacy.intro': '九流Chat 重视私人交流。本政策说明官方网页和九流Chat 服务在提供功能时可能处理哪些信息、为什么处理，以及你可以如何管理自己的信息。',
      'studio.skip': '跳转至正文', 'privacy.scopeNotice': '这份政策涵盖官网和我们运营的聊天服务。如果你使用第三方运营的实例，请参考该运营者提供的隐私说明。', 'privacy.scopeTitle': '1. 适用范围', 'privacy.scope': '本政策适用于九流Chat 官方网站、官方客户端以及由我们运营的聊天服务。如果你使用的是其他人自行部署的九流Chat 实例，其数据处理方式应以该实例运营者提供的说明为准。',
      'privacy.collectTitle': '2. 我们可能处理的信息', 'privacy.collect': '为了完成注册、登录、消息同步、文件传输和故障排查，服务可能处理账号信息、你主动提交的资料、聊天消息与附件，以及必要的设备、网络和运行日志信息。具体处理内容取决于你实际使用的功能。',
      'privacy.useTitle': '3. 信息如何被使用', 'privacy.use': '这些信息主要用于身份验证、消息投递与同步、文件服务、安全防护、故障排查和服务维护。我们不会把个人信息出售给广告商，也不会为了广告画像而主动分析你的聊天内容。',
      'privacy.siteTitle': '4. 官网与本地偏好', 'privacy.site': '官网下载页无需登录。网页使用浏览器 localStorage 保存你选择的深浅色模式和语言偏好；首次访问时读取设备本地时间、浏览器语言和时区来决定默认显示。若本站尚未缓存 HuLa 官方截图，浏览器可能从 GitHub 图片服务请求展示素材，第三方将获取该请求的常规网络信息（例如 IP 地址）。站长可以将截图缓存到本站，避免访问第三方图片地址。网页不会为界面设置请求精确位置。',
      'privacy.messageTitle': '5. 关于聊天内容', 'privacy.message': '九流Chat 的“私密”主要指私人部署、受控成员和更明确的数据边界。除非客户端明确标注某项功能已启用端到端加密，否则不应假设服务器无法处理消息内容。为了实现消息投递、历史记录、同步或附件功能，服务端可能需要处理或保存相关内容。',
      'privacy.shareTitle': '6. 信息共享', 'privacy.share': '除提供服务所必需的基础设施、邮件等服务商，或法律法规、司法和监管要求的情形外，我们不会主动向无关第三方提供你的个人信息。',
      'privacy.retentionTitle': '7. 保存与删除', 'privacy.retention': '信息仅在提供服务、保障安全或满足必要合规要求所需的期限内保存。账号、消息或文件的实际保留时间可能受服务配置影响；能够由用户删除的内容以客户端和服务端实际提供的功能为准。',
      'privacy.securityTitle': '8. 安全', 'privacy.security': '我们会采用合理的访问控制、传输保护、权限隔离和系统维护措施降低数据泄露、未授权访问和滥用风险。但任何网络服务都无法承诺绝对安全，请妥善保护账号、密码和设备。',
      'privacy.changesTitle': '9. 政策更新', 'privacy.changes': '如果功能、数据处理方式或法律要求发生明显变化，我们会更新本政策及其“最后更新”日期。重大变化将在适当位置进行提示。',
      'privacy.contactTitle': '10. 联系我们', 'privacy.contact': '如果你对隐私或数据处理有疑问，可以通过 chat@mail.jiuliu.org 联系我们。',
      'privacy.back': '返回下载页',
      'release.title': '版本更新记录', 'release.desc': '下载最新版本，也可查阅历史版本。', 'release.empty': '安装包发布后，这里会展示更新内容。', 'release.history': '历史版本下载', 'release.notes': '更新内容', 'release.noNotes': '本次发布暂无更新说明', 'release.hash': 'SHA-256 校验值', 'release.copy': '复制 SHA-256', 'release.copied': '已复制校验值', 'release.copyFailed': '复制失败，请手动选中复制', 'release.date': '发布日期', 'release.latest': '最新版本', 'release.previous': '历史版本', 'release.noInstall': '该格式不能直接安装，请通过应用商店或相应分发工具安装。',
      'guide.title': '安装帮助', 'guide.androidTitle': 'Android 如何安装 APK？', 'guide.androidBody': '下载 APK 后，用文件管理器打开安装包。若系统要求允许此来源安装，请确认来源可信后再按系统提示操作；安装后可关闭授权。', 'guide.windowsTitle': 'Windows 出现安全提示怎么办？', 'guide.windowsBody': '请从本站下载安装包，核对发布版本与 SHA-256。安全警告无法仅凭网页判断风险，如不确定请暂停安装并联系发布者。', 'guide.verifyTitle': '如何验证安装包完整性？', 'guide.verifyBody': 'Windows PowerShell：Get-FileHash 文件路径 -Algorithm SHA256；macOS/Linux：shasum -a 256 文件名。核对输出是否与页面一致。', 'qr.title': '手机扫码下载', 'qr.desc': '用手机扫描二维码打开官网，然后选择 Android APK。', 'qr.domain': '二维码指向 chat.jiuliu.org 官网地址。',
      'carousel.prev': '上一张', 'carousel.next': '下一张', 'carousel.switch': '截图切换', 'carousel.view': '查看第 {n} 张截图',
      'alt.hero1': '九流Chat Windows 主界面截图 1', 'alt.hero2': '九流Chat Windows 主界面截图 2', 'alt.hero3': '九流Chat Windows 主界面截图 3',
      'alt.chat1': '九流Chat 聊天界面截图 1', 'alt.chat2': '九流Chat 聊天界面截图 2', 'alt.chat3': '九流Chat 聊天界面截图 3',
      'alt.mobile1': '九流Chat Android 客户端截图 1', 'alt.mobile2': '九流Chat Android 客户端截图 2', 'alt.mobile3': '九流Chat Android 客户端截图 3',
      'alt.detail1': '九流Chat 细节页面截图 1', 'alt.detail2': '九流Chat 细节页面截图 2', 'alt.detail3': '九流Chat 细节页面截图 3'
    },
    en: {
      "studio.kicker": "A space for the people who matter",
      "studio.heroLine1": "Beyond messages.",
      "studio.heroLine2": "Closer to people.",
      "studio.heroDesc": "No noisy discovery feed. No crowded public square. Just meaningful conversations with your circle, on Windows and Android, in a space you control.",
      "studio.heroBottom": "Desktop and mobile, staying connected",
      "studio.footLeft": "Less noise. More connection.",
      "studio.introTag": "Everyday conversations",
      "studio.introTitle": "Make room for<br>the people that matter.",
      "studio.introBody": "Not another massive social network. JiuLiu Chat brings your longer desktop conversations and mobile moments into your own space.",
      "studio.aboutLink": "About this project ↗",
      "studio.posterPlaceholder": "Conversations · authentic previews",
      "studio.galleryTag": "Two devices, one connection",
      "studio.galleryTitle": "Real interfaces.<br>No unnecessary decoration.",
      "studio.galleryDesc": "Continue a conversation at your desk. Carry your circle in your pocket. These are HuLa open-source reference images; your installed client may differ.",
      "studio.value1Title": "Designed for your circle",
      "studio.value1Desc": "Focus on conversations, not engagement algorithms.",
      "studio.value2Title": "A self-hosted space",
      "studio.value2Desc": "Host your own server and manage accounts on your terms.",
      "studio.value3Title": "Desktop and mobile",
      "studio.value3Desc": "Stay in touch on Windows and Android.",
      "studio.downloadTag": "Ready when you are",
      "studio.downloadTitle": "Your next conversation<br>starts here.",
      "studio.endingTitle": "Good conversations.<br>That’s enough.",
      "studio.endingBody": "Talk to people you care about, without the noise. A little more freedom, a little more room, and a lot more meaning.",
      'meta.title': 'JiuLiu Chat · Speak freely. Stay private.',
      'meta.description': 'Official JiuLiu Chat download page. Speak freely. Stay private. Download for Windows and Android.',
      'brand.name': 'JiuLiu Chat', 'brand.sub': 'PRIVATE MESSENGER', 'brand.homeAria': 'JiuLiu Chat home',
      'nav.aria': 'Primary navigation', 'nav.home': 'Home', 'nav.product': 'Product', 'nav.interface': 'Screens', 'nav.download': 'Download', 'nav.about': 'About', 'nav.downloadClient': 'Download',
      'theme.toLight': 'Switch to light mode', 'theme.toDark': 'Switch to dark mode', 'lang.switch': '切换到中文',
      'hero.eyebrow': 'JIULIU CHAT · FOR YOUR CIRCLE', 'hero.title1': 'Keep it close.', 'hero.title2': 'Keep it real.',
      'hero.lead': 'A familiar place to talk to familiar people. JiuLiu Chat brings your private circle closer on desktop and mobile, on a server you control.',
      'download.windows': 'Windows', 'download.exe': 'EXE installer', 'download.android': 'Android', 'download.apk': 'APK package',
      'hero.currentClient': 'current client', 'hero.privateDeploy': 'private deployment', 'hero.production': 'production', 'hero.serverOnline': 'Private server online', 'visual.credit': 'Preview images from the HuLa open-source project · Actual app interface may differ',
      'trust.aria': 'Product highlights', 'trust.open': 'Open expression', 'trust.server': 'Private space', 'trust.devices': 'Windows / Android', 'trust.gateway': 'Simple connection',
      'feature1.title': 'Your server.<br>Your conversations.',
      'feature1.desc': 'JiuLiu Chat is not another public chat plaza. It is designed for friends, small teams and private spaces, keeping chats, contacts and everyday conversations within a more familiar and controllable circle.',
      'feature1.p1': 'Private deployment', 'feature1.p2': 'Independent accounts', 'feature1.p3': 'Multi-device',
      'feature2.title': 'Desktop and mobile,<br>one consistent experience.',
      'feature2.desc': 'Use Windows for longer conversations and file handling, and Android when you are on the move. The site only shows clients that actually exist instead of filling the page with unavailable platforms.',
      'feature2.link': 'See available downloads',
      'feature3.title': 'The product itself<br>should lead the visuals.',
      'feature3.desc': 'Real screenshots provide the main color and character of the page. Carousels show different views while subtle ambient light keeps the product in focus.',
      'placeholder.heroTitle': 'Place real JiuLiu Chat screenshots here', 'placeholder.heroDesc': 'Auto-load /main1 · unlimited count and dimensions',
      'placeholder.chatTitle': 'Reserved: chats / groups / contacts', 'placeholder.chatDesc': 'Auto-load /main2 · stable modification-time order',
      'placeholder.mobileTitle': 'Reserved: Android client', 'placeholder.mobileDesc': 'Auto-load /main3 · unlimited count and dimensions',
      'placeholder.detailTitle': 'Reserved: settings / files / contacts', 'placeholder.detailDesc': 'Auto-load /main4 · unlimited count and dimensions',
      'download.title': 'Choose your client', 'download.desc': 'Choose an installer for your device. Version, release notes, and SHA-256 checksums are managed from the release dashboard.',
      'download.windowsClient': 'Windows client', 'download.windowsDesc': 'Recommended · for everyday desktop use', 'download.exeButton': 'Download EXE', 'download.msiButton': 'Download MSI',
      'download.androidClient': 'Android client', 'download.androidDesc': 'APK · mobile package', 'download.apkButton': 'Download APK',
      'download.more': 'More platforms', 'download.moreDesc': 'macOS, Linux and iOS downloads can be added after those clients are confirmed.',
      'download.scanning': 'Scanning installers…', 'download.scanningDesc': 'The site scans /app and selects the newest file for each suffix.',
      'download.none': 'No installers detected yet', 'download.noneDesc': 'Place client packages in /app and download entries will appear automatically.',
      'download.error': 'Could not read public assets', 'download.errorDesc': 'Make sure PHP is enabled and manifest.php is reachable.',
      'download.autoLatest': 'Latest published build', 'download.unavailable': 'Not available yet',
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
      'studio.skip': 'Skip to content', 'privacy.scopeNotice': 'This policy covers the website and chat services we operate. If you use an instance run by someone else, refer to that operator’s own privacy notice.', 'privacy.scopeTitle': '1. Scope', 'privacy.scope': 'This policy applies to the official JiuLiu Chat website, official clients and chat service operated by us. If you use a JiuLiu Chat instance operated by someone else, its data practices are governed by that operator’s own notice.',
      'privacy.collectTitle': '2. Information we may process', 'privacy.collect': 'To provide registration, sign-in, message sync, file transfer and troubleshooting, the service may process account information, details you submit, chat messages and attachments, and necessary device, network and operational log information. The exact data depends on the features you use.',
      'privacy.useTitle': '3. How information is used', 'privacy.use': 'Information is mainly used for authentication, message delivery and sync, file services, security, troubleshooting and maintenance. We do not sell personal information to advertisers, and we do not intentionally analyze chat content to build advertising profiles.',
      'privacy.siteTitle': '4. Website and local preferences', 'privacy.site': 'The download website can be viewed without signing in. The website uses browser localStorage for your selected theme and language. On first visit it reads local time, browser language and time zone to set defaults. If official HuLa preview images have not been cached locally, your browser may request those images from GitHub, sharing standard network data such as your IP address with that service. Site operators can host the images locally to avoid these third-party requests. The website does not request precise location for these settings.',
      'privacy.messageTitle': '5. About chat content', 'privacy.message': '“Private” in JiuLiu Chat primarily refers to private deployment, controlled membership and clearer data boundaries. Unless a client feature explicitly states that end-to-end encryption is enabled, you should not assume the server is unable to process message content. Message delivery, history, sync or attachments may require the server to process or store related content.',
      'privacy.shareTitle': '6. Sharing', 'privacy.share': 'We do not intentionally provide personal information to unrelated third parties except where necessary infrastructure or mail providers support the service, or where disclosure is required by applicable law, courts or regulators.',
      'privacy.retentionTitle': '7. Retention and deletion', 'privacy.retention': 'Information is kept only for as long as needed to provide the service, protect security or meet necessary legal obligations. Actual retention of accounts, messages and files may depend on service configuration; user deletion is subject to the features actually provided by the client and server.',
      'privacy.securityTitle': '8. Security', 'privacy.security': 'We use reasonable access controls, transport protection, permission separation and system maintenance measures to reduce risks of leakage, unauthorized access and abuse. No network service can promise absolute security, so please protect your account, password and devices.',
      'privacy.changesTitle': '9. Changes to this policy', 'privacy.changes': 'If features, data practices or legal requirements change materially, we will update this policy and the “Last updated” date. Significant changes will be highlighted where appropriate.',
      'privacy.contactTitle': '10. Contact', 'privacy.contact': 'For privacy or data-handling questions, contact us at chat@mail.jiuliu.org.',
      'privacy.back': 'Back to downloads',
      'release.title': 'Release notes', 'release.desc': 'Browse the latest build and previous releases.', 'release.empty': 'Release details will appear after publishing.', 'release.history': 'Previous releases', 'release.notes': 'What changed', 'release.noNotes': 'No release notes have been published.', 'release.hash': 'SHA-256 checksum', 'release.copy': 'Copy SHA-256', 'release.copied': 'Checksum copied', 'release.copyFailed': 'Could not copy. Select and copy manually.', 'release.date': 'Published', 'release.latest': 'Latest', 'release.previous': 'Previous', 'release.noInstall': 'This format cannot be installed directly. Use the relevant store or deployment utility.',
      'guide.title': 'Installation help', 'guide.androidTitle': 'How do I install the Android APK?', 'guide.androidBody': 'Download the APK and open it using your file manager. If Android asks to allow installation from this source, verify the publisher before granting permission. You can revoke it afterwards.', 'guide.windowsTitle': 'What if Windows warns about the installer?', 'guide.windowsBody': 'Only download from this website and verify the version and SHA-256. A web page cannot establish whether a warning is safe to ignore; pause and contact the publisher if unsure.', 'guide.verifyTitle': 'How can I check the installer?', 'guide.verifyBody': 'PowerShell: Get-FileHash FILEPATH -Algorithm SHA256. macOS/Linux: shasum -a 256 FILENAME. Compare the output with the SHA-256 shown here.', 'qr.title': 'Scan to download', 'qr.desc': 'Scan this code with your phone, then choose the Android APK on our website.', 'qr.domain': 'QR code opens chat.jiuliu.org.',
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
    updateDynamicImageAlts();
    if (assetManifest) {
      renderDownloads(assetManifest);
      updateHeroDownloads(assetManifest);
      renderReleaseCenter(assetManifest);
    }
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

  // ---------- automatic public assets + screenshot carousels ----------
  const carouselStates = [];
  const galleryNames = {
    'zh-CN': { main1: '九流Chat 主界面截图', main2: '九流Chat 聊天界面截图', main3: '九流Chat Android 客户端截图', main4: '九流Chat 细节界面截图' },
    en: { main1: 'JiuLiu Chat main screen', main2: 'JiuLiu Chat chat screen', main3: 'JiuLiu Chat Android screen', main4: 'JiuLiu Chat detail screen' }
  };

  function updateDynamicImageAlts() {
    const labels = galleryNames[getCurrentLang()] || galleryNames['zh-CN'];
    document.querySelectorAll('img[data-gallery-image]').forEach((img) => {
      const key = img.dataset.galleryImage;
      const n = Number(img.dataset.imageIndex || 0) + 1;
      img.alt = `${labels[key] || 'Screenshot'} ${n}`;
    });
  }

  function applyBrandLogo(item) {
    document.querySelectorAll('[data-brand-logo]').forEach((img) => {
      const wrap = img.closest('.brand-logo-wrap');
      if (!item?.url) {
        wrap?.classList.add('is-missing');
        img.removeAttribute('src');
        return;
      }
      img.onload = () => wrap?.classList.remove('is-missing');
      img.onerror = () => wrap?.classList.add('is-missing');
      img.src = item.url;
    });
  }

  function applyFavicon(item) {
    const link = document.getElementById('dynamic-favicon');
    if (!link || !item?.url) return;
    link.href = item.url;
    const ext = String(item.ext || '').toLowerCase();
    const types = { ico: 'image/x-icon', png: 'image/png', svg: 'image/svg+xml', webp: 'image/webp', jpg: 'image/jpeg', jpeg: 'image/jpeg' };
    if (types[ext]) link.type = types[ext];
  }

  // Official HuLa project screenshots are used as visual previews only.
  // Prefer locally cached files; if none exists, fall back to HuLa's own GitHub assets.
  const upstreamImageBase = 'https://raw.githubusercontent.com/HuLaSpark/HuLa/master/preview/';
  const bundledPreviews = {
    main2: ['img2-2.webp', 'img2-4.webp'],
    main3: ['img3-2.webp', 'img3-3.webp'],
    main4: ['img2-9.webp', 'img2-11.webp']
  };
  function installUpstreamFallback(img, filename) {
    if (!filename || !/^img[23]-\d+\.webp$/.test(filename)) return;
    img.addEventListener('error', () => {
      if (img.dataset.previewFallback !== 'yes') {
        img.dataset.previewFallback = 'yes';
        img.src = upstreamImageBase + filename;
      } else {
        const slide = img.closest('.carousel-slide');
        if (slide) {
          slide.classList.add('is-invalid');
          const carousel = slide.closest('.carousel');
          if (carousel && [...carousel.querySelectorAll('.carousel-slide')].every(node => node.classList.contains('is-invalid'))) carousel.classList.remove('has-images');
        }
        img.closest('.stage-screen, .stage-phone-face')?.querySelector('.source-missing')?.removeAttribute('hidden');
        img.classList.add('asset-failed');
      }
    });
  }
  document.querySelectorAll('img[data-upstream-file]').forEach(img => installUpstreamFallback(img, img.dataset.upstreamFile));
  function chooseGalleryItems(key, items) {
    if (items?.length) return items;
    return (bundledPreviews[key] || []).map(filename => ({
      url: './assets/img/hula/' + filename,
      upstreamFilename: filename
    }));
  }
  function refreshHeroImages(manifest) {
    const windows = manifest?.galleries?.main1?.[0]?.url;
    const mobile = manifest?.galleries?.main3?.[0]?.url;
    if (windows) { const img = document.querySelector('[data-hero-pc]'); if (img) { img.src = windows; img.removeAttribute('data-upstream-file'); img.dataset.previewFallback = 'yes'; } }
    if (mobile) { const img = document.querySelector('[data-hero-mobile]'); if (img) { img.src = mobile; img.removeAttribute('data-upstream-file'); img.dataset.previewFallback = 'yes'; } }
  }

  function populateGallery(key, items) {
    const track = document.querySelector(`[data-gallery="${key}"]`);
    if (!track) return;
    track.innerHTML = '';
    chooseGalleryItems(key, items).forEach((item, index) => {
      const figure = document.createElement('figure');
      figure.className = 'carousel-slide';
      const img = document.createElement('img');
      if (item.upstreamFilename) installUpstreamFallback(img, item.upstreamFilename);
      img.src = item.url;
      img.dataset.galleryImage = key;
      img.dataset.imageIndex = String(index);
      img.decoding = 'async';
      img.loading = 'lazy';
      if (!item.upstreamFilename) img.addEventListener('error', () => figure.classList.add('is-invalid'), { once: true });
      figure.appendChild(img);
      track.appendChild(figure);
    });
  }

  function initCarousel(carousel) {
    if (!carousel || carousel.dataset.carouselReady === '1') return;
    carousel.dataset.carouselReady = '1';
    const slides = [...carousel.querySelectorAll('.carousel-slide')];
    const dotsWrap = carousel.querySelector('.carousel-dots');
    const prev = carousel.querySelector('.carousel-arrow.prev');
    const next = carousel.querySelector('.carousel-arrow.next');
    if (!slides.length || !dotsWrap) return;

    carousel.classList.add('has-images');
    // Keep the designed fallback visible until at least one real screenshot finishes loading.
    // This prevents blank/pale frames when GitHub is slow or blocked.
    slides.forEach(slide => {
      const img = slide.querySelector('img');
      if (!img) return;
      const visible = () => { if (img.naturalWidth > 0) carousel.classList.add('has-visible-image'); };
      img.addEventListener('load', visible);
      if (img.complete) visible();
    });
    if (slides.length === 1) carousel.classList.add('single');
    let index = 0;
    let timer = null;

    dotsWrap.innerHTML = '';
    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className = 'carousel-dot';
      dot.type = 'button';
      dot.addEventListener('click', () => go(i, true));
      dotsWrap.appendChild(dot);
    });

    const updateDots = () => {
      [...dotsWrap.children].forEach((dot, i) => dot.setAttribute('aria-label', t('carousel.view').replace('{n}', String(i + 1))));
    };
    const go = (nextIndex, manual = false) => {
      index = (nextIndex + slides.length) % slides.length;
      slides.forEach((slide, i) => slide.classList.toggle('is-active', i === index));
      [...dotsWrap.children].forEach((dot, i) => dot.classList.toggle('is-active', i === index));
      if (manual) restart();
    };
    const stop = () => { if (timer) clearInterval(timer); timer = null; };
    const start = () => {
      stop();
      if (reduceMotion || slides.length < 2) return;
      timer = setInterval(() => go(index + 1), Number(carousel.dataset.autoplay || 6000));
    };
    const restart = () => { stop(); start(); };

    prev?.addEventListener('click', () => go(index - 1, true));
    next?.addEventListener('click', () => go(index + 1, true));
    carousel.addEventListener('mouseenter', stop);
    carousel.addEventListener('mouseleave', start);
    let startX = null;
    carousel.addEventListener('pointerdown', (e) => { startX = e.clientX; });
    carousel.addEventListener('pointerup', (e) => {
      if (startX == null || slides.length < 2) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 45) go(index + (dx < 0 ? 1 : -1), true);
      startX = null;
    });

    carouselStates.push({ updateDots });
    updateDots();
    go(0, false);
    start();
  }

  function updateCarouselDotLabels() {
    carouselStates.forEach((state) => state.updateDots());
  }

  const platformDefs = [
    { key: 'windows', label: 'Windows', exts: ['exe','msi','msix'], icon: '⊞', iconClass: 'windows' },
    { key: 'android', label: 'Android', exts: ['apk'], icon: '●', iconClass: 'android' },
    { key: 'macos', label: 'macOS', exts: ['dmg','pkg'], icon: '◆', iconClass: 'macos' },
    { key: 'linux', label: 'Linux', exts: ['appimage','deb','rpm','tar.gz','tar.xz','tar.bz2'], icon: '⌘', iconClass: 'linux' },
    { key: 'ios', label: 'iOS', exts: [], icon: '◈', iconClass: 'ios' },
    { key: 'other', label: 'Other', exts: ['zip'], icon: '↓', iconClass: 'other' }
  ];

  function humanSize(bytes) {
    const n = Number(bytes || 0);
    if (!n) return '';
    const units = ['B','KB','MB','GB'];
    let value = n, unit = 0;
    while (value >= 1024 && unit < units.length - 1) { value /= 1024; unit++; }
    return `${value >= 100 || unit === 0 ? value.toFixed(0) : value.toFixed(1)} ${units[unit]}`;
  }

  function localDate(ts) {
    if (!ts) return '';
    try {
      return new Intl.DateTimeFormat(getCurrentLang() === 'zh-CN' ? 'zh-CN' : 'en', { year:'numeric', month:'2-digit', day:'2-digit' }).format(new Date(ts * 1000));
    } catch (_) { return ''; }
  }

  function platformText(key) {
    const zh = getCurrentLang() === 'zh-CN';
    const map = {
      windows: zh ? ['Windows 客户端','桌面端安装包'] : ['Windows client','Desktop installers'],
      android: zh ? ['Android 客户端','手机端安装包'] : ['Android client','Mobile packages'],
      macos: zh ? ['macOS 客户端','Mac 安装包'] : ['macOS client','Mac installers'],
      linux: zh ? ['Linux 客户端','Linux 安装包'] : ['Linux client','Linux packages'],
      ios: zh ? ['iOS 客户端','iOS 安装包'] : ['iOS client','iOS package'],
      other: zh ? ['其他下载','通用归档文件'] : ['Other downloads','Generic archives']
    };
    return map[key] || map.other;
  }

  function groupApps(apps) {
    const remaining = [...(apps || [])].filter(item => item.installable !== false);
    return platformDefs.map((def) => {
      const items = def.exts.map((ext) => remaining.find((item) => String(item.ext).toLowerCase() === ext)).filter(Boolean);
      return { ...def, items };
    }).filter((group) => group.items.length);
  }

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = String(text);
    return node;
  }
  function fmtNotes(value) { return String(value || '').split(/\r?\n/).map(s => s.trim()).filter(Boolean).slice(0, 16); }
  function getRelease(manifest, platform) { return manifest?.releases?.[platform] || null; }
  function textForRelease(r) { return getCurrentLang() === 'zh-CN' ? (r?.notesZh || r?.notesEn || '') : (r?.notesEn || r?.notesZh || ''); }
  function makeDownloadButton(item, secondary = false) {
    const a = element('a', secondary ? 'secondary' : '');
    a.href = item.url; a.setAttribute('download', item.name); a.title = item.name;
    const label = element('span', '', String(item.ext).toUpperCase());
    const meta = [humanSize(item.size),localDate(item.mtime)].filter(Boolean).join(' · ');
    a.append(label);
    if (meta) a.append(element('small', '', meta));
    a.append(element('b', '', '↘'));
    return a;
  }
  function renderDownloads(manifest, failed = false) {
    const grid = document.querySelector('[data-download-grid]');
    if (!grid) return;
    const groups = failed ? [] : groupApps(manifest?.apps || []);
    grid.replaceChildren();
    if (!groups.length) {
      const card = element('article', 'download-card muted-card dynamic-empty');
      const copy = element('div','platform-copy');
      copy.append(element('span','',failed?'MANIFEST ERROR':'AUTO DISCOVERY'),
        element('h3','',failed?t('download.error'):t('download.none')),
        element('p','',failed?t('download.errorDesc'):t('download.noneDesc')));
      card.append(copy);grid.append(card);return;
    }
    groups.forEach(group => {
      const [title,desc] = platformText(group.key);
      const current = getRelease(manifest, group.key);
      const card = element('article',`download-card dynamic-card ${group.key === 'windows' ? 'featured' : ''}`);
      const icon = element('div',`platform-icon ${group.iconClass}`,group.icon);
      const copy = element('div','platform-copy');
      copy.append(element('span','',group.label.toUpperCase()),element('h3','',title),
        element('p','',(current?.version ? `v${current.version} · ` : '') + desc));
      const buttons = element('div','download-buttons');
      const sorted = [...group.items].sort((a,b)=> (a.name === current?.file?.name ? -1 : 0) - (b.name === current?.file?.name ? -1 : 0));
      sorted.forEach((item,i)=>buttons.append(makeDownloadButton(item,i>0)));
      card.append(icon,copy,buttons);grid.append(card);
    });
  }

  function renderReleaseCenter(manifest) {
    const container = document.getElementById('release-list');
    if (!container) return;
    container.replaceChildren();
    const entries = Object.values(manifest?.releases || {}).filter(r => r?.file && r?.version);
    if (!entries.length) container.append(element('p','release-empty',t('release.empty')));
    entries.forEach(r => {
      const card = element('article','release-item');
      const heading = element('div','release-item-heading');
      heading.append(element('strong','',`${String(r.platform).toUpperCase()} · v${r.version}`),element('span','release-pill',t('release.latest')));
      const meta = element('p','release-item-date',[t('release.date'),r.releasedAt].filter(Boolean).join(' · '));
      const notes = fmtNotes(textForRelease(r));
      const list = element('ul','release-notes');
      (notes.length ? notes : [t('release.noNotes')]).forEach(n=>list.append(element('li','',n)));
      card.append(heading,meta,list);
      if (r.sha256) {
        const checksum = element('div','checksum');
        checksum.append(element('span','',t('release.hash')));
        const code = element('code','',r.sha256);code.title = r.sha256;
        const copy = element('button','copy-sha',t('release.copy'));copy.type='button';
        copy.addEventListener('click',async()=> {
          try {await navigator.clipboard.writeText(r.sha256);copy.textContent=t('release.copied');}
          catch (_) {copy.textContent=t('release.copyFailed');}
        });
        checksum.append(code,copy);card.append(checksum);
      }
      container.append(card);
    });
    const historyPanel = document.getElementById('history-panel');
    const historyBox = document.getElementById('release-history');
    if (historyPanel && historyBox) {
      const records = (manifest?.history || []).filter(r=>r?.file);
      historyPanel.hidden = records.length === 0;historyBox.replaceChildren();
      records.forEach(r=>{
        const entry=element('div','history-entry');
        const name=element('div','history-entry-title',`${String(r.platform).toUpperCase()} · v${r.version}`);
        const notes=element('p','',fmtNotes(textForRelease(r)).join(' · ') || r.releasedAt);
        const link=element('a','',`${String(r.file.ext).toUpperCase()} ↘`);
        link.href=r.file.url;link.download=r.file.name;
        entry.append(name,notes,link);historyBox.append(entry);
      });
    }
    const ver = document.querySelector('[data-hero-version]');
    if (ver) {
      const target = /Android/i.test(navigator.userAgent) ? 'android' : 'windows';
      const r = getRelease(manifest,target) || getRelease(manifest,'windows') || getRelease(manifest,'android');
      ver.textContent = r?.version ? `v${r.version}` : (getCurrentLang()==='zh-CN'?'可用客户端':'Available builds');
    }
    const qr = document.getElementById('qr-panel');
    if (qr) qr.hidden = location.hostname.toLowerCase() !== 'chat.jiuliu.org' || !newestForExts(manifest,['apk']);
  }

  function newestForExts(manifest, exts) {
    const apps = manifest?.apps || [];
    for (const ext of exts) {
      const found = apps.find((item) => String(item.ext).toLowerCase() === ext);
      if (found) return found;
    }
    return null;
  }

  function updateHeroDownloads(manifest) {
    const targets = {
      windows: getRelease(manifest,'windows')?.file || newestForExts(manifest, ['exe','msi','msix']),
      android: (getRelease(manifest,'android')?.file?.ext === 'apk' ? getRelease(manifest,'android').file : null) || newestForExts(manifest, ['apk'])
    };
    const isAndroid = /Android/i.test(navigator.userAgent);
    document.querySelectorAll('[data-primary-download]').forEach((a) => {
      a.style.order = isAndroid && a.dataset.primaryDownload === 'android' ? '-1' : '0';
      const item = targets[a.dataset.primaryDownload];
      const small = a.querySelector('small');
      if (item) {
        a.href = item.url;
        a.setAttribute('download', item.name);
        a.classList.remove('is-unavailable');
        if (small) small.textContent = `${String(item.ext).toUpperCase()}${humanSize(item.size) ? ' · ' + humanSize(item.size) : ''}`;
      } else {
        a.href = '#download';
        a.removeAttribute('download');
        a.classList.add('is-unavailable');
        if (small) small.textContent = t('download.unavailable');
      }
    });
  }

  async function loadAssetManifest() {
    try {
      const response = await fetch('./manifest.php', { cache: 'no-store', headers: { 'Accept': 'application/json' } });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      assetManifest = await response.json();
      applyFavicon(assetManifest.favicon);
      applyBrandLogo(assetManifest.logo);
      refreshHeroImages(assetManifest);
      for (const key of ['main1','main2','main3','main4']) populateGallery(key, assetManifest.galleries?.[key] || []);
      updateDynamicImageAlts();
      document.querySelectorAll('[data-carousel]').forEach(initCarousel);
      renderDownloads(assetManifest);
      updateHeroDownloads(assetManifest);
      renderReleaseCenter(assetManifest);
    } catch (error) {
      console.warn('[JiuLiu Chat] manifest.php unavailable:', error);
      applyBrandLogo(null);
      for (const key of ['main2','main3','main4']) populateGallery(key, []);
      document.querySelectorAll('[data-carousel]').forEach(initCarousel);
      renderDownloads(null, true);
      updateHeroDownloads(null);
    }
  }

  // ---------- native screenshot lightbox ----------
  const lightbox = document.getElementById('image-lightbox');
  if (lightbox && typeof lightbox.showModal === 'function') {
    const image = lightbox.querySelector('.lightbox-image');
    const count = lightbox.querySelector('.lightbox-count');
    let urls = [], at = 0, source = [];
    const move = step => {
      if (!urls.length) return;
      at = (at + step + urls.length) % urls.length;
      image.src = urls[at].src; image.alt = urls[at].alt;
      count.textContent = `${at+1} / ${urls.length}`;
    };
    document.addEventListener('click', ev => {
      const img = ev.target.closest?.('.carousel-slide img');
      if (!img) return;
      const c = img.closest('[data-carousel]');
      source = c ? [...c.querySelectorAll('.carousel-slide img')] : [img];
      urls = source.map(el=>({src:el.currentSrc || el.src,alt:el.alt}));
      at = Math.max(0,source.indexOf(img));move(0);lightbox.showModal();
    });
    lightbox.querySelector('.lightbox-close').addEventListener('click',()=>lightbox.close());
    lightbox.querySelector('.lightbox-prev').addEventListener('click',()=>move(-1));
    lightbox.querySelector('.lightbox-next').addEventListener('click',()=>move(1));
    lightbox.addEventListener('click',ev=>{if(ev.target===lightbox)lightbox.close()});
    lightbox.addEventListener('keydown',ev=>{if(ev.key==='ArrowLeft')move(-1);if(ev.key==='ArrowRight')move(1)});
    let x=0;
    lightbox.addEventListener('touchstart',ev=>{x=ev.touches[0]?.clientX||0},{passive:true});
    lightbox.addEventListener('touchend',ev=>{const d=(ev.changedTouches[0]?.clientX||0)-x;if(Math.abs(d)>55)move(d<0?1:-1)},{passive:true});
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
    let animationId = null;
    const lowPower = window.matchMedia('(max-width: 640px)').matches || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * DPR);
      canvas.height = Math.round(height * DPR);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      const count = lowPower ? Math.max(14,Math.min(25,Math.floor(width/32))) : Math.max(26,Math.min(62,Math.floor(width/24)));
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
      animationId = requestAnimationFrame(draw);
    };
    const handleVisibility = () => {
      if (document.hidden) {if (animationId !== null) cancelAnimationFrame(animationId);animationId=null;}
      else if (animationId === null) {animationId=requestAnimationFrame(draw);}
    };
    document.addEventListener('visibilitychange',handleVisibility);
    window.addEventListener('resize', resize, { passive: true });
    resize();
    if (!document.hidden) animationId=requestAnimationFrame(draw);
  }

  applyLanguage(root.dataset.lang || 'zh-CN');
  refreshAutoTheme();
  void loadAssetManifest();
})();
