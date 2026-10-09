# 九流Chat 官网下载页 v10.0.0（带管理后台）

在 v8.1.1 基础上升级。**官网版本 10.0.0 不代表 Windows/Android 客户端已升级到 10.0.0**，它们在后台分别填写自己的实际构建版本。

## 本版功能

- 继续扫描 `logo/`、`ico/`、`main1/`~`main4/`、`app/`，不再硬编码资源文件名。
- `admin/` 增加 PHP 后台。可发布 Windows/Android/macOS/Linux/其他平台的版本号、发布日期、中英文更新日志、关联现有安装包；在后台上传新安装包，首次发布后再次发布时自动保留旧版本记录。
- 后台发布时**只对已选择的文件计算 SHA-256**；也可以为全部已存在安装包手动批量计算。首页展示校验值和复制按钮。文件大小或修改时间变化时会停止展示旧摘要。
- 已发布的文件优先于“最新修改时间”自动检测。没有填写后台信息时，继续兼容 v8 自动扫描模式。
- Android APK、Windows EXE 等提供直接下载；**AAB、IPA 不作为普通访客的一键安装按钮**，避免误导。
- 安卓用户优先看到 Android 下载入口，Windows 用户优先 Windows；截图可放大、左右切换；安装帮助、历史发布记录、扫码访问官网。
- 修复过的移动端防横向溢出方案继续保留；动画在后台标签页暂停，在窄屏使用更少粒子。
- 原 CSS/JS/图片目录结构保留；后台不使用 MySQL、Redis、Node 或外部 API。

## 一、升级已有站点（重要！）

1. **先备份完整的网站目录**，特别是旧版 `app/`、`logo/`、`ico/`、`main1/`~`main4/` 和所有 PHP 配置。
2. 将本 ZIP 内 `jiuliu-chat-download-page-v10.0.0/` 下的内容**合并覆盖**到现有网站根目录。不要清空网站目录，不要删除原安装包、截图或 Logo。
3. 在宝塔确认网站使用 **PHP 8.0 或以上**，已启用 HTTPS，Nginx 正常将 PHP 请求交给 PHP-FPM。建议 PHP 8.2 或以上。`manifest.php` 返回 JSON 而不是原始 PHP 源码。
4. 在 Nginx 网站配置中，按照附带 `nginx-security-snippet.txt` 添加 `admin/private/` 拒绝访问规则，检查 Nginx 配置语法并平滑重载（不改动现有证书或其他代理）。**Apache 的 `.htaccess` 只对 Apache 生效，对 Nginx 无效。**
5. 确保 PHP-FPM 运行账户对 `admin/private/` 具有写权限；如果需要使用网页上传，还要有 `app/` 的写权限。宝塔常见 PHP 运行账户为 `www`，可先使用 `ps` 检查确认（不要猜测）。在网站根目录执行 `sudo -u www php admin/init.php` 设置初始密码。**这是唯一必须在命令行进行的一次初始化。** 推荐至少 12 位独立密码。执行命令时密码从标准输入交互输入，而不是放进 URL。
6. 打开 `https://你的域名/admin/` 登录。**不需要配置数据库**。
7. 在后台切换 Windows、Android 等平台，选择 `/app/` 中已有的对应安装包，填写真实客户端版本、发布日期、更新内容，点击“发布”。首页版本会立即同步。
8. 检查 `https://你的域名/manifest.php` 是否包含 `siteVersion: 10.0.0` 和当前发布的 `releases`。清理宝塔缓存、CDN/Cloudflare 缓存以及手机浏览器旧缓存。

如不能从 Web 上传大安装包，可通过宝塔文件管理器/SFTP 将包放进 `/app/`；刷新后台就能选择，**不需要修改代码**。

### 目录说明

```text
网站根目录/
├── index.html / about.html / privacy.html
├── manifest.php                 # 公开元数据，安全筛选输出
├── admin/
│   ├── index.php                # 管理后台（HTTPS）
│   ├── init.php                 # 只允许 CLI 首次初始化
│   ├── lib.php                  # 资源扫描、发布状态与 SHA-256
│   ├── admin.css / admin.js
│   └── private/                 # 后台运行时保存 auth.php / releases.php
├── app/                          # 继续使用旧安装包；支持后台上传
├── logo/ ico/
├── main1/ main2/ main3/ main4/
└── assets/css/style.css  assets/js/main.js  assets/img/scan-download.png
```

