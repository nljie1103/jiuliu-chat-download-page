<script setup>
import { computed, onMounted, ref } from 'vue'

const CONFIG = {
  appName: 'HuLa',
  owner: '九流网络',
  website: 'https://chat.jiuliu.org',
  version: 'v3.0.9',
  updatedAt: '2026-10-07',
  showDisabledPlatforms: true,
  downloads: [
    {
      id: 'windows-exe',
      platform: 'Windows',
      format: 'EXE',
      label: 'Windows 安装版',
      desc: 'Windows 10 / 11 · x64',
      note: '推荐',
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
      note: '企业部署',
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
      note: '直接安装',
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
      note: '即将推出',
      href: '/app/mac.dmg',
      enabled: false,
      icon: 'apple'
    },
    {
      id: 'linux-appimage',
      platform: 'Linux',
      format: 'AppImage',
      label: 'Linux',
      desc: '主流桌面 Linux 发行版',
      note: '计划中',
      href: '/app/linux.AppImage',
      enabled: false,
      icon: 'linux'
    },
    {
      id: 'ios',
      platform: 'iOS',
      format: 'IPA',
      label: 'iPhone / iPad',
      desc: 'iOS / iPadOS',
      note: '计划中',
      href: '/app/ios.ipa',
      enabled: false,
      icon: 'apple'
    }
  ]
}

const os = ref('other')
const copied = ref(false)
const openFaq = ref(0)

onMounted(() => {
  const ua = navigator.userAgent.toLowerCase()
  if (ua.includes('windows')) os.value = 'windows'
  else if (ua.includes('android')) os.value = 'android'
  else if (ua.includes('iphone') || ua.includes('ipad')) os.value = 'ios'
  else if (ua.includes('mac os')) os.value = 'mac'
  else if (ua.includes('linux')) os.value = 'linux'
})

const enabledDownloads = computed(() => CONFIG.downloads.filter((item) => item.enabled))
const visibleDownloads = computed(() =>
  CONFIG.showDisabledPlatforms ? CONFIG.downloads : CONFIG.downloads.filter((item) => item.enabled)
)

const recommended = computed(() => {
  const map = {
    windows: ['windows-exe', 'windows-msi'],
    android: ['android-apk'],
    mac: ['mac-dmg'],
    ios: ['ios'],
    linux: ['linux-appimage']
  }
  const ids = map[os.value] || []
  return (
    enabledDownloads.value.find((item) => ids.includes(item.id)) ||
    enabledDownloads.value.find((item) => item.primary) ||
    enabledDownloads.value[0]
  )
})

function download(item) {
  if (!item?.enabled || !item?.href) return
  window.location.href = item.href
}

async function copyLink() {
  const url = CONFIG.website || window.location.href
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
    windows: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5.2 10.4 4v7H3V5.2Zm8.4-1.4L21 2.4V11h-9.6V3.8ZM3 12h7.4v7L3 17.8V12Zm8.4 0H21v8.6l-9.6-1.4V12Z"/></svg>`,
    android: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7.2 6.1-1.4-2a.5.5 0 0 1 .8-.6l1.5 2.1A8.7 8.7 0 0 1 12 4.7c1.4 0 2.7.3 3.9.9l1.5-2.1a.5.5 0 1 1 .8.6l-1.4 2A7.5 7.5 0 0 1 20 12H4a7.5 7.5 0 0 1 3.2-5.9ZM8.2 9.4a.8.8 0 1 0 0-1.6.8.8 0 0 0 0 1.6Zm7.6 0a.8.8 0 1 0 0-1.6.8.8 0 0 0 0 1.6ZM4 13h16v5.4a1.6 1.6 0 0 1-1.6 1.6H5.6A1.6 1.6 0 0 1 4 18.4V13Z"/></svg>`,
    apple: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16.7 12.5c0-2 1.6-3 1.7-3.1a3.7 3.7 0 0 0-2.9-1.6c-1.2-.1-2.4.7-3 .7-.6 0-1.5-.7-2.6-.7-1.3 0-2.6.8-3.3 2-1.4 2.5-.4 6.2 1 8.2.7 1 1.5 2.1 2.6 2 1 0 1.4-.6 2.7-.6 1.2 0 1.6.6 2.7.6 1.1 0 1.8-1 2.5-2a8.8 8.8 0 0 0 1.1-2.3 3.6 3.6 0 0 1-2.5-3.2Zm-2-6c.6-.7 1-1.7.9-2.7-.9 0-2 .6-2.6 1.3-.6.7-1 1.7-.9 2.6 1 .1 2-.5 2.6-1.2Z"/></svg>`,
    linux: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c-2.3 0-4 2.1-4 5.2 0 1.7.4 2.7-.4 4-1 1.5-2.6 3.7-2.2 5.6.2 1 1 1.4 1.9 1.1.7 2 2.3 3.1 4.7 3.1s4-1.1 4.7-3.1c.9.3 1.7-.1 1.9-1.1.4-1.9-1.2-4.1-2.2-5.6-.8-1.3-.4-2.3-.4-4C16 4.1 14.3 2 12 2Zm-1.6 5.4c-.5 0-.8-.5-.8-1.1 0-.7.3-1.2.8-1.2s.9.5.9 1.2c0 .6-.4 1.1-.9 1.1Zm3.2 0c-.5 0-.9-.5-.9-1.1 0-.7.4-1.2.9-1.2s.8.5.8 1.2c0 .6-.3 1.1-.8 1.1Z"/></svg>`
  }
  return icons[type] || icons.windows
}

const faqs = [
  {
    q: '这是官方 HuLa 客户端吗？',
    a: '页面用于分发你自己的 HuLa 客户端构建包。服务端、域名和客户端连接地址都由你自行维护。'
  },
  {
    q: '为什么安装时可能出现系统安全提示？',
    a: '自建或测试阶段的安装包如果尚未完成商业代码签名，Windows 或 Android 可能给出来源提示。请只从本页面下载并核对版本。'
  },
  {
    q: '自托管就等于端到端加密吗？',
    a: '不等于。自托管意味着服务器和数据路径由你控制；端到端加密是另一套加密机制，需要客户端与服务端额外实现。'
  }
]
</script>

