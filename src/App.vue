<script setup>
import { computed, onMounted, ref } from 'vue'

const CONFIG = {
  appName: 'HuLa',
  tagline: '简单、私有、跨平台的即时通讯',
  description: '为小团队和朋友准备的自托管聊天客户端。下载对应平台版本，即刻连接你的私有服务。',
  website: 'https://chat.example.com',
  version: 'v1.0.0',
  updatedAt: '2026-10-07',

  // true = 显示；false = 隐藏
  showHeroBadges: true,
  showFeatures: true,
  showAllDownloads: true,
  showShare: true,
  showFooter: true,

  downloads: [
    {
      id: 'windows-exe',
      platform: 'Windows',
      format: 'EXE',
      label: 'Windows 安装版',
      desc: '适用于 Windows 10 / 11 · x64',
      href: '/app/pc.exe',
      enabled: true,
      primary: true,
      icon: 'windows'
    },
    {
      id: 'windows-msi',
      platform: 'Windows',
      format: 'MSI',
      label: 'Windows MSI',
      desc: '适合批量部署与静默安装',
      href: '/app/pc.msi',
      enabled: true,
      icon: 'windows'
    },
    {
      id: 'android-apk',
      platform: 'Android',
      format: 'APK',
      label: 'Android',
      desc: 'Android 8.0 及以上',
      href: '/app/anzhuo.apk',
      enabled: true,
      primary: true,
      icon: 'android'
    },
    {
      id: 'mac-dmg',
      platform: 'macOS',
      format: 'DMG',
      label: 'macOS',
      desc: 'Apple Silicon / Intel',
      href: '/app/mac.dmg',
      enabled: false,
      icon: 'apple'
    },
    {
      id: 'linux-appimage',
      platform: 'Linux',
      format: 'AppImage',
      label: 'Linux AppImage',
      desc: '多数桌面 Linux 发行版',
      href: '/app/linux.AppImage',
      enabled: false,
      icon: 'linux'
    },
    {
      id: 'linux-deb',
      platform: 'Linux',
      format: 'DEB',
      label: 'Linux DEB',
      desc: 'Ubuntu / Debian',
      href: '/app/linux.deb',
      enabled: false,
      icon: 'linux'
    },
    {
      id: 'ios',
      platform: 'iOS',
      format: 'IPA',
      label: 'iPhone / iPad',
      desc: 'iOS / iPadOS',
      href: '/app/ios.ipa',
      enabled: false,
      icon: 'apple'
    }
  ]
}

const copied = ref(false)
const os = ref('other')

onMounted(() => {
  const ua = navigator.userAgent.toLowerCase()
  if (ua.includes('windows')) os.value = 'windows'
  else if (ua.includes('android')) os.value = 'android'
  else if (ua.includes('iphone') || ua.includes('ipad')) os.value = 'ios'
  else if (ua.includes('mac os')) os.value = 'mac'
  else if (ua.includes('linux')) os.value = 'linux'
})

const enabledDownloads = computed(() => CONFIG.downloads.filter(i => i.enabled))

const recommended = computed(() => {
  const map = {
    windows: ['windows-exe', 'windows-msi'],
    android: ['android-apk'],
    mac: ['mac-dmg'],
    ios: ['ios'],
    linux: ['linux-appimage', 'linux-deb']
  }
  const ids = map[os.value] || []
  return enabledDownloads.value.find(i => ids.includes(i.id)) || enabledDownloads.value.find(i => i.primary) || enabledDownloads.value[0]
})

const otherDownloads = computed(() =>
  enabledDownloads.value.filter(i => !recommended.value || i.id !== recommended.value.id)
)

function download(item) {
  if (!item?.href) return
  window.location.href = item.href
}

async function copyLink() {
  const url = CONFIG.website === 'https://chat.example.com' ? window.location.href : CONFIG.website
  try {
    await navigator.clipboard.writeText(url)
    copied.value = true
    setTimeout(() => (copied.value = false), 1600)
  } catch {
    window.prompt('复制此链接：', url)
  }
}

