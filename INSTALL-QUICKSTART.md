# 九流Chat 下载官网 v10.2.0 — Nginx + PHP 快速部署

1. 在宝塔创建 PHP 8.0+ 的 HTTPS 网站，并把本 ZIP **全部文件直接解压至网站根目录**（确认 `index.html`、`manifest.php` 在根目录）。
2. 将 `nginx-security.conf.txt` 的规则加入对应网站的 `server {}`；`nginx -t` 通过后重载 Nginx。确认 `https://域名/admin/private/auth.php`、`/admin/lib.php`、`/admin/init.php` 均为 404。
3. 新装执行一次 `sudo php admin/init.php`；按提示选择 PHP-FPM 用户，程序会自动修复文件权限并初始化管理密码。已经存在账号的站点**不要重跑首次初始化**。
4. 登录 `https://域名/admin/`（验证码 + 密码），发布版本和安装包。已有网站升级应备份并保留 `admin/private/`、`app/`、`logo/`、`ico/`、`main1/` 至 `main4/` 中的原有资料。
5. **推荐执行** `bash tools/download-hula-screenshots.sh` 将 HuLa 官方展示图保存到本机；如果下载失败，官网会尝试从 GitHub 加载，但部分网络可能无法访问。此命令只更新 `assets/img/hula/` 下的公开图片，不会修改管理员数据。
6. 如需换成你自己编译的客户端截图：`main1/` 上传横向 Windows 主屏（自动覆盖首屏桌面图），`main3/` 上传竖向 Android 截图（自动覆盖首屏手机图）；`main2` 和 `main4` 可设置其他功能截图。

**重要：**ZIP 内不含现成聊天客户端 EXE / APK、管理员密码或私人消息；预览图片为 HuLa 上游示例，不能视为你自建客户端的功能验收结果。更详细说明请看 `README.md`。