<template>
  <div class="page-shell">
    <div class="ambient ambient-a"></div>
    <div class="ambient ambient-b"></div>
    <div class="mesh"></div>

    <header class="topbar container">
      <a class="brand" href="#top" aria-label="HuLa 首页">
        <span class="brand-logo">H</span>
        <span class="brand-copy">
          <strong>{{ CONFIG.appName }}</strong>
          <small>Private Chat</small>
        </span>
      </a>

      <nav class="nav-links" aria-label="页面导航">
        <a href="#downloads">下载</a>
        <a href="#features">功能</a>
        <a href="#guide">安装</a>
        <a href="#faq">FAQ</a>
      </nav>

      <div class="top-actions">
        <span class="version-pill"><i></i>{{ CONFIG.version }}</span>
        <button class="icon-btn" type="button" @click="copyLink" :aria-label="copied ? '已复制' : '复制页面链接'">
          <svg v-if="!copied" viewBox="0 0 24 24"><path d="M8 7V5a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-2v2a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4v-7a4 4 0 0 1 4-4h2Zm3-3a1 1 0 0 0-1 1v2h3a4 4 0 0 1 4 4v3h2a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1h-8Zm2 5H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h7a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2Z"/></svg>
          <svg v-else viewBox="0 0 24 24"><path d="m9.5 17.4-4.9-4.9 1.4-1.4 3.5 3.5 8.6-8.6 1.4 1.4-10 10Z"/></svg>
        </button>
      </div>
    </header>

    <main id="top">
      <section class="hero container">
        <div class="hero-copy">
          <div class="hero-badge">
            <span class="pulse"></span>
            私有部署 · 自有服务器 · 多端连接
          </div>

          <h1>
            属于你们自己的
            <span class="gradient-text">聊天空间。</span>
          </h1>

          <p class="hero-desc">
            为朋友和小团队准备的 HuLa 私有聊天客户端。服务器、域名与数据路径由你掌控，
            Windows 和 Android 版本可直接下载使用。
          </p>

          <div v-if="recommended" class="hero-actions">
            <button class="primary-download" type="button" @click="download(recommended)">
              <span class="btn-icon" v-html="iconSvg(recommended.icon)"></span>
              <span class="btn-copy">
                <small>推荐下载</small>
                <strong>{{ recommended.label }}</strong>
              </span>
              <span class="btn-arrow">↓</span>
            </button>
            <a class="secondary-btn" href="#downloads">
              查看全部平台
              <span>↘</span>
            </a>
          </div>

          <div class="hero-meta">
            <span><b>当前版本</b>{{ CONFIG.version }}</span>
            <span><b>更新时间</b>{{ CONFIG.updatedAt }}</span>
            <span><b>连接方式</b>HTTPS / WSS</span>
          </div>
        </div>

        <div class="hero-stage" aria-label="HuLa 客户端界面示意">
          <div class="stage-ring ring-one"></div>
          <div class="stage-ring ring-two"></div>

          <div class="floating-card fc-top">
            <span class="mini-avatar">L</span>
            <div><strong>Leon</strong><small>刚刚上线</small></div>
            <i></i>
          </div>

          <div class="app-mockup">
            <div class="mock-titlebar">
              <div class="mock-brand"><span>H</span><strong>HuLa</strong></div>
              <div class="mock-window-actions"><i></i><i></i><i></i></div>
            </div>
            <div class="mock-body">
              <aside class="mock-sidebar">
                <span class="mock-profile">L</span>
                <button class="mock-tool active">⌁</button>
                <button class="mock-tool">◫</button>
                <button class="mock-tool">◎</button>
                <button class="mock-tool bottom">⚙</button>
              </aside>

              <section class="mock-chats">
                <div class="mock-search">⌕ <span>搜索</span></div>
                <div class="chat-row active">
                  <span class="chat-avatar violet">J</span>
                  <div><strong>九流小组</strong><small>客户端已经准备好了</small></div>
                  <time>11:28</time>
                </div>
                <div class="chat-row">
                  <span class="chat-avatar cyan">A</span>
                  <div><strong>Alex</strong><small>晚上上线测试一下</small></div>
                  <time>10:42</time>
                </div>
                <div class="chat-row">
                  <span class="chat-avatar amber">M</span>
                  <div><strong>Mia</strong><small>收到 👋</small></div>
                  <time>昨天</time>
                </div>
              </section>

              <section class="mock-conversation">
                <header>
                  <div><strong>九流小组</strong><small><i></i> 3 人在线</small></div>
                  <div class="conversation-actions"><span>⌕</span><span>•••</span></div>
                </header>
                <div class="mock-messages">
                  <div class="message-line left"><span class="tiny-avatar">J</span><p>新的私有服务器已经部署完成。</p></div>
                  <div class="message-line right"><p>这次 Gateway 也按官方架构来。</p></div>
                  <div class="message-line left"><span class="tiny-avatar">A</span><p>那就开始测试客户端吧 ✨</p></div>
                </div>
                <div class="mock-composer">
                  <span>＋</span><p>输入消息...</p><button>↑</button>
                </div>
              </section>
            </div>
          </div>

          <div class="floating-card fc-bottom">
            <div class="status-icon">✓</div>
            <div><strong>连接正常</strong><small>chat-api.jiuliu.org</small></div>
          </div>
        </div>
      </section>

      <section class="release-strip container" aria-label="版本信息">
        <div class="release-intro">
          <span class="release-dot"></span>
          <div><small>Latest Release</small><strong>{{ CONFIG.version }}</strong></div>
        </div>
        <div class="release-copy">Windows 与 Android 已开放下载，其他平台将按构建进度逐步提供。</div>
        <a href="#downloads">查看下载 <span>→</span></a>
      </section>

      <section id="downloads" class="section downloads container">
        <div class="section-heading">
          <div>
            <span class="kicker">DOWNLOAD</span>
            <h2>选择你的设备</h2>
          </div>
          <p>自动识别当前设备并优先推荐。不可用平台会保留入口，方便后续直接开启。</p>
        </div>

        <div class="download-layout">
          <article v-if="recommended" class="featured-download">
            <div class="featured-glow"></div>
            <span class="platform-large" v-html="iconSvg(recommended.icon)"></span>
            <div class="featured-copy">
              <span class="recommended-tag">为当前设备推荐</span>
              <h3>{{ recommended.label }}</h3>
              <p>{{ recommended.desc }}</p>
              <div class="featured-meta">
                <span>{{ recommended.format }}</span>
                <span>{{ CONFIG.version }}</span>
                <span>官方构建</span>
              </div>
            </div>
            <button type="button" @click="download(recommended)">立即下载 <span>↓</span></button>
          </article>

          <div class="download-list">
            <button
              v-for="item in visibleDownloads"
              :key="item.id"
              class="platform-row"
              :class="{ disabled: !item.enabled, active: recommended?.id === item.id }"
              type="button"
              :disabled="!item.enabled"
              @click="download(item)"
            >
              <span class="platform-icon" v-html="iconSvg(item.icon)"></span>
              <span class="platform-copy"><strong>{{ item.label }}</strong><small>{{ item.desc }}</small></span>
              <span class="platform-note">{{ item.note }}</span>
              <span class="platform-format">{{ item.format }}</span>
              <span class="row-arrow">{{ item.enabled ? '↗' : '—' }}</span>
            </button>
          </div>
        </div>
      </section>

      <section id="features" class="section container">
        <div class="section-heading compact">
          <div><span class="kicker">WHY HULA</span><h2>不是另一个公共聊天室</h2></div>
          <p>重点不是堆功能，而是把服务器、客户端和访问入口掌握在自己手里。</p>
        </div>

        <div class="bento-grid">
          <article class="bento-card bento-large">
            <div class="card-label"><span>01</span> SELF HOSTED</div>
            <h3>服务器由你自己维护</h3>
            <p>客户端连接你的 HuLa 服务端，域名、数据库、存储与访问策略都由你控制。</p>
            <div class="server-diagram">
              <div class="client-node"><span>H</span><small>Client</small></div>
              <div class="flow-line"><i></i><i></i><i></i></div>
              <div class="server-node"><span>▦</span><small>Gateway</small></div>
              <div class="flow-line"><i></i><i></i><i></i></div>
              <div class="server-node"><span>◉</span><small>Services</small></div>
            </div>
          </article>

          <article class="bento-card accent-card">
            <div class="card-label"><span>02</span> MULTI PLATFORM</div>
            <h3>一个入口，多端分发</h3>
            <p>下载页可根据 User-Agent 推荐 Windows、Android 等对应安装包。</p>
            <div class="device-icons"><span>⊞</span><span>◉</span><span>◆</span><span>⌘</span></div>
          </article>

          <article class="bento-card">
            <div class="card-label"><span>03</span> DIRECT</div>
            <h3>直接下载，不绕商店</h3>
            <p>安装包放在你自己的站点路径中，发布新版只需要替换文件和版本号。</p>
            <div class="speed-meter"><span></span><span></span><span></span><span></span><span></span></div>
          </article>

          <article class="bento-card bento-wide">
            <div class="card-label"><span>04</span> NETWORK</div>
            <div class="wide-copy"><h3>公网只暴露必要入口</h3><p>生产环境通过 HTTPS / WSS 访问 Gateway，其余数据库与基础服务保持在服务器内部。</p></div>
            <div class="network-pills"><span>HTTPS</span><span>WSS</span><span>Gateway</span><span>Private DB</span></div>
          </article>
        </div>
      </section>

      <section id="guide" class="section guide container">
        <div class="section-heading compact">
          <div><span class="kicker">GET STARTED</span><h2>三步开始使用</h2></div>
          <p>页面本身只负责分发客户端；连接服务器的配置由客户端构建时写入。</p>
        </div>

        <div class="steps">
          <article><span class="step-no">01</span><div><h3>下载客户端</h3><p>选择 Windows EXE / MSI 或 Android APK。</p></div></article>
          <article><span class="step-no">02</span><div><h3>完成安装</h3><p>首次运行时确认安装包来自本站并允许网络访问。</p></div></article>
          <article><span class="step-no">03</span><div><h3>登录私有服务</h3><p>客户端会连接预先配置好的 HuLa Gateway 地址。</p></div></article>
        </div>
      </section>

      <section id="faq" class="section faq container">
        <div class="faq-heading"><span class="kicker">FAQ</span><h2>常见问题</h2><p>把容易误解的地方先说清楚。</p></div>
        <div class="faq-list">
          <button
            v-for="(item, index) in faqs"
            :key="item.q"
            class="faq-item"
            type="button"
            :class="{ open: openFaq === index }"
            @click="openFaq = openFaq === index ? -1 : index"
          >
            <span class="faq-index">0{{ index + 1 }}</span>
            <span class="faq-content"><strong>{{ item.q }}</strong><span>{{ item.a }}</span></span>
            <span class="faq-plus">+</span>
          </button>
        </div>
      </section>

      <section class="final-cta container">
        <div class="cta-noise"></div>
        <div class="cta-copy"><span class="kicker">READY</span><h2>下载客户端，连接你的 HuLa。</h2><p>{{ CONFIG.version }} · 更新于 {{ CONFIG.updatedAt }}</p></div>
        <button v-if="recommended" type="button" @click="download(recommended)"><span v-html="iconSvg(recommended.icon)"></span>下载 {{ recommended.label }}</button>
      </section>
    </main>

    <footer class="footer container">
      <div class="footer-brand"><span class="brand-logo small">H</span><div><strong>{{ CONFIG.appName }}</strong><small>{{ CONFIG.owner }}</small></div></div>
      <p>自托管聊天客户端分发页</p>
      <div class="footer-links"><a href="#downloads">下载</a><a href="#faq">帮助</a><button type="button" @click="copyLink">{{ copied ? '已复制' : '分享页面' }}</button></div>
    </footer>
  </div>