function iconSvg(type) {
  const icons = {
    windows: `<svg viewBox="0 0 24 24"><path d="M3 5.2 10.4 4v7H3V5.2Zm8.4-1.4L21 2.4V11h-9.6V3.8ZM3 12h7.4v7L3 17.8V12Zm8.4 0H21v8.6l-9.6-1.4V12Z"/></svg>`,
    android: `<svg viewBox="0 0 24 24"><path d="m7.2 6.1-1.4-2a.5.5 0 0 1 .8-.6l1.5 2.1A8.7 8.7 0 0 1 12 4.7c1.4 0 2.7.3 3.9.9l1.5-2.1a.5.5 0 1 1 .8.6l-1.4 2A7.5 7.5 0 0 1 20 12H4a7.5 7.5 0 0 1 3.2-5.9ZM8.2 9.4a.8.8 0 1 0 0-1.6.8.8 0 0 0 0 1.6Zm7.6 0a.8.8 0 1 0 0-1.6.8.8 0 0 0 0 1.6ZM4 13h16v5.4a1.6 1.6 0 0 1-1.6 1.6H5.6A1.6 1.6 0 0 1 4 18.4V13Z"/></svg>`,
    apple: `<svg viewBox="0 0 24 24"><path d="M16.7 12.5c0-2 1.6-3 1.7-3.1a3.7 3.7 0 0 0-2.9-1.6c-1.2-.1-2.4.7-3 .7-.6 0-1.5-.7-2.6-.7-1.3 0-2.6.8-3.3 2-1.4 2.5-.4 6.2 1 8.2.7 1 1.5 2.1 2.6 2 1 0 1.4-.6 2.7-.6 1.2 0 1.6.6 2.7.6 1.1 0 1.8-1 2.5-2a8.8 8.8 0 0 0 1.1-2.3 3.6 3.6 0 0 1-2.5-3.2Zm-2-6c.6-.7 1-1.7.9-2.7-.9 0-2 .6-2.6 1.3-.6.7-1 1.7-.9 2.6 1 .1 2-.5 2.6-1.2Z"/></svg>`,
    linux: `<svg viewBox="0 0 24 24"><path d="M12 2c-2.3 0-4 2.1-4 5.2 0 1.7.4 2.7-.4 4-1 1.5-2.6 3.7-2.2 5.6.2 1 1 1.4 1.9 1.1.7 2 2.3 3.1 4.7 3.1s4-1.1 4.7-3.1c.9.3 1.7-.1 1.9-1.1.4-1.9-1.2-4.1-2.2-5.6-.8-1.3-.4-2.3-.4-4C16 4.1 14.3 2 12 2Zm-1.6 5.4c-.5 0-.8-.5-.8-1.1 0-.7.3-1.2.8-1.2s.9.5.9 1.2c0 .6-.4 1.1-.9 1.1Zm3.2 0c-.5 0-.9-.5-.9-1.1 0-.7.4-1.2.9-1.2s.8.5.8 1.2c0 .6-.3 1.1-.8 1.1Z"/></svg>`
  }
  return icons[type] || icons.windows
}
</script>

