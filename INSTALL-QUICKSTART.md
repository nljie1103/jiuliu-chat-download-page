# 九流Chat 下载官网 v10.3.1 — Nginx/PHP 完整部署

1. 宝塔中新建 PHP 8.0+ 的 HTTPS 网站，把本 ZIP **全部文件**解压至网站根目录，确保 `index.html` 与 `manifest.php` 位于根目录。
2. 将 `nginx-security.conf.txt` 中的 `location` 规则手动加入该站点的 Nginx `server {}` 配置，执行 `nginx -t` 检查并重载；确认 `/admin/private/auth.php`、`/admin/init.php`、`/admin/lib.php` 均返回 **404**。
3. 全新安装 SSH 进入网站根目录执行 `sudo php admin/init.php`，按提示指定实际 PHP-FPM 用户（宝塔一般是 `www`），程序处理权限并设置管理员密码。已安装过的站点不要重新初始化。
4. 打开 `https://你的域名/admin/` 使用验证码+密码登录，上传客户端文件并管理更新日志。升级原有网站前务必备份、保留 `admin/private/`、`app/` 及现有截图目录。
5. 截图全部使用本地文件，无 GitHub 在线拉图和下载脚本：
   - `/main1/`：首屏 Windows 主窗口（建议横向 16:9 或 16:10）
   - `/main2/`：第二屏大型轮播（横向）
   - `/main3/`：首屏 Android 手机和手机轮播（竖向 9:19 左右）
   - `/main4/`：第三屏 Windows 大幅轮播（横向）
6. 需要更新展示图片时，删除对应目录中的旧图，上传新图，刷新网页即可。文件可用 `01.webp`、`02.webp` 等名称排序，无需修改源码。目录空时显示占位提示。

**说明**：这是完整独立网站源码（非升级补丁、非 Docker）。ZIP 不包括 EXE/APK、管理员密码、示例截图或私人数据。实际客户端截图由你上传；后台安全设置和版本发布功能保留。详见 `README.md`。
