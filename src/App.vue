<script setup>
import { computed, onMounted, ref } from 'vue'

const product = {
  name: 'HuLa',
  version: 'v3.0.9',
  updated: '2026-10-07',
  website: 'https://chat.jiuliu.org',
  api: 'chat-api.jiuliu.org',
  screenshots: {
    hero: '/screenshots/hero.png',
    chat: '/screenshots/chat.png',
    mobile: '/screenshots/mobile.png',
    settings: '/screenshots/settings.png'
  }
}

const platforms = [
  { id:'win-exe', name:'Windows', format:'EXE', desc:'Windows 10 / 11 · x64', href:'/app/pc.exe', ready:true, recommended:true, icon:'⊞' },
  { id:'win-msi', name:'Windows', format:'MSI', desc:'批量部署 / 静默安装', href:'/app/pc.msi', ready:true, icon:'⊞' },
  { id:'android', name:'Android', format:'APK', desc:'Android 8.0 及以上', href:'/app/anzhuo.apk', ready:true, icon:'◉' },
  { id:'mac', name:'macOS', format:'DMG', desc:'Apple Silicon / Intel', href:'#', ready:false, icon:'⌘' },
  { id:'linux', name:'Linux', format:'AppImage', desc:'主流桌面发行版', href:'#', ready:false, icon:'◇' },
  { id:'ios', name:'iPhone / iPad', format:'IPA', desc:'iOS / iPadOS', href:'#', ready:false, icon:'◌' },
]

const detected = ref('windows')
const copied = ref(false)
const faqOpen = ref(0)

onMounted(() => {
  const ua = navigator.userAgent.toLowerCase()
  if (ua.includes('android')) detected.value = 'android'
  else if (ua.includes('iphone') || ua.includes('ipad')) detected.value = 'ios'
  else if (ua.includes('mac os')) detected.value = 'mac'
  else if (ua.includes('linux')) detected.value = 'linux'
})

const recommended = computed(() => {
  if (detected.value === 'android') return platforms.find(x => x.id === 'android')
  return platforms.find(x => x.id === 'win-exe')
})

function download(item) {
  if (!item.ready) return
  window.location.href = item.href
}

async function copySite() {
  await navigator.clipboard.writeText(product.website)
  copied.value = true
  setTimeout(() => copied.value = false, 1400)
}

function hideBroken(e) {
  e.currentTarget.classList.add('is-missing')
}

const faqs = [
  ['这是官方 HuLa 客户端吗？', '这是你自己的 HuLa 客户端分发页，客户端与服务端均由你维护和部署。'],
  ['安装时为什么可能出现安全提示？', '测试或自建阶段如果安装包尚未完成商业代码签名，Windows 或 Android 可能显示来源提示。'],
  ['自托管是否等于端到端加密？', '不等于。自托管表示服务器和数据路径由你控制；端到端加密需要客户端与服务端另外实现。']
]
</script>