<template>
  <div class="page-shell">
    <div class="grid-bg"></div>

    <header class="nav container">
      <a class="brand" href="#">
        <span class="brand-mark">H</span>
        <span>{{ CONFIG.appName }}</span>
      </a>
      <div class="nav-actions">
        <span class="version-chip">{{ CONFIG.version }}</span>
        <button v-if="CONFIG.showShare" class="btn btn-ghost btn-sm" @click="copyLink">
          {{ copied ? '已复制' : '分享' }}
        </button>
      </div>
    </header>

    <main>
      <section class="hero container">
        <div class="hero-copy">
          <div v-if="CONFIG.showHeroBadges" class="eyebrow">
            <span class="status-dot"></span>
            私有部署 · 多平台 · 轻量
          </div>

          <h1>
            一个更安静的
            <span>聊天空间</span>
          </h1>

          <p class="hero-desc">{{ CONFIG.description }}</p>

          <div v-if="recommended" class="hero-actions">
            <button class="btn btn-primary btn-lg" @click="download(recommended)">
              <span class="download-icon" v-html="iconSvg(recommended.icon)"></span>
              下载 {{ recommended.label }}
              <span class="arrow">→</span>
            </button>
            <a href="#downloads" class="btn btn-secondary btn-lg">其他平台</a>
          </div>

          <p v-if="recommended" class="meta-line">
            {{ recommended.desc }} · {{ CONFIG.version }} · 更新于 {{ CONFIG.updatedAt }}
          </p>
        </div>

        <div class="hero-art" aria-hidden="true">
          <div class="orb orb-a"></div>
          <div class="orb orb-b"></div>
          <div class="app-window">
            <div class="window-top">
              <div class="traffic"><i></i><i></i><i></i></div>
              <div class="window-title">HuLa</div>
              <div></div>
            </div>
            <div class="window-body">
              <aside class="sidebar">
                <div class="avatar a1">L</div>
                <div class="side-pill active"></div>
                <div class="side-pill"></div>
                <div class="side-pill"></div>
              </aside>
              <div class="conversation">
                <div class="chat-head">
                  <div>
                    <strong>私人会话</strong>
                    <small>在线</small>
                  </div>
                  <span class="head-dot"></span>
                </div>
                <div class="messages">
                  <div class="message received">服务器已经部署好了。</div>
                  <div class="message sent">客户端也准备连接 👋</div>
                  <div class="message received short">很好。</div>
                </div>
                <div class="composer">
                  <span>输入消息…</span>
                  <button>↑</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section v-if="CONFIG.showFeatures" class="features container">
        <article>
          <div class="feature-icon">⌁</div>
          <h3>私有服务</h3>
          <p>客户端连接你自己的服务节点，部署和数据路径由你掌控。</p>
        </article>
        <article>
          <div class="feature-icon">◫</div>
          <h3>多端统一</h3>
          <p>Windows、Android 与更多平台可以按需开放下载。</p>
        </article>
        <article>
          <div class="feature-icon">↯</div>
          <h3>直接下载</h3>
          <p>不绕应用商店，下载页自动识别设备并推荐最合适版本。</p>
        </article>
      </section>

      <section v-if="CONFIG.showAllDownloads" id="downloads" class="downloads container">
        <div class="section-head">
          <div>
            <span class="section-kicker">DOWNLOADS</span>
            <h2>选择你的平台</h2>
          </div>
          <p>所有平台入口都由顶部 CONFIG 中的 enabled 控制。</p>
        </div>

        <div class="download-grid">
          <button
            v-for="item in enabledDownloads"
            :key="item.id"
            class="download-card"
            @click="download(item)"
          >
            <span class="platform-icon" v-html="iconSvg(item.icon)"></span>
            <span class="card-copy">
              <strong>{{ item.label }}</strong>
              <small>{{ item.desc }}</small>
            </span>
            <span class="format">{{ item.format }}</span>
            <span class="chevron">↗</span>
          </button>
        </div>
      </section>

      <section class="notice container">
        <div>
          <strong>首次安装提示</strong>
          <p>自托管测试版本可能触发系统安全提示，请确认安装包来自本页面后继续。</p>
        </div>
        <span>SHA256 可选展示</span>
      </section>
    </main>

    <footer v-if="CONFIG.showFooter" class="footer container">
      <span>© 2026 {{ CONFIG.appName }}</span>
      <div>
        <a href="#">隐私</a>
        <a href="#">服务状态</a>
        <a href="#">联系</a>
      </div>
    </footer>
  </div>
</template>