`admin/private/` 中的密码哈希和发布状态不随 ZIP 提供。**升级 v10 后再次升级，不要覆盖或删除生产站点的 `admin/private/` 文件夹。**

## 二、后台字段

- 客户端版本号：每个平台独立填写，如 `3.0.9` 或 `3.1.0`。**网站 v10.0.0 与这些版本独立**。
- 发布日期：使用真实版本日期。
- 关联安装包：列出 `/app/` 中存在的文件；必须选择和平台匹配的扩展名。
- 更新日志：每行一条，可填写中文、英文；前台随语言切换。
- 发布：自动计算所选包 SHA-256。更新同平台的新版本或包文件时，旧版自动进入历史发布（原包不会自动删除）。
- 用户自行通过 FTP 将文件替换后，若大小或修改时间变化，旧 SHA-256 会自动失效，需要在后台重新发布或运行手动计算。
- 历史版本：网页只展示**文件仍在 `/app/`** 的历史发布。手动删掉旧文件后，该历史项不会产生损坏的下载链接。

## 三、网站扫码的域名约束

目前随包提供的扫码图片固定指向 `https://chat.jiuliu.org/?from=qr`（而不是当前 APK 文件的直接链接）；**仅网站实际运行在 `chat.jiuliu.org` 时显示**，手机扫码后选择当前 Android APK。若你的网站域名不同，二维码自动隐藏以避免把访问者带到错误的网站；需要用新域名生成二维码并调整相关 JS 检查。

## 四、服务器安全

- **仅在 HTTPS 下登录后台**（本机 `127.0.0.1` 调试例外）。Nginx + PHP-FPM 需正确传递 `HTTPS` 环境值，否则会拒绝管理后台登录。
- 使用 `password_hash` 保存密码哈希，登录限制失败次数，Session Cookie 设置 HttpOnly / SameSite，POST 请求校验 CSRF；后台界面设置 CSP、禁止第三方框架嵌入；版本日志使用 DOM `textContent` 显示，避免作为 HTML 执行。
- `admin/private` 在 Nginx 必须拒绝访问，建议同时限制 `/admin/init.php`、`/admin/lib.php` 外部请求。
- PHP 上传限制 `upload_max_filesize`、`post_max_size`，Nginx `client_max_body_size` 都需要大于安装包大小，上传大文件耗时应增加相应超时配置。不需要的话可不开放写入 `app/`，用 SFTP 上传更稳妥。
- 禁止将 PHP 后台源码部署在没有 PHP 解释器的纯静态网站上。务必用实际部署域名测试 `manifest.php` 返回 JSON。
- 这套后台是适合个人管理的小型发布后台，**不是独立的商业 CI/CD、数字签名或高可用发布系统**。SHA-256 是完整性摘要，只有通过可信渠道取得校验值才具有来源验证意义；它不能代替代码签名，也不是 Tauri 自动更新签名。
- 注意妥善备份 `admin/private` 状态文件。不要直接修改/上传后台生成的 PHP 数据文件。

## 五、兼容性及操作建议

- PNG/JPG/WEBP/GIF/AVIF/SVG/BMP 按既有目录规则自动展示；数量不限；点击截图进入全屏预览。
- 用户访问公开下载页无需登录；后台管理登录只对发布者开放。
- 兼容已有 Logo、截图、安装包文件名。**后台浏览器上传为安全起见，只接受英文字母、数字、空格和 `._-()` 组成的文件名**；原有非 ASCII 名称仍可继续通过 FTP 放到目录里使用。
- 如果某平台完全没有安装包，后台相关发布按钮会禁用，前台不显示虚假的下载链接。

## 六、回滚

恢复之前备份的 `index.html`、`about.html`、`privacy.html`、`manifest.php` 和 `assets/css/style.css`、`assets/js/main.js`；保留已上传的安装包、Logo 和截图。旧 v8.1.1 没有后台，因此在确认新版本稳定前不要删除 `admin/private` 的备份。
