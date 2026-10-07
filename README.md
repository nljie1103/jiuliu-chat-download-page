# 九流 Chat 下载页 v6（纯静态版）

无需 Node / npm / pnpm / Vite。把整个目录上传到 `chat.jiuliu.org` 的网站根目录即可。

## 自动主题

- 首次访问：读取设备本地时间。
- 07:00–18:59：白天模式。
- 19:00–06:59：夜晚模式。
- 用户点击右上角太阳 / 月亮按钮后，选择写入 `localStorage`，以后优先使用手动选择。
- 如果用户从未手动选择，页面保持打开时会每分钟重新检查一次本地时间。

## 自动语言

优先级：

1. 用户手动选择（保存在 `localStorage`）
2. 浏览器 / 设备语言（`navigator.languages` / `navigator.language`）
3. 设备时区（中国大陆、香港、澳门、台湾时区作为中文兜底）
4. 其他情况使用 English

页面不会请求浏览器定位权限，不会为了选语言弹出“允许获取位置”的提示。

右上角语言按钮可随时在中文 / English 之间切换。

## 截图轮播

把真实截图放入 `assets/images/`：

- 首页主视觉：`hero-1.png`、`hero-2.png`、`hero-3.png`
- 聊天界面：`chat-1.png`、`chat-2.png`、`chat-3.png`
- Android：`mobile-1.png`、`mobile-2.png`、`mobile-3.png`
- 细节页面：`detail-1.png`、`detail-2.png`、`detail-3.png`

不存在的图片会被自动忽略；只有 1 张时不会显示轮播按钮；完全没有图片时显示占位设计。

## 安装包

放入 `app/`：

- `pc.exe`
- `pc.msi`
- `anzhuo.apk`