<style>
:root {
  color-scheme: dark;
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI",
    "PingFang SC", "Microsoft YaHei", sans-serif;
  background: #09090b;
  color: #fafafa;
  font-synthesis: none;
  text-rendering: optimizeLegibility;
}

* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body { margin: 0; min-width: 320px; background: #09090b; }
button, a { font: inherit; }
button { color: inherit; }
a { color: inherit; text-decoration: none; }

.page-shell {
  position: relative;
  min-height: 100vh;
  overflow: hidden;
  background:
    radial-gradient(circle at 72% 12%, rgba(120,119,198,.12), transparent 26%),
    radial-gradient(circle at 18% 30%, rgba(255,255,255,.04), transparent 22%),
    #09090b;
}

.grid-bg {
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: .28;
  background-image:
    linear-gradient(rgba(255,255,255,.035) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,.035) 1px, transparent 1px);
  background-size: 42px 42px;
  mask-image: linear-gradient(to bottom, black, transparent 70%);
}

.container {
  width: min(1180px, calc(100% - 40px));
  margin: 0 auto;
  position: relative;
  z-index: 1;
}

.nav {
  height: 76px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-weight: 700;
  letter-spacing: -.02em;
}

.brand-mark {
  width: 34px;
  height: 34px;
  border: 1px solid #3f3f46;
  border-radius: 10px;
  display: grid;
  place-items: center;
  background: linear-gradient(180deg, #18181b, #0f0f11);
  box-shadow: inset 0 1px rgba(255,255,255,.08);
}

.nav-actions { display: flex; align-items: center; gap: 10px; }
.version-chip {
  color: #a1a1aa;
  border: 1px solid #27272a;
  border-radius: 999px;
  padding: 7px 11px;
  font-size: 12px;
  background: rgba(24,24,27,.7);
}

.hero {
  min-height: 660px;
  padding: 70px 0 70px;
  display: grid;
  grid-template-columns: 1.03fr .97fr;
  gap: 70px;
  align-items: center;
}

.hero-copy { max-width: 650px; }
.eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  border: 1px solid #27272a;
  background: rgba(24,24,27,.65);
  border-radius: 999px;
  padding: 8px 12px;
  color: #d4d4d8;
  font-size: 13px;
}
.status-dot {
  width: 7px; height: 7px; border-radius: 999px;
  background: #fafafa; box-shadow: 0 0 0 4px rgba(255,255,255,.08);
}

h1 {
  margin: 24px 0 18px;
  font-size: clamp(48px, 6vw, 82px);
  line-height: .98;
  letter-spacing: -.065em;
  font-weight: 750;
}
h1 span {
  color: #a1a1aa;
  display: block;
}

.hero-desc {
  max-width: 600px;
  font-size: clamp(16px, 1.5vw, 19px);
  line-height: 1.8;
  color: #a1a1aa;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 30px;
}