</template>

<style>
:root {
  color-scheme: dark;
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
  color: #f7f7fb;
  background: #07080c;
  font-synthesis: none;
  text-rendering: optimizeLegibility;
  --bg: #07080c;
  --panel: rgba(17, 18, 25, .72);
  --panel-strong: rgba(18, 20, 30, .94);
  --line: rgba(255,255,255,.085);
  --line-strong: rgba(255,255,255,.15);
  --muted: #8d91a2;
  --soft: #b7bac7;
  --violet: #8b5cf6;
  --violet-2: #6d5dfc;
  --cyan: #28d7e4;
  --pink: #d86cff;
}

* { box-sizing: border-box; }
html { scroll-behavior: smooth; background: var(--bg); }
body { margin: 0; min-width: 320px; background: var(--bg); }
button, a { font: inherit; }
button { color: inherit; }
a { color: inherit; text-decoration: none; }
button:focus-visible, a:focus-visible { outline: 2px solid #8b5cf6; outline-offset: 3px; }

.page-shell { min-height: 100vh; overflow: hidden; position: relative; background: linear-gradient(180deg, #08090e 0%, #07080c 52%, #090910 100%); }
.mesh { position: absolute; inset: 0; pointer-events: none; opacity: .33; background-image: linear-gradient(rgba(255,255,255,.024) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.024) 1px, transparent 1px); background-size: 48px 48px; mask-image: linear-gradient(to bottom, rgba(0,0,0,.95), transparent 56%); }
.ambient { position: absolute; pointer-events: none; border-radius: 50%; filter: blur(90px); opacity: .23; }
.ambient-a { width: 620px; height: 620px; background: #6d28d9; top: -270px; right: 5%; }
.ambient-b { width: 420px; height: 420px; background: #0891b2; top: 480px; left: -220px; opacity: .12; }
.container { width: min(1220px, calc(100% - 48px)); margin: 0 auto; position: relative; z-index: 2; }

.topbar { height: 84px; display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; border-bottom: 1px solid rgba(255,255,255,.055); }
.brand { justify-self: start; display: inline-flex; align-items: center; gap: 11px; }
.brand-logo { width: 38px; height: 38px; display: grid; place-items: center; border-radius: 12px; font-weight: 820; font-size: 15px; color: white; background: linear-gradient(145deg, #a97cff, #6845ff 55%, #2876ff); box-shadow: 0 12px 34px rgba(111, 76, 255, .28), inset 0 1px rgba(255,255,255,.35); }
.brand-logo.small { width: 32px; height: 32px; border-radius: 10px; }
.brand-copy { display: flex; flex-direction: column; line-height: 1.08; }
.brand-copy strong { font-size: 15px; letter-spacing: -.02em; }
.brand-copy small { margin-top: 5px; color: #707485; font-size: 9px; text-transform: uppercase; letter-spacing: .14em; }
.nav-links { display: flex; align-items: center; gap: 8px; padding: 4px; border: 1px solid rgba(255,255,255,.06); border-radius: 999px; background: rgba(13,14,20,.5); backdrop-filter: blur(18px); }
.nav-links a { padding: 7px 13px; border-radius: 999px; color: #8f93a4; font-size: 12px; transition: .18s ease; }
.nav-links a:hover { color: #fff; background: rgba(255,255,255,.055); }
.top-actions { justify-self: end; display: flex; align-items: center; gap: 9px; }
.version-pill { height: 34px; display: inline-flex; align-items: center; gap: 8px; padding: 0 12px; border: 1px solid var(--line); border-radius: 999px; color: #a9acba; font-size: 11px; background: rgba(14,15,22,.62); }
.version-pill i { width: 6px; height: 6px; border-radius: 50%; background: #4ade80; box-shadow: 0 0 0 4px rgba(74,222,128,.09); }
.icon-btn { width: 34px; height: 34px; display: grid; place-items: center; border: 1px solid var(--line); border-radius: 10px; background: rgba(14,15,22,.62); cursor: pointer; transition: .18s ease; }
.icon-btn:hover { border-color: var(--line-strong); background: rgba(255,255,255,.055); transform: translateY(-1px); }
.icon-btn svg { width: 15px; height: 15px; fill: #b8bac7; }

.hero { min-height: 720px; padding: 76px 0 74px; display: grid; grid-template-columns: .92fr 1.08fr; gap: 76px; align-items: center; }
.hero-copy { max-width: 590px; }
.hero-badge { width: max-content; display: inline-flex; align-items: center; gap: 10px; padding: 8px 12px; border: 1px solid rgba(152,111,255,.2); border-radius: 999px; color: #b8afd6; background: rgba(86,57,154,.09); font-size: 12px; }
.pulse { width: 7px; height: 7px; border-radius: 50%; background: #9f7aea; box-shadow: 0 0 0 5px rgba(159,122,234,.1); }
h1 { margin: 25px 0 20px; font-size: clamp(54px, 5.8vw, 84px); line-height: .98; letter-spacing: -.064em; font-weight: 760; }
.gradient-text { display: block; padding-bottom: 8px; background: linear-gradient(100deg, #ffffff 0%, #b9b3ff 30%, #a26eff 62%, #55ddec 100%); -webkit-background-clip: text; background-clip: text; color: transparent; }
.hero-desc { margin: 0; color: #9296a8; font-size: 17px; line-height: 1.85; max-width: 570px; }
.hero-actions { display: flex; align-items: stretch; gap: 12px; margin-top: 34px; }
.primary-download { min-width: 238px; min-height: 60px; display: grid; grid-template-columns: 36px 1fr 20px; gap: 11px; align-items: center; text-align: left; padding: 9px 13px; border: 1px solid rgba(255,255,255,.25); border-radius: 15px; color: #0a0b10; background: linear-gradient(180deg, #fff, #e9e9f0); cursor: pointer; box-shadow: 0 16px 50px rgba(255,255,255,.08); transition: .2s ease; }
.primary-download:hover { transform: translateY(-2px); box-shadow: 0 20px 60px rgba(111,76,255,.18); }
.btn-icon { width: 36px; height: 36px; display: grid; place-items: center; border-radius: 10px; background: #101119; color: white; }
.btn-icon svg { width: 19px; height: 19px; fill: currentColor; }
.btn-copy { display: flex; flex-direction: column; line-height: 1.15; }
.btn-copy small { color: #777b89; font-size: 9px; letter-spacing: .06em; text-transform: uppercase; }
.btn-copy strong { margin-top: 5px; font-size: 13px; }
.btn-arrow { justify-self: end; font-size: 18px; }
.secondary-btn { min-height: 60px; display: inline-flex; align-items: center; justify-content: center; gap: 16px; padding: 0 18px; border: 1px solid var(--line); border-radius: 15px; color: #c7c9d3; background: rgba(15,16,23,.6); font-size: 12px; transition: .2s ease; }
.secondary-btn:hover { border-color: var(--line-strong); background: rgba(255,255,255,.045); transform: translateY(-2px); }
.hero-meta { margin-top: 27px; display: flex; flex-wrap: wrap; gap: 18px; }
.hero-meta span { display: flex; flex-direction: column; gap: 4px; color: #777b8b; font-size: 10px; }
.hero-meta b { color: #bbbECB; font-size: 10px; font-weight: 600; }

.hero-stage { position: relative; min-height: 540px; display: grid; place-items: center; }
.stage-ring { position: absolute; border: 1px solid rgba(147,110,255,.11); border-radius: 50%; }
.ring-one { width: 520px; height: 520px; }
.ring-two { width: 420px; height: 420px; border-color: rgba(67,213,230,.08); }
.app-mockup { width: min(650px, 100%); height: 450px; border: 1px solid rgba(255,255,255,.11); border-radius: 22px; overflow: hidden; background: rgba(13,14,20,.92); box-shadow: 0 42px 110px rgba(0,0,0,.56), 0 0 0 1px rgba(117,84,255,.04) inset; backdrop-filter: blur(20px); transform: perspective(1400px) rotateY(-4deg) rotateX(1.5deg); }
.mock-titlebar { height: 48px; display: flex; align-items: center; justify-content: space-between; padding: 0 15px; border-bottom: 1px solid rgba(255,255,255,.065); background: rgba(255,255,255,.018); }
.mock-brand { display: flex; align-items: center; gap: 8px; }
.mock-brand span { width: 24px; height: 24px; display: grid; place-items: center; border-radius: 7px; background: linear-gradient(145deg, #9d72ff, #5a46e8); font-size: 10px; font-weight: 800; }
.mock-brand strong { font-size: 11px; color: #d5d7df; }
.mock-window-actions { display: flex; gap: 10px; }
.mock-window-actions i { width: 8px; height: 8px; border-radius: 50%; background: #2b2e3a; }
.mock-body { height: calc(100% - 48px); display: grid; grid-template-columns: 54px 190px 1fr; }
.mock-sidebar { padding: 12px 9px; border-right: 1px solid rgba(255,255,255,.06); display: flex; flex-direction: column; align-items: center; gap: 9px; background: rgba(8,9,13,.42); }
.mock-profile { width: 32px; height: 32px; display: grid; place-items: center; border-radius: 10px; color: #0b0b0f; background: linear-gradient(150deg, #fff, #c9c7ff); font-size: 11px; font-weight: 800; margin-bottom: 7px; }
.mock-tool { width: 30px; height: 30px; border: 0; border-radius: 8px; background: transparent; color: #65697a; font-size: 12px; cursor: default; }
.mock-tool.active { color: white; background: rgba(136,96,255,.16); }
.mock-tool.bottom { margin-top: auto; }
.mock-chats { padding: 12px 10px; border-right: 1px solid rgba(255,255,255,.06); background: rgba(12,13,19,.55); }
.mock-search { height: 32px; border: 1px solid rgba(255,255,255,.06); border-radius: 9px; display: flex; align-items: center; gap: 8px; padding: 0 9px; color: #6c7081; font-size: 10px; margin-bottom: 10px; background: rgba(255,255,255,.02); }
.chat-row { min-height: 58px; display: grid; grid-template-columns: 34px 1fr auto; gap: 8px; align-items: center; padding: 8px; border-radius: 11px; color: #85899a; }
.chat-row.active { background: rgba(255,255,255,.055); color: #dfe1e8; }
.chat-avatar { width: 34px; height: 34px; display: grid; place-items: center; border-radius: 10px; color: white; font-size: 10px; font-weight: 700; }
.chat-avatar.violet { background: linear-gradient(145deg, #8e67ff, #6049e6); }
.chat-avatar.cyan { background: linear-gradient(145deg, #21c9d7, #187f9d); }
.chat-avatar.amber { background: linear-gradient(145deg, #f0a84a, #b56536); }
.chat-row div { min-width: 0; }
.chat-row strong, .chat-row small { display: block; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.chat-row strong { font-size: 10px; font-weight: 620; }
.chat-row small { margin-top: 5px; color: #616576; font-size: 8px; }
.chat-row time { align-self: start; padding-top: 3px; color: #4f5260; font-size: 7px; }
.mock-conversation { display: flex; flex-direction: column; min-width: 0; }
.mock-conversation header { height: 58px; padding: 0 15px; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid rgba(255,255,255,.06); }
.mock-conversation header strong { display: block; font-size: 11px; }
.mock-conversation header small { display: block; margin-top: 5px; color: #696d7e; font-size: 8px; }
.mock-conversation header small i { display: inline-block; width: 5px; height: 5px; border-radius: 50%; background: #4ade80; margin-right: 3px; }
.conversation-actions { display: flex; gap: 13px; color: #65697a; font-size: 9px; }
.mock-messages { flex: 1; display: flex; flex-direction: column; justify-content: center; gap: 13px; padding: 20px 17px; }
.message-line { display: flex; gap: 8px; align-items: end; }
.message-line.right { justify-content: flex-end; }
.message-line p { max-width: 72%; margin: 0; padding: 9px 11px; border-radius: 11px; font-size: 9px; line-height: 1.55; }
.message-line.left p { background: rgba(255,255,255,.055); color: #bdc0cd; border: 1px solid rgba(255,255,255,.045); }
.message-line.right p { background: linear-gradient(135deg, #885cff, #6656f4); color: white; box-shadow: 0 8px 22px rgba(106,78,247,.18); }
.tiny-avatar { width: 22px; height: 22px; display: grid; place-items: center; border-radius: 7px; background: #4f3ea7; font-size: 7px; }
.mock-composer { height: 43px; margin: 0 13px 13px; display: grid; grid-template-columns: auto 1fr auto; gap: 9px; align-items: center; padding: 0 7px 0 10px; border: 1px solid rgba(255,255,255,.065); border-radius: 11px; background: rgba(255,255,255,.025); color: #55596a; }
.mock-composer p { margin: 0; font-size: 9px; }
.mock-composer button { width: 28px; height: 28px; border: 0; border-radius: 8px; background: #eeeef5; color: #0c0d12; font-size: 11px; cursor: default; }
.floating-card { position: absolute; z-index: 3; display: grid; align-items: center; padding: 10px 12px; border: 1px solid rgba(255,255,255,.1); border-radius: 14px; background: rgba(17,18,26,.84); box-shadow: 0 20px 50px rgba(0,0,0,.34); backdrop-filter: blur(16px); }
.fc-top { top: 23px; right: -18px; grid-template-columns: 34px 1fr 8px; gap: 9px; min-width: 170px; }
.fc-bottom { bottom: 25px; left: -25px; grid-template-columns: 34px 1fr; gap: 10px; min-width: 205px; }
.floating-card strong, .floating-card small { display: block; }
.floating-card strong { font-size: 10px; }
.floating-card small { margin-top: 4px; color: #717587; font-size: 8px; }
.fc-top i { width: 7px; height: 7px; border-radius: 50%; background: #4ade80; }
.mini-avatar, .status-icon { width: 34px; height: 34px; display: grid; place-items: center; border-radius: 10px; font-size: 10px; font-weight: 700; }
.mini-avatar { background: linear-gradient(145deg, #a77dff, #684cf1); }
.status-icon { color: #7ff0a0; background: rgba(74,222,128,.08); border: 1px solid rgba(74,222,128,.12); }

.release-strip { min-height: 82px; display: grid; grid-template-columns: auto 1fr auto; gap: 30px; align-items: center; padding: 15px 18px; border: 1px solid var(--line); border-radius: 18px; background: linear-gradient(90deg, rgba(137,94,255,.08), rgba(20,21,29,.58) 38%, rgba(23,164,182,.035)); }
.release-intro { display: flex; align-items: center; gap: 12px; }
.release-dot { width: 34px; height: 34px; border-radius: 11px; background: radial-gradient(circle at 38% 36%, #c4b5fd, #7652f3 58%, #4f31ba); box-shadow: 0 0 30px rgba(124,83,255,.25); }
.release-intro small, .release-intro strong { display: block; }
.release-intro small { color: #75798b; font-size: 8px; text-transform: uppercase; letter-spacing: .08em; }
.release-intro strong { margin-top: 3px; font-size: 12px; }
.release-copy { color: #777b8d; font-size: 11px; }
.release-strip > a { color: #bdbfca; font-size: 11px; }
.release-strip > a span { margin-left: 8px; color: #8b5cf6; }

.section { padding: 118px 0 0; }
.section-heading { margin-bottom: 34px; display: flex; align-items: end; justify-content: space-between; gap: 40px; }
.section-heading.compact { margin-bottom: 28px; }
.kicker { display: inline-block; color: #777b8c; font-size: 9px; letter-spacing: .2em; font-weight: 700; }
.section-heading h2, .faq-heading h2 { margin: 10px 0 0; font-size: clamp(32px, 4vw, 52px); line-height: 1.04; letter-spacing: -.05em; }
.section-heading p { max-width: 420px; margin: 0; color: #7d8192; font-size: 12px; line-height: 1.75; }

.download-layout { display: grid; grid-template-columns: .9fr 1.1fr; gap: 15px; }
.featured-download { min-height: 320px; position: relative; overflow: hidden; display: flex; flex-direction: column; justify-content: flex-end; padding: 28px; border: 1px solid rgba(150,110,255,.19); border-radius: 23px; background: radial-gradient(circle at 74% 22%, rgba(133,89,255,.27), transparent 29%), linear-gradient(145deg, #161420, #0f1017 58%, #11131a); }
.featured-glow { position: absolute; width: 260px; height: 260px; border-radius: 50%; background: rgba(117,75,255,.19); filter: blur(60px); top: -100px; right: -70px; }
.platform-large { position: absolute; top: 26px; right: 28px; width: 74px; height: 74px; display: grid; place-items: center; border: 1px solid rgba(255,255,255,.12); border-radius: 22px; color: #f6f3ff; background: rgba(255,255,255,.05); box-shadow: inset 0 1px rgba(255,255,255,.09); }
.platform-large svg { width: 34px; height: 34px; fill: currentColor; }
.featured-copy { position: relative; z-index: 1; }
.recommended-tag { display: inline-flex; padding: 6px 8px; border-radius: 7px; color: #c5b8ff; background: rgba(139,92,246,.11); border: 1px solid rgba(139,92,246,.13); font-size: 9px; }
.featured-copy h3 { margin: 12px 0 6px; font-size: 27px; letter-spacing: -.04em; }
.featured-copy p { margin: 0; color: #7f8395; font-size: 12px; }
.featured-meta { margin-top: 14px; display: flex; gap: 8px; flex-wrap: wrap; }
.featured-meta span { padding: 5px 7px; border: 1px solid rgba(255,255,255,.07); border-radius: 7px; color: #747889; font-size: 8px; }
.featured-download > button { position: absolute; right: 24px; bottom: 24px; min-height: 40px; padding: 0 13px; border: 0; border-radius: 11px; color: #0a0b0f; background: #f4f4f7; font-size: 10px; font-weight: 700; cursor: pointer; }
.featured-download > button span { margin-left: 10px; }
.download-list { display: flex; flex-direction: column; gap: 9px; }
.platform-row { width: 100%; min-height: 68px; display: grid; grid-template-columns: 42px 1fr auto auto 18px; gap: 12px; align-items: center; padding: 11px 13px; text-align: left; border: 1px solid var(--line); border-radius: 15px; background: rgba(15,16,23,.58); cursor: pointer; transition: .18s ease; }
.platform-row:not(.disabled):hover { transform: translateX(3px); border-color: rgba(139,92,246,.24); background: rgba(139,92,246,.045); }
.platform-row.active { border-color: rgba(139,92,246,.24); background: linear-gradient(90deg, rgba(139,92,246,.07), rgba(17,18,26,.7)); }
.platform-row.disabled { opacity: .44; cursor: not-allowed; }
.platform-icon { width: 42px; height: 42px; display: grid; place-items: center; border-radius: 11px; color: #dfe1ea; background: rgba(255,255,255,.035); border: 1px solid rgba(255,255,255,.055); }
.platform-icon svg { width: 20px; height: 20px; fill: currentColor; }
.platform-copy { min-width: 0; display: flex; flex-direction: column; gap: 5px; }
.platform-copy strong { font-size: 11px; }
.platform-copy small { color: #686c7d; font-size: 9px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.platform-note { color: #8a8e9f; font-size: 8px; }
.platform-format { min-width: 42px; text-align: center; padding: 5px 6px; border-radius: 6px; color: #8e92a2; border: 1px solid rgba(255,255,255,.06); font-size: 8px; }
.row-arrow { color: #737788; font-size: 13px; }

.bento-grid { display: grid; grid-template-columns: 1.35fr .65fr; gap: 14px; }
.bento-card { min-height: 260px; position: relative; overflow: hidden; padding: 25px; border: 1px solid var(--line); border-radius: 22px; background: linear-gradient(145deg, rgba(21,22,31,.84), rgba(12,13,18,.76)); }
.bento-large { min-height: 360px; }
.bento-wide { grid-column: 1 / -1; min-height: 185px; display: grid; grid-template-columns: auto 1fr auto; gap: 34px; align-items: center; }
.card-label { display: flex; align-items: center; gap: 8px; color: #6e7284; font-size: 8px; letter-spacing: .13em; }
.card-label span { color: #9d7cff; }
.bento-card h3 { margin: 17px 0 8px; font-size: 22px; letter-spacing: -.035em; }
.bento-card p { max-width: 540px; margin: 0; color: #777b8c; font-size: 11px; line-height: 1.75; }
.server-diagram { height: 150px; margin-top: 25px; display: flex; align-items: center; justify-content: center; }
.client-node, .server-node { width: 92px; height: 86px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; border: 1px solid rgba(255,255,255,.08); border-radius: 18px; background: rgba(255,255,255,.025); }
.client-node span, .server-node span { width: 34px; height: 34px; display: grid; place-items: center; border-radius: 10px; font-size: 12px; }
.client-node span { color: white; background: linear-gradient(145deg, #9a70ff, #5a43df); }
.server-node span { color: #a9adba; background: rgba(255,255,255,.04); }
.client-node small, .server-node small { color: #666a7a; font-size: 8px; }
.flow-line { width: 76px; height: 1px; display: flex; align-items: center; justify-content: space-around; background: linear-gradient(90deg, rgba(137,92,246,.1), rgba(137,92,246,.44), rgba(76,204,222,.1)); }
.flow-line i { width: 4px; height: 4px; border-radius: 50%; background: #8b5cf6; box-shadow: 0 0 12px rgba(139,92,246,.8); }
.accent-card { background: radial-gradient(circle at 80% 12%, rgba(34,211,238,.11), transparent 35%), linear-gradient(145deg, rgba(21,22,31,.88), rgba(12,13,18,.76)); }
.device-icons { position: absolute; left: 24px; right: 24px; bottom: 24px; display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
.device-icons span { aspect-ratio: 1; display: grid; place-items: center; border: 1px solid rgba(255,255,255,.065); border-radius: 13px; background: rgba(255,255,255,.025); color: #888c9d; }
.speed-meter { position: absolute; left: 24px; right: 24px; bottom: 30px; height: 68px; display: flex; gap: 7px; align-items: end; }
.speed-meter span { flex: 1; border-radius: 5px 5px 2px 2px; background: linear-gradient(180deg, rgba(139,92,246,.7), rgba(139,92,246,.11)); }
.speed-meter span:nth-child(1) { height: 25%; }.speed-meter span:nth-child(2) { height: 43%; }.speed-meter span:nth-child(3) { height: 66%; }.speed-meter span:nth-child(4) { height: 82%; }.speed-meter span:nth-child(5) { height: 100%; background: linear-gradient(180deg, rgba(47,213,226,.74), rgba(47,213,226,.1)); }
.wide-copy h3 { margin-top: 0; }
.network-pills { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 8px; max-width: 300px; }
.network-pills span { padding: 8px 10px; border: 1px solid rgba(255,255,255,.065); border-radius: 999px; color: #85899a; background: rgba(255,255,255,.025); font-size: 8px; }

.steps { display: grid; grid-template-columns: repeat(3, 1fr); border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); }
.steps article { min-height: 170px; display: grid; grid-template-columns: auto 1fr; gap: 20px; align-items: start; padding: 28px 26px; }
.steps article + article { border-left: 1px solid var(--line); }
.step-no { color: #7d5bf4; font-size: 9px; font-weight: 700; }
.steps h3 { margin: 0 0 8px; font-size: 15px; letter-spacing: -.02em; }
.steps p { margin: 0; color: #747889; font-size: 10px; line-height: 1.7; }

.faq { display: grid; grid-template-columns: .38fr .62fr; gap: 70px; align-items: start; padding-bottom: 118px; }
.faq-heading { position: sticky; top: 30px; }
.faq-heading p { margin: 14px 0 0; color: #75798a; font-size: 11px; }
.faq-list { border-top: 1px solid var(--line); }
.faq-item { width: 100%; min-height: 84px; display: grid; grid-template-columns: 32px 1fr 24px; gap: 16px; align-items: start; padding: 22px 0; text-align: left; border: 0; border-bottom: 1px solid var(--line); background: transparent; cursor: pointer; }
.faq-index { padding-top: 2px; color: #6f5aaf; font-size: 8px; }
.faq-content strong { display: block; font-size: 12px; font-weight: 600; }
.faq-content > span { display: block; max-height: 0; overflow: hidden; margin-top: 0; color: #75798a; font-size: 10px; line-height: 1.8; opacity: 0; transition: .25s ease; }
.faq-item.open .faq-content > span { max-height: 140px; margin-top: 11px; opacity: 1; }
.faq-plus { color: #7f8394; font-size: 18px; font-weight: 200; transform-origin: center; transition: .2s ease; }
.faq-item.open .faq-plus { transform: rotate(45deg); color: #b69cff; }

.final-cta { min-height: 260px; margin-bottom: 40px; padding: 40px 44px; overflow: hidden; display: flex; align-items: center; justify-content: space-between; gap: 30px; border: 1px solid rgba(139,92,246,.17); border-radius: 26px; background: radial-gradient(circle at 78% 18%, rgba(139,92,246,.22), transparent 28%), radial-gradient(circle at 22% 80%, rgba(34,211,238,.08), transparent 30%), #11121a; }
.cta-noise { position: absolute; inset: 0; opacity: .08; pointer-events: none; background-image: linear-gradient(rgba(255,255,255,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.06) 1px, transparent 1px); background-size: 32px 32px; mask-image: radial-gradient(circle at 70% 20%, black, transparent 75%); }
.cta-copy { position: relative; z-index: 1; }
.cta-copy h2 { margin: 10px 0 8px; font-size: clamp(30px, 4vw, 50px); letter-spacing: -.05em; }
.cta-copy p { margin: 0; color: #7b7f90; font-size: 10px; }
.final-cta > button { position: relative; z-index: 1; min-height: 50px; display: flex; align-items: center; gap: 10px; padding: 0 17px; border: 0; border-radius: 13px; color: #0b0c11; background: #f1f1f5; font-size: 11px; font-weight: 700; cursor: pointer; }
.final-cta > button span { display: inline-flex; }
.final-cta > button svg { width: 17px; height: 17px; fill: currentColor; }

.footer { min-height: 120px; display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; color: #65697a; font-size: 10px; }
.footer-brand { justify-self: start; display: flex; align-items: center; gap: 10px; }
.footer-brand strong, .footer-brand small { display: block; }
.footer-brand strong { color: #b6b9c5; font-size: 11px; }.footer-brand small { margin-top: 3px; color: #555969; font-size: 8px; }
.footer p { margin: 0; }
.footer-links { justify-self: end; display: flex; gap: 16px; }
.footer-links a, .footer-links button { color: #676b7b; border: 0; padding: 0; background: transparent; font-size: 9px; cursor: pointer; }
.footer-links a:hover, .footer-links button:hover { color: #b5b8c4; }

@media (max-width: 1020px) {
  .topbar { grid-template-columns: 1fr auto; }
  .nav-links { display: none; }
  .hero { grid-template-columns: 1fr; gap: 18px; padding-top: 64px; }
  .hero-copy { max-width: 720px; }
  .hero-stage { min-height: 520px; }
  .app-mockup { width: min(720px, 94%); transform: none; }
  .fc-top { right: 0; }.fc-bottom { left: 0; }
  .download-layout { grid-template-columns: 1fr; }
  .featured-download { min-height: 270px; }
  .bento-grid { grid-template-columns: 1fr 1fr; }
  .bento-large { grid-column: 1 / -1; }
  .faq { grid-template-columns: 1fr; gap: 28px; }
  .faq-heading { position: static; }
}

@media (max-width: 760px) {
  .container { width: min(100% - 28px, 1220px); }
  .topbar { height: 72px; }
  .version-pill { display: none; }
  .hero { min-height: auto; padding: 52px 0 46px; }
  h1 { font-size: clamp(46px, 12vw, 68px); }
  .hero-desc { font-size: 14px; }
  .hero-actions { flex-direction: column; }
  .primary-download, .secondary-btn { width: 100%; }
  .hero-meta { gap: 13px; }
  .hero-stage { min-height: 390px; margin-top: 18px; }
  .app-mockup { height: 360px; width: 100%; border-radius: 18px; }
  .mock-body { grid-template-columns: 46px 148px 1fr; }
  .mock-chats { padding: 8px 6px; }
  .chat-row { grid-template-columns: 28px 1fr; padding: 6px; }
  .chat-avatar { width: 28px; height: 28px; }
  .chat-row time { display: none; }
  .fc-top, .fc-bottom { display: none; }
  .release-strip { grid-template-columns: 1fr auto; gap: 10px; }
  .release-copy { display: none; }
  .section { padding-top: 84px; }
  .section-heading { align-items: flex-start; flex-direction: column; gap: 14px; }
  .featured-download > button { position: relative; right: auto; bottom: auto; margin-top: 18px; align-self: flex-start; }
  .bento-grid { grid-template-columns: 1fr; }
  .bento-large, .bento-wide { grid-column: auto; }
  .bento-wide { grid-template-columns: 1fr; gap: 18px; }
  .network-pills { justify-content: flex-start; }
  .steps { grid-template-columns: 1fr; }
  .steps article + article { border-left: 0; border-top: 1px solid var(--line); }
  .final-cta { align-items: flex-start; flex-direction: column; padding: 32px 26px; }
  .footer { grid-template-columns: 1fr auto; gap: 20px; padding: 30px 0; }
  .footer p { display: none; }
}

@media (max-width: 540px) {
  .brand-copy small { display: none; }
  .hero-badge { font-size: 10px; }
  .hero-stage { min-height: 325px; }
  .app-mockup { height: 315px; }
  .mock-titlebar { height: 42px; }
  .mock-body { height: calc(100% - 42px); grid-template-columns: 42px 1fr; }
  .mock-chats { display: none; }
  .mock-sidebar { padding-inline: 6px; }
  .mock-tool { width: 28px; height: 28px; }
  .stage-ring { display: none; }
  .platform-row { grid-template-columns: 40px 1fr auto; }
  .platform-note, .row-arrow { display: none; }
  .platform-format { min-width: 38px; }
  .featured-download { padding: 22px; }
  .platform-large { width: 58px; height: 58px; border-radius: 18px; top: 20px; right: 20px; }
  .platform-large svg { width: 27px; height: 27px; }
  .server-diagram { transform: scale(.9); transform-origin: center; }
  .faq-item { grid-template-columns: 25px 1fr 18px; gap: 10px; }
  .footer { grid-template-columns: 1fr; }
  .footer-links { justify-self: start; }
}
</style>
