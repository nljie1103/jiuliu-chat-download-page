# 九流Chat 下载页 v10.3.0 — Nginx/PHP 完整网站（从零部署）

**这是完整网站源码，不是升级补丁，不需要旧版 v8.1/v8.1.1，也不需要 Docker、数据库、Node.js。**

## 运行要求

- Nginx + PHP-FPM，PHP **8.0+**（建议 8.2/8.3），并启用 PHP 标准 `zlib`（用于无需 GD 扩展的图形验证码）。
- 为网站域名配置有效的 **HTTPS**；管理后台没有 HTTP 例外。
- 宝塔或其他 Nginx 面板均可，安装包目录保持可被浏览器正常下载。
- 后台 PHP 数据存于 `admin/private/`，**部署前必须将 `nginx-security.conf.txt` 里的安全规则添加到 Nginx 的 `server {}` 中**。

## 第一次安装：从一个空网站目录开始

1. 在宝塔新建一个 **PHP 网站**（不要选纯静态），为域名申请 SSL 证书并启用 HTTPS。
2. 将本 ZIP **全部文件直接解压到该网站的根目录**，使 `index.html`、`manifest.php` 位于网站根目录，而不是额外的子目录。
3. 在宝塔「网站 → 该站点 → 配置文件」找到实际站点的 Nginx `server { ... }`，将 `nginx-security.conf.txt` 的 4 条 `location` 规则添加进去。**放进网站文件夹不会自动生效。** 不要覆盖已有 PHP、SSL 配置。
4. 使用 `nginx -t` 检查语法，成功后执行 `nginx -s reload`（或者点击宝塔的保存/重载功能）。先检查安全地址：`https://你的域名/admin/private/auth.php` 和 `https://你的域名/admin/lib.php` 均应返回 404。`/admin/private/`、`/admin/init.php` 同样返回 404。**这些安全检查不通过就不要初始化账号。**
5. 确认 PHP 正在解析：访问 `https://你的域名/manifest.php` 应得到 JSON，含 `"siteVersion":"10.3.0"`；**不能显示 PHP 源码**。使用纯静态配置会暴露敏感源代码，严禁继续部署。
6. **全新安装无需手动 `chown/chmod`。** SSH 进入网站根目录，以 root 执行一次 CLI 初始化：

   ```bash
   sudo php admin/init.php
   ```

   脚本会提示确认 PHP-FPM 实际运行用户（宝塔通常为 `www`，按 Enter 采用默认值；如果你的环境不同请填写真实账户），**自动设置 `admin/private/`、`app/` 所有权和权限**，随后设置密码。密码只要求非空及确认一致，不要求特定长度、大小写、数字或符号组合。

   请务必选择正确的 PHP-FPM 运行用户，否则仍可能无法在后台读取数据或上传安装包；本机 PHP CLI 版本也需要 8.0 以上，例如 `/www/server/php/82/bin/php admin/init.php`。
7. 如果之前已经初始化，不要再次初始化或删除账号文件。只需要更新源码并保留 `admin/private/`，登录密码和版本记录会继续使用。若迁移后文件权限异常，可以执行：

   ```bash
   sudo php admin/init.php --repair-permissions
   ```

   该操作仅修复 `admin/private/` 与 `app/` 的所有权及权限，不重置后台密码，也不删除已发布数据。
8. 访问 `https://你的域名/admin/` 登录后台。Windows 与 Android 等平台可以分别填写**真实客户端版本、发布日期、中英文更新日志、对应安装文件**；保存发布后首页自动同步。
9. 在后台上传 APK/EXE，或通过文件管理器把安装包放到 `app/`。Logo、图标、截图分别放到 `logo/`、`ico/`、`main1/`、`main2/`、`main3/`、`main4/`，刷新网页自动读取。

## 目录结构

```text
网站根目录/
├── index.html               首页
├── about.html               关于
├── privacy.html             隐私政策
├── manifest.php             公开版本/文件信息 JSON
├── assets/css/style.css     基础与关于/隐私页样式
├── assets/css/studio.css    全新首页设计样式
├── assets/js/main.js        前端交互
├── assets/img/              页面图像
├── admin/
│   ├── index.php            管理登录/发布后台（只接受 HTTPS）
│   ├── lib.php              运行函数（必须 Nginx 禁止直访）
│   ├── init.php             CLI 初始化、权限修复（自动处理属主）
│   ├── captcha.php          图形验证码（不需要 GD 扩展）
│   ├── admin.css / admin.js
│   └── private/             身份密码哈希、发布记录；必须禁止 HTTP 访问
├── app/                     放置真实安装包
├── logo/                    官网 Logo
├── ico/                     favicon
├── main1/ main2/ main3/ main4/    截图
├── nginx-security.conf.txt  必须手动加入 Nginx 的配置参考
└── README.md                本说明
```