.btn {
  border: 1px solid #27272a;
  border-radius: 10px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  cursor: pointer;
  transition: .18s ease;
}
.btn:hover { transform: translateY(-1px); }
.btn-sm { padding: 8px 12px; font-size: 13px; }
.btn-lg { padding: 13px 18px; min-height: 48px; font-weight: 650; }
.btn-primary { background: #fafafa; color: #09090b; border-color: #fafafa; }
.btn-primary:hover { background: #e4e4e7; }
.btn-secondary, .btn-ghost { background: rgba(24,24,27,.72); color: #fafafa; }
.btn-secondary:hover, .btn-ghost:hover { background: #18181b; border-color: #3f3f46; }
.arrow { font-size: 18px; margin-left: 2px; }
.download-icon, .platform-icon { display: inline-flex; }
.download-icon svg { width: 18px; height: 18px; fill: currentColor; }

.meta-line {
  margin-top: 14px;
  color: #71717a;
  font-size: 12px;
}

.hero-art { position: relative; min-height: 480px; display: grid; place-items: center; }
.orb { position: absolute; border-radius: 999px; filter: blur(45px); opacity: .3; }
.orb-a { width: 280px; height: 280px; background: #52525b; top: 25px; right: 20px; }
.orb-b { width: 180px; height: 180px; background: #27272a; bottom: 10px; left: 20px; }

.app-window {
  width: min(520px, 100%);
  aspect-ratio: 1.13;
  border: 1px solid #2f2f33;
  border-radius: 20px;
  overflow: hidden;
  background: rgba(15,15,17,.93);
  box-shadow: 0 40px 100px rgba(0,0,0,.55), inset 0 1px rgba(255,255,255,.05);
  transform: perspective(1200px) rotateY(-5deg) rotateX(2deg);
  backdrop-filter: blur(18px);
}

.window-top {
  height: 46px;
  padding: 0 15px;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  border-bottom: 1px solid #27272a;
}
.traffic { display: flex; gap: 6px; }
.traffic i { width: 8px; height: 8px; border-radius: 50%; background: #3f3f46; }
.window-title { color: #71717a; font-size: 12px; }

.window-body { height: calc(100% - 46px); display: grid; grid-template-columns: 70px 1fr; }
.sidebar {
  border-right: 1px solid #27272a;
  padding: 14px 12px;
  display: flex; flex-direction: column; align-items: center; gap: 16px;
}
.avatar {
  width: 36px; height: 36px; border-radius: 11px;
  display: grid; place-items: center;
  background: #fafafa; color: #09090b; font-weight: 800;
}
.side-pill { width: 30px; height: 30px; border-radius: 9px; background: #18181b; border: 1px solid #27272a; }
.side-pill.active { background: #27272a; }

.conversation { min-width: 0; display: flex; flex-direction: column; }
.chat-head {
  height: 64px; border-bottom: 1px solid #27272a;
  display: flex; justify-content: space-between; align-items: center;
  padding: 0 18px;
}
.chat-head strong { display: block; font-size: 13px; }
.chat-head small { color: #71717a; font-size: 10px; }
.head-dot { width: 8px; height: 8px; border-radius: 50%; background: #d4d4d8; }

.messages { flex: 1; padding: 24px 20px; display: flex; flex-direction: column; gap: 14px; justify-content: center; }
.message {
  max-width: 74%; padding: 11px 13px; border-radius: 13px;
  font-size: 12px; line-height: 1.5;
}
.received { align-self: flex-start; background: #18181b; border: 1px solid #27272a; color: #d4d4d8; }
.sent { align-self: flex-end; background: #fafafa; color: #09090b; }
.short { max-width: 30%; }

.composer {
  margin: 0 16px 16px;
  min-height: 46px;
  border: 1px solid #27272a;
  border-radius: 12px;
  background: #111113;
  display: flex; align-items: center; justify-content: space-between;
  padding: 7px 8px 7px 13px;
  color: #52525b; font-size: 11px;
}
.composer button {
  width: 30px; height: 30px; border-radius: 9px; border: 0;
  background: #fafafa; color: #09090b; cursor: default;
}

.features {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  border: 1px solid #27272a;
  border-radius: 16px;
  overflow: hidden;
  background: rgba(9,9,11,.58);
}
.features article { padding: 26px; }
.features article + article { border-left: 1px solid #27272a; }
.feature-icon {
  width: 36px; height: 36px; display: grid; place-items: center;
  border: 1px solid #27272a; border-radius: 10px; background: #111113;
  color: #d4d4d8;
}
.features h3 { font-size: 15px; margin: 16px 0 7px; }
.features p { margin: 0; color: #71717a; font-size: 13px; line-height: 1.7; }

.downloads { padding: 110px 0 30px; }
.section-head {
  display: flex; align-items: end; justify-content: space-between; gap: 30px;
  margin-bottom: 24px;
}
.section-kicker { font-size: 11px; letter-spacing: .18em; color: #71717a; }
.section-head h2 { margin: 8px 0 0; font-size: clamp(28px, 3vw, 42px); letter-spacing: -.04em; }
.section-head p { max-width: 420px; margin: 0; color: #71717a; font-size: 13px; line-height: 1.7; }

.download-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
.download-card {
  width: 100%;
  text-align: left;
  background: rgba(17,17,19,.86);
  border: 1px solid #27272a;
  border-radius: 14px;
  min-height: 92px;
  padding: 16px;
  display: grid;
  grid-template-columns: 44px 1fr auto auto;
  gap: 14px;
  align-items: center;
  cursor: pointer;
  transition: .18s ease;
}
.download-card:hover { border-color: #52525b; background: #151518; transform: translateY(-1px); }
.platform-icon {
  width: 44px; height: 44px; border-radius: 11px;
  display: grid; place-items: center;
  background: #09090b; border: 1px solid #27272a;
}
.platform-icon svg { width: 22px; height: 22px; fill: #e4e4e7; }
.card-copy { display: flex; flex-direction: column; gap: 4px; }
.card-copy strong { font-size: 14px; }
.card-copy small { color: #71717a; font-size: 12px; }
.format { font-size: 10px; color: #a1a1aa; border: 1px solid #27272a; border-radius: 6px; padding: 4px 6px; }
.chevron { color: #71717a; font-size: 16px; }

.notice {
  margin-top: 22px;
  border-top: 1px solid #27272a;
  border-bottom: 1px solid #27272a;
  padding: 24px 0;
  display: flex; justify-content: space-between; gap: 30px; align-items: center;
}
.notice strong { font-size: 13px; }
.notice p { margin: 6px 0 0; color: #71717a; font-size: 12px; }
.notice > span { color: #52525b; font-size: 11px; }

.footer {
  min-height: 120px;
  display: flex; align-items: center; justify-content: space-between;
  color: #52525b; font-size: 12px;
}
.footer div { display: flex; gap: 18px; }
.footer a:hover { color: #a1a1aa; }

@media (max-width: 900px) {
  .hero { grid-template-columns: 1fr; gap: 24px; padding-top: 40px; }
  .hero-art { min-height: 420px; }
  .app-window { width: min(620px, 96%); transform: none; }
  .features { grid-template-columns: 1fr; }
  .features article + article { border-left: 0; border-top: 1px solid #27272a; }
}

@media (max-width: 680px) {
  .container { width: min(100% - 28px, 1180px); }
  .nav { height: 66px; }
  .version-chip { display: none; }
  .hero { min-height: auto; padding: 52px 0 44px; }
  h1 { font-size: clamp(44px, 13vw, 64px); }
  .hero-desc { font-size: 15px; }
  .hero-actions { flex-direction: column; }
  .hero-actions .btn { width: 100%; }
  .hero-art { min-height: 330px; }
  .app-window { aspect-ratio: 1.05; border-radius: 16px; }
  .window-body { grid-template-columns: 52px 1fr; }
  .sidebar { padding-inline: 8px; }
  .avatar { width: 32px; height: 32px; }
  .side-pill { width: 27px; height: 27px; }
  .messages { padding-inline: 12px; }
  .message { max-width: 86%; font-size: 11px; }
  .section-head { align-items: flex-start; flex-direction: column; }
  .download-grid { grid-template-columns: 1fr; }
  .download-card { grid-template-columns: 40px 1fr auto; }
  .chevron { display: none; }
  .notice { align-items: flex-start; flex-direction: column; }
  .footer { align-items: flex-start; flex-direction: column; justify-content: center; gap: 16px; padding: 30px 0; }
}

@media (max-width: 420px) {
  .grid-bg { background-size: 30px 30px; }
  .hero-art { min-height: 290px; }
  .app-window { width: 100%; }
  .window-top { height: 40px; }
  .window-body { height: calc(100% - 40px); }
  .chat-head { height: 54px; }
  .messages { padding-block: 12px; gap: 8px; }
  .composer { min-height: 40px; margin: 0 10px 10px; }
}
</style>