<template>
  <div class="site-shell">
    <header class="nav shell">
      <a class="brand" href="#top">
        <span class="brand-mark">H</span>
        <span><b>HuLa</b><small>Private Chat</small></span>
      </a>
      <nav>
        <a href="#product">产品</a>
        <a href="#download">下载</a>
        <a href="#guide">安装</a>
        <a href="#faq">FAQ</a>
      </nav>
      <div class="nav-actions">
        <span class="version">{{ product.version }}</span>
        <button class="ghost" @click="copySite">{{ copied ? '已复制' : '复制链接' }}</button>
      </div>
    </header>

    <main id="top">
      <section class="hero shell">
        <div class="hero-copy">
          <div class="eyebrow"><i></i> 自有服务器 · 私有部署 · 多端连接</div>
          <h1>聊天，应该回到<br><em>你自己的服务器。</em></h1>
          <p>HuLa 私有聊天客户端。服务器、域名和数据路径由你掌控，面向朋友、小团队和私有部署场景。</p>
          <div class="hero-actions">
            <button class="primary" @click="download(recommended)">
              <span class="primary-icon">{{ recommended.icon }}</span>
              <span><small>推荐下载</small><b>{{ recommended.name }} {{ recommended.format }}</b></span>
              <span class="arrow">↓</span>
            </button>
            <a class="secondary" href="#download">查看全部版本 ↘</a>
          </div>
          <div class="meta-row">
            <span><small>当前版本</small>{{ product.version }}</span>
            <span><small>更新日期</small>{{ product.updated }}</span>
            <span><small>连接入口</small>{{ product.api }}</span>
          </div>
        </div>

        <div class="hero-visual">
          <div class="visual-label">真实软件截图预留位 · HERO</div>
          <div class="screenshot-frame desktop-frame">
            <div class="frame-bar"><span></span><span></span><span></span><b>HuLa Desktop</b></div>
            <div class="image-slot">
              <img :src="product.screenshots.hero" alt="HuLa 主界面截图" @error="hideBroken" />
              <div class="placeholder">
                <div class="placeholder-icon">＋</div>
                <strong>主界面截图</strong>
                <p>将真实截图放到</p>
                <code>public/screenshots/hero.png</code>
              </div>
            </div>
          </div>
          <div class="visual-chip chip-a">HTTPS / WSS</div>
          <div class="visual-chip chip-b"><i></i> Server online</div>
        </div>
      </section>

      <section class="trust shell">
        <div><span>01</span><b>自建服务端</b><small>数据路径由你控制</small></div>
        <div><span>02</span><b>统一 Gateway</b><small>API / WebSocket 单入口</small></div>
        <div><span>03</span><b>多端客户端</b><small>Windows / Android 优先</small></div>
        <div><span>04</span><b>独立域名</b><small>chat.jiuliu.org</small></div>
      </section>

      <section id="product" class="section shell">
        <div class="section-head split-head">
          <div><span class="label">PRODUCT</span><h2>用真实界面说话，<br>不再用假的 UI 糊弄。</h2></div>
          <p>这一版把真正的软件截图作为视觉主体。现在先显示占位内容；你把截图文件替换进去后，页面结构、阴影、比例和响应式布局都不用再改。</p>
        </div>

        <div class="showcase-grid">
          <article class="showcase showcase-wide">
            <div class="showcase-copy"><span>DESKTOP</span><h3>聊天主界面</h3><p>适合放聊天列表、消息窗口和导航栏都完整可见的桌面端截图。</p></div>
            <div class="image-slot image-large">
              <img :src="product.screenshots.chat" alt="聊天主界面" @error="hideBroken" />
              <div class="placeholder"><div class="placeholder-icon">＋</div><strong>聊天主界面</strong><code>public/screenshots/chat.png</code></div>
            </div>
          </article>

          <article class="showcase showcase-phone">
            <div class="showcase-copy"><span>MOBILE</span><h3>Android</h3><p>竖屏客户端截图，后续直接替换。</p></div>
            <div class="phone-shell">
              <div class="phone-notch"></div>
              <div class="image-slot phone-slot">
                <img :src="product.screenshots.mobile" alt="Android 客户端" @error="hideBroken" />
                <div class="placeholder"><div class="placeholder-icon">＋</div><strong>Android 截图</strong><code>mobile.png</code></div>
              </div>
            </div>
          </article>

          <article class="showcase showcase-small">
            <div class="showcase-copy"><span>SETTINGS</span><h3>设置与连接</h3><p>用来展示账号、服务器、隐私或个人设置页面。</p></div>
            <div class="image-slot image-small">
              <img :src="product.screenshots.settings" alt="设置页面" @error="hideBroken" />
              <div class="placeholder"><div class="placeholder-icon">＋</div><strong>设置页面</strong><code>settings.png</code></div>
            </div>
          </article>
        </div>
      </section>

      <section id="download" class="section shell download-section">
        <div class="section-head">
          <div><span class="label">DOWNLOAD</span><h2>选择安装包</h2></div>
          <p>可用版本直接下载；尚未发布的平台保留位置，但降低视觉权重。</p>
        </div>

        <div class="download-grid">
          <button v-for="item in platforms" :key="item.id" class="download-card" :class="{ disabled: !item.ready, hot: item.recommended }" @click="download(item)">
            <div class="platform-icon">{{ item.icon }}</div>
            <div class="platform-copy"><span>{{ item.name }}</span><b>{{ item.format }}</b><small>{{ item.desc }}</small></div>
            <div class="card-status">{{ item.ready ? (item.recommended ? '推荐' : '下载') : '即将推出' }}</div>
          </button>
        </div>
      </section>

      <section id="guide" class="section shell">
        <div class="section-head"><div><span class="label">GET STARTED</span><h2>三步开始</h2></div></div>
        <div class="steps">
          <article><span>01</span><h3>下载安装包</h3><p>Windows 推荐 EXE，企业部署可使用 MSI；Android 直接下载 APK。</p></article>
          <article><span>02</span><h3>完成安装</h3><p>如果测试构建尚未签名，系统可能显示来源提醒，这是自建阶段常见情况。</p></article>
          <article><span>03</span><h3>连接私有服务</h3><p>客户端通过 chat-api.jiuliu.org 访问 Gateway 和 WebSocket。</p></article>
        </div>
      </section>

      <section id="faq" class="section shell faq-section">
        <div class="faq-title"><span class="label">FAQ</span><h2>常见问题</h2></div>
        <div class="faq-list">
          <article v-for="(item, i) in faqs" :key="item[0]" :class="{ open: faqOpen === i }" @click="faqOpen = faqOpen === i ? -1 : i">
            <header><span>0{{ i + 1 }}</span><b>{{ item[0] }}</b><i>{{ faqOpen === i ? '−' : '+' }}</i></header>
            <p>{{ item[1] }}</p>
          </article>
        </div>
      </section>

      <section class="final-cta shell">
        <div><span class="label">READY</span><h2>下载 HuLa，连接自己的聊天服务。</h2><p>{{ product.version }} · {{ product.updated }}</p></div>
        <button class="primary compact" @click="download(recommended)"><span>{{ recommended.icon }}</span><b>下载 {{ recommended.name }}</b><span>↓</span></button>
      </section>
    </main>

    <footer class="shell footer"><div class="brand"><span class="brand-mark">H</span><span><b>HuLa</b><small>九流网络</small></span></div><span>© 2026 · Private deployment</span><a href="#top">返回顶部 ↑</a></footer>
  </div>
</template>