## 管理后台和官网版本的区别

- **网站版本：10.3.0**，仅代表网页源码版本。
- **Windows / Android 客户端版本：**通过后台独立发布，不会自动变成 10.3.0。
- 自动扫描安装包仍可工作；主动发布版本时，所选文件及其信息优先。
- SHA-256 在后台发布或手动计算时生成。它不是代码签名，不能替代 EXE 签名或 Tauri 升级器签名。
- `.aab` 和 `.ipa` 不是普通浏览器用户可直接安装的安装包，前台不会把它们作为一键安装推荐入口。
- 网页支持中英文、深浅色模式、移动端、自动读取截图、截图放大、设备下载优先、历史发布。
- 固定二维码图片仅适用于 `chat.jiuliu.org`；如果使用其他域名二维码会隐藏，避免指向错误站点。

## 部署后必须验证的项目

| URL/操作 | 预期结果 |
|---|---|
| `/` | 官网页面正常显示，移动端没有横向滚动 |
| `/manifest.php` | JSON，含 `siteVersion`，不包含管理员密码 |
| `/admin/`（HTTPS） | 登录页面（初始化前为说明页面） |
| `/admin/private/` | **404** |
| `/admin/private/auth.php` | **404** |
| `/admin/private/releases.php` | **404** |
| `/admin/lib.php` / `/admin/init.php` | **404** |
| `http://你的域名/admin/` | 不应允许通过 HTTP 登录；推荐在 Nginx 层 301 到 HTTPS |
| 登录、上传、发布 | 最新版本/日志同步到官网 |

**如果没有安装 Nginx 拒绝规则，`.htaccess` 不会救你：Nginx 根本不读取 `.htaccess`。**

## 大文件上传说明

如果 Web 后台提示上传大小限制，请同时检查 PHP `upload_max_filesize`、`post_max_size`、`max_execution_time` 和 Nginx `client_max_body_size`。不建议随意把全站限制调到 1GB；大安装包可直接用宝塔文件管理或 SFTP 上传到 `app/`，后台会自动识别，无须修改源码。

## 备份、恢复与权限

- 必须备份 `admin/private/`（管理员密码哈希及全部版本记录）、`app/`、`logo/`、`ico/` 和 `main1/` 至 `main4/`。
- 全新机器可以独立安装；需要迁移已有生产发布记录时，再安全转移私有数据和真实安装包。
- 建议将 `admin/private/` 权限控制为 PHP 运行账户可写，其他本地普通用户不可访问。不要把生产状态文件回打包到公开的空白发行版。
- 若需要改管理员密码，登录后台的“修改后台密码”即可，不要删除原始密码哈希文件后重新初始化。
- 如通过 CDN/HTTPS 反向代理，必须确保 PHP-FPM 收到可信的 `HTTPS=on`。不要把客户端提交的 `X-Forwarded-Proto` 直接当作可信任依据。

## 安全说明

此网站用于小规模自建软件下载发布。后台拥有图形验证码、按 IP 失败次数限制、Session Cookie、CSRF 校验、输出转义和密码哈希；这些机制不等同于商业级审计。请使用 HTTPS、及时升级 PHP/Nginx、妥善备份，并只发布经过验证的安装包。后台公开访问仍应考虑额外 IP 白名单、宝塔访问限制或 VPN。

## 登录验证码与 IP 临时封禁

- 每次后台登录必须输入有效期 3 分钟、提交一次即作废的 **5 位图形验证码**。可点击“换一张”刷新。验证码是本机 PHP 生成的 PNG，不需要外部服务或 GD，**依赖 PHP zlib**。
- 同一来源 IP **15 分钟内累计失败 8 次**（包括验证码错误和密码错误）后，**在应用层暂停登录 30 分钟**；自动到期，不需要去防火墙解除封禁。失败计数通过独占文件锁持久化，PHP 进程重启后仍然有效。
- 调整数值：仅需编辑 `admin/lib.php` 中 `JL_LOGIN_MAX_FAILURES`（默认 8）、`JL_LOGIN_WINDOW_SECONDS`（默认 900）、`JL_LOGIN_BAN_SECONDS`（默认 1800）。
- 默认使用服务器看到的 `REMOTE_ADDR`；**不会直接信任请求头中的 `X-Forwarded-For`**。如果网站通过 Cloudflare/上游反代且所有用户共享同一个出口 IP，应该只在 Nginx 对可信代理配置真实 IP 解析，避免一位访客触发其他人一起锁定。
- 本站图形验证码属于基础阻挡，不等同于经过风险评分的商用验证码；公网高流量或遭大规模攻击时，还应在 Nginx/WAF 配合限流，并将后台限制在 VPN/IP 白名单范围。

