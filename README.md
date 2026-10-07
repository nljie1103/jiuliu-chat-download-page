# 九流 Chat 下载页 v7（纯静态版）

无需 Node / npm / pnpm / Vite。把整个目录上传到网站根目录即可。

## 页面

- `index.html`：下载首页
- `about.html`：关于我们
- `privacy.html`：隐私政策

三个页面共用自动深浅色、自动中英文、粒子背景和同一套品牌样式。

## 品牌图片

把正式品牌素材放到 `assets/images/`：

- `logo.png`：网站 Header / Footer 的 Logo。推荐透明背景正方形 PNG，至少 256×256，推荐 512×512。
- `favicon.ico`：浏览器标签页图标，推荐包含 16×16、32×32、48×48。
- `favicon.png`：PNG 版 favicon 备用，推荐 64×64 或 128×128。

如果 `logo.png` 暂时不存在，页面会自动显示“九”字渐变占位 Logo，不会出现破图。

## 自动主题

- 首次访问读取设备本地时间。
- 07:00–18:59：白天模式。
- 19:00–06:59：夜晚模式。
- 用户手动点击太阳 / 月亮后写入 `localStorage`，以后优先使用手动选择。

## 自动语言

优先级：

1. 用户手动选择（保存在 `localStorage`）
2. 浏览器 / 设备语言
3. 设备时区（中国大陆、香港、澳门、台湾时区作为中文兜底）
4. 其他情况使用 English

不会为了语言判断请求精确位置权限。

## 截图轮播

把真实截图放入 `assets/images/`：

- 首页主视觉：`hero-1.png`、`hero-2.png`、`hero-3.png`
- 聊天界面：`chat-1.png`、`chat-2.png`、`chat-3.png`
- Android：`mobile-1.png`、`mobile-2.png`、`mobile-3.png`
- 细节页面：`detail-1.png`、`detail-2.png`、`detail-3.png`

不存在的图片会自动忽略；只有 1 张时不会显示轮播按钮；完全没有图片时显示占位设计。

## 安装包

放入 `app/`：

- `pc.exe`
- `pc.msi`
- `anzhuo.apk`

## 隐私政策说明

`privacy.html` 使用了保守、透明的表述，没有宣称当前客户端具备端到端加密。上线前请根据最终实际功能再次核对账号数据、日志、消息与附件的真实处理方式，并据此调整文字。
