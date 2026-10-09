# 九流Chat 下载页 v10.0.0 — Nginx/PHP 完整网站（从零部署）

**这是完整网站源码，不是升级补丁，不需要旧版 v8.1/v8.1.1，也不需要 Docker、数据库、Node.js。**

## 运行要求

- Nginx + PHP-FPM，PHP **8.0+**（建议 8.2/8.3）。
- 为网站域名配置有效的 **HTTPS**；管理后台没有 HTTP 例外。
- 宝塔或其他 Nginx 面板均可，安装包目录保持可被浏览器正常下载。
- 后台 PHP 数据存于 `admin/private/`，**部署前必须将 `nginx-security.conf.txt` 里的安全规则添加到 Nginx 的 `server {}` 中**。

## 第一次安装：从一个空网站目录开始

1. 在宝塔新建一个 **PHP 网站**（不要选纯静态），为域名申请 SSL 证书并启用 HTTPS。
2. 将本 ZIP **全部文件直接解压到该网站的根目录**，使 `index.html`、`manifest.php` 位于网站根目录，而不是额外的子目录。
3. 在宝塔「网站 → 该站点 → 配置文件」找到实际站点的 Nginx `server { ... }`，将 `nginx-security.conf.txt` 的 4 条 `location` 规则添加进去。**放进网站文件夹不会自动生效。** 不要覆盖已有 PHP、SSL 配置。
4. 使用 `nginx -t` 检查语法，成功后执行 `nginx -s reload`（或者点击宝塔的保存/重载功能）。先检查安全地址：`https://你的域名/admin/private/auth.php` 和 `https://你的域名/admin/lib.php` 均应返回 404。`/admin/private/`、`/admin/init.php` 同样返回 404。**这些安全检查不通过就不要初始化账号。**
5. 确认 PHP 正在解析：访问 `https://你的域名/manifest.php` 应得到 JSON，含 `"siteVersion":"10.0.0"`；**不能显示 PHP 源码**。使用纯静态配置会暴露敏感源代码，严禁继续部署。
6. 确认 PHP-FPM 的运行账户。宝塔通常为 `www`，但请以实际进程为准。只让 PHP 运行账户拥有 `admin/private/` 写权限；如需后台上传，给 `app/` 写权限。**不要 chmod 777。** 示例命令（网站根目录执行）：

   ```bash
   sudo chown -R www:www admin/private app
   sudo chmod 700 admin/private
   sudo chmod 750 app
   ```

   以上 `www` 是示例，不适合你的账户时必须替换。
7. SSH 进入网站根目录，运行一次初始化：

   ```bash
   sudo -u www php admin/init.php
   ```

   按提示输入两次不少于 12 个字符的管理员密码。初始化只允许 **CLI**，网页不能直接设置初始密码。若发现 PHP CLI 版本低于 8.0，请使用正确版本的 PHP CLI 路径，例如 `/www/server/php/82/bin/php`。
8. 访问 `https://你的域名/admin/` 登录后台。Windows 与 Android 等平台可以分别填写**真实客户端版本、发布日期、中英文更新日志、对应安装文件**；保存发布后首页自动同步。
9. 在后台上传 APK/EXE，或通过文件管理器把安装包放到 `app/`。Logo、图标、截图分别放到 `logo/`、`ico/`、`main1/`、`main2/`、`main3/`、`main4/`，刷新网页自动读取。

## 目录结构

```text
网站根目录/
├── index.html               首页
├── about.html               关于
├── privacy.html             隐私政策
├── manifest.php             公开版本/文件信息 JSON
├── assets/css/style.css     样式
├── assets/js/main.js        前端交互
├── assets/img/              页面图像
├── admin/
│   ├── index.php            管理登录/发布后台（只接受 HTTPS）
│   ├── lib.php              运行函数（必须 Nginx 禁止直访）
│   ├── init.php             只允许运行一次的 CLI 初始化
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

- **网站版本：10.0.0**，仅代表网页源码版本。
- **Windows / Android 客户端版本：**通过后台独立发布，不会自动变成 10.0.0。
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

此网站用于小规模自建软件下载发布。后台拥有登录限速、Session Cookie、CSRF 校验、输出转义和密码哈希；这些机制不等同于商业级审计。请使用 HTTPS、及时升级 PHP/Nginx、妥善备份，并只发布经过验证的安装包。后台公开访问仍应考虑额外 IP 白名单、宝塔访问限制或 VPN。