## 旧版本已经上线时如何覆盖

1. 备份**整个网站**，尤其是 `admin/private/`、`app/`、`logo/`、`ico/` 和 `main1`～`main4`。
2. 合并解压本 ZIP 的网站文件，**不要删除服务器现有的 `admin/private/auth.php`、`releases.php` 或安装包**。ZIP 不带真实账号/发布数据。
3. 保留并核验 Nginx 私有目录拒绝规则，确保全站 HTTPS，确认 `admin/private/` 不可从公网访问。
4. 访问 `/admin/`，应该出现验证码；输入原有密码即可登录。如果遇到权限错误，执行前面的 `--repair-permissions` 命令，选择正确 PHP-FPM 用户。


## v10.3.0：真正重做的 Studio 首页设计

本次彻底替换了首页 HTML 结构，并新增 `assets/css/studio.css`，采用全屏深色沉浸首屏、原生截图融入场景、浅色杂志式内容区、拼贴式双端界面展示与重新设计的下载中心。不是简单替换几张图片。`admin/` 的账户、验证码、IP 限流与发布接口逻辑没有改变，用户数据可保留。

**重要：目前完整网站包不附带上游二进制截图。** 这不影响后台、版本发布与下载；如果想让首页出现 HuLa 官方真实画面，务必在部署后执行 `bash tools/download-hula-screenshots.sh`，或直接将截图上传至 `main1/`（PC）、`main3/`（Android）。执行前先确认来源授权，并保留来源说明。没有图片时页面会展示具有清晰标识的设计占位图，不会伪造真实客户端截图。CSS 版式本身不依赖外部图片即可正常渲染。

### v10.2 发布与覆盖注意事项

- 这是独立、完整的 Nginx/PHP 网站根目录发行包，从零安装不需要旧版。不要把测试环境的密码、账号或安装包打进新包。
- 已有 v10.x 站点升级：首先**完整备份**；保留服务器 `admin/private/`、`app/`、`logo/`、`ico/`、`main1/`～`main4/` 的真实文件，合并替换程序代码和页面文件，**不要清空根目录**。
- 仍须使用 `nginx-security.conf.txt` 的私有目录阻断规则；`.htaccess` 在 Nginx 上无效。
- 官网版本 `10.3.0` 与任一真实客户端版本无关，客户端版本以发布后台填写的信息为准。

## v10.3.0：真实客户端视觉展示

首页展示桌面、手机组合画面，默认读取 HuLa 官方仓库截图（`preview/img2-*.webp`、`img3-*.webp`）。这只是设计预览素材，**不能当作九流Chat当前已部署版本的真实功能证明**。

- 有外网时，页面会优先读取 `assets/img/hula/` 中的本地截图；不存在则回退读取 `raw.githubusercontent.com/HuLaSpark/HuLa/master/preview/` 的官方素材。
- **建议自行缓存到网站目录**，避免依赖 GitHub 加载速度。在网站根目录执行：`bash tools/download-hula-screenshots.sh`。需要 `curl` 和可访问 GitHub 的网络。下载不成功不会影响后台登录/安装包发布，只会令截图暂时无法显示。
- `main1/` 放入你自己的 Windows 截图后，会自动覆盖首屏桌面主图；`main3/` 放入自己的 Android 截图后会自动覆盖首屏手机主图。`main2/`、`main3/`、`main4/` 的轮播优先使用本地原有目录里的用户素材。
- HuLa 项目来源：https://github.com/HuLaSpark/HuLa ，使用 Apache License 2.0；源截图不应冒充自家构建的精确界面。仓库原始许可已收录在 `assets/img/hula/LICENSE-HuLa.txt`。
- 本版保留之前的管理员账户、发布信息、验证码、IP 临时封禁、SSH 初始化与 Nginx 隐私目录保护，不更改它们的实现和部署方式。
- **管理员密码、账号及真实安装包不包含在发行包中。** 现有站点覆盖时保留 `admin/private/` 与 `/app` 数据。


## v10.3.0 全站精修

本版本新增 `assets/css/refined.css`、`admin/admin-refined.css` 与 `admin/admin-theme.js`。首页、关于页、隐私页和后台都有一致的视觉结构，日间/夜间配色和手机端布局均经过回归测试。后台鉴权与存储未改变，覆盖部署时请保留原 `admin/private/`、`app/`、`logo/` 与截图目录。后台主题代码使用同源外部脚本，遵循原有 `script-src 'self'` 内容安全策略。详细变更见 `DESIGN-CHANGES.md`。
