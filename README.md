# 九流Chat 官网 v8 · 自动目录版

这一版不再把截图、Logo、favicon、安装包文件名写死在 HTML 里。

## 目录约定

```text
/
├─ index.html
├─ about.html
├─ privacy.html
├─ manifest.php          # 只扫描下面这些固定公开目录
├─ ico/                  # 网站 favicon，多个时自动取修改时间最新的图片
├─ logo/                 # 官网 Logo，多个时自动取修改时间最新的图片
├─ main1/                # 首页主界面截图，无数量/尺寸限制
├─ main2/                # 聊天 / 群聊 / 联系人截图
├─ main3/                # Android 客户端截图
├─ main4/                # 设置 / 文件 / 好友等截图
├─ app/                  # 多平台安装包
└─ assets/               # 网站自身 CSS / JS
```


## 图片规则

- 支持：PNG / JPG / JPEG / WEBP / GIF / AVIF / SVG / BMP（favicon 另外支持 ICO）。
- 图片数量不限制，尺寸也不限制。
- 轮播容器尺寸固定，图片使用 `object-fit: contain` 完整显示，因此不同尺寸不会改变页面布局；比例不同会自然留边。
- 每组图片按文件 **修改时间从旧到新** 排序；修改时间相同则按文件名自然排序，因此刷新页面不会随机改变顺序。
- 只有 1 张图片时自动关闭箭头、圆点和自动轮播；2 张及以上自动轮播。
- 图片 URL 带 `?v=mtime`，替换图片后浏览器不会长期使用旧缓存。

## Logo 与 favicon

- `/logo` 中如果有多张支持的图片，自动使用修改时间最新的一张。
- `/ico` 同理，自动使用修改时间最新的一张作为浏览器 favicon。
- 如果目录为空，Logo 会回退到“九”字图形，favicon 留空。

## 安装包规则

`/app` 会自动扫描以下后缀：

- Windows：`.exe` `.msi` `.msix`
- Android：`.apk` `.aab`
- macOS：`.dmg` `.pkg`
- Linux：`.deb` `.rpm` `.AppImage` `.tar.gz` `.tar.xz` `.tar.bz2`
- iOS：`.ipa`
- 通用归档：`.zip`

如果同一种后缀存在多个文件，只展示 **修改时间最新** 的那个。例如：

```text
/app/JiuLiu-3.0.8.exe
/app/JiuLiu-3.0.9.exe
```

只会提供时间更新的 EXE。不同后缀可以同时存在，例如 EXE + MSI 会同时显示两个 Windows 下载按钮。

## 为什么多了 manifest.php

浏览器里的纯 HTML/JavaScript **不能主动列出服务器目录，也拿不到文件修改时间**。因此这一版增加了一个很小的 `manifest.php`：它只扫描固定的公开资源目录并返回 JSON，不接受用户传入路径，不访问数据库，也不会暴露聊天服务配置。

因此网站依旧不需要 Node / pnpm / 构建流程，但 Web 服务器需要支持 PHP。

### 本地预览

不要再直接双击 `index.html` 测试自动目录功能。若电脑安装了 PHP，可在项目根目录执行：

```bash
php -S 127.0.0.1:8080
```

然后打开：

```text
http://127.0.0.1:8080/
```

正式部署到宝塔时，为 `chat.jiuliu.org` 站点启用 PHP 即可。


## v8.1.1 移动端横向溢出修复

- 仅对 `main` 加 `overflow-x:clip`，避免首页装饰光环和手机展示区的过宽光效把手机视口撑大约 72px。
- 保留轮播、按钮、自动扫描 `/app`、主题/语言切换和桌面排版；未修改 JavaScript/PHP。
- 三个 HTML 页面的 CSS 引用加 `?v=8.1.1`，刷新后可避开浏览器原有样式缓存。
- 更新部署：将压缩包中 `jiuliu-chat-download-page-v8.1-dynamic/` 下全部文件合并覆盖进原网站根目录，**不要删除**网站里已有的安装包、Logo、截图等文件。建议先备份原 `assets/css/style.css` 和三个 HTML 页面。
- 如果通过 CDN/Cloudflare 缓存整页 HTML，上线后仍可能需要清理该页面对应的缓存。
