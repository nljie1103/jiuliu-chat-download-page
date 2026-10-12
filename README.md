<div align="center">

# 💬 九流 Chat 下载页

**基于 HuLa 客户端定制的软件下载与版本发布网站**

提供 Windows、Android 等客户端的下载入口、产品界面展示，以及版本与更新说明管理。

**当前源码版本：v10.3.1** · **Nginx + PHP 8.0+** · **支持中英文与日/夜主题**

[📦 版本下载](https://github.com/nljie1103/jiuliu-chat-download-page/releases) · [📚 版本历史](https://github.com/nljie1103/jiuliu-chat-download-page/tags) · [🌐 网站](https://chat.jiuliu.org)

</div>

---

## ✨ 功能

| 功能 | 说明 |
| :--- | :--- |
| 多平台下载 | 通过 `/app/` 提供 Windows EXE/MSI、Android APK 等真实安装文件 |
| 版本发布后台 | PHP 管理页面、版本信息、更新日志、安装包管理 |
| 截图展示 | 从 `main1/`、`main2/`、`main3/`、`main4/` 本地目录读取截图 |
| 自适应外观 | 中/英文显示、日/夜主题、移动端响应式布局 |
| 动态资源索引 | `manifest.php` 读取规定目录里的公开图片和下载资源 |
| 后台安全 | HTTPS、验证码、管理端访问控制、Nginx 敏感文件拦截规则 |

## 📥 快速开始（v10.3.1）

1. 打开 [Releases](https://github.com/nljie1103/jiuliu-chat-download-page/releases)，下载 `jiuliu-chat-download-page-v10.3.1.zip`。
2. 准备启用 PHP-FPM 的 **Nginx + PHP 8.0+** HTTPS 网站（如宝塔中的 PHP 网站）。
3. 解压完整站点到域名根目录，确认 `index.html`、`manifest.php` 在根目录。安装包**不是源码自带的**，须按需上传到 `app/`。
4. 将 ZIP 内 `nginx-security.conf.txt` 中要求的规则加入实际站点的 Nginx `server {}` 配置，执行 `nginx -t` 后重载。**仅把 .conf.txt 放在网站目录不会自动生效。**
5. 按 ZIP 的 `INSTALL-QUICKSTART.md`，在首次部署时运行 `sudo php admin/init.php` 进行权限和管理员初始配置。已有数据的站点不要重新初始化。
6. 进入 `https://你的域名/admin/` 进行管理；浏览器公开访问 `/admin/lib.php`、`/admin/init.php` 及 `/admin/private/` 必须被拒绝（按安装说明预期为 404）。

> 强烈建议上线前在隔离环境验证 Nginx、PHP-FPM、目录权限、后台登录和下载流程；此仓库保留原始版本代码，但不等于所有历史版本均通过生产环境测试。

## 📁 项目结构（v10.3.1）

```text
jiuliu-chat-download-page/
├── index.html                 # 官方下载主页
├── about.html                 # 关于页面
├── privacy.html               # 隐私政策页面
├── manifest.php               # 公开下载、图片等资源列表接口
├── nginx-security.conf.txt   # 必须手动合入 Nginx 的安全规则
├── INSTALL-QUICKSTART.md     # 部署操作说明
├── DESIGN-CHANGES.md         # 界面演进说明
├── README.md                 # GitHub 项目说明
│
├── admin/                    # PHP 版本发布及下载管理后台
│   ├── index.php             # 后台入口
│   ├── init.php              # 首次部署初始化
│   ├── lib.php               # 后台数据处理与权限逻辑
│   ├── captcha.php           # 验证码
│   ├── admin.css             # 后台样式
│   ├── admin.js              # 后台交互
│   ├── admin-refined.css     # 后台视觉精修
│   ├── admin-theme.js        # 后台主题控制
│   └── private/              # 私有数据目录，严禁公网直接读取
│
├── assets/
│   ├── css/                 # 网站样式
│   ├── js/                  # 前端交互脚本
│   └── img/                 # 站点图像资源
│
├── app/                      # 放置实际 EXE、MSI、APK（原 ZIP 仅有说明）
├── logo/                     # 自定义 Logo
├── ico/                      # 网站 favicon
├── main1/                    # 首页桌面主视觉
├── main2/                    # 第二屏桌面截图
├── main3/                    # 手机截图与轮播
├── main4/                    # 第三屏桌面轮播
└── docs/                     # 项目历史来源与发布规范（GitHub 文档）
```

## 🧱 技术演进

| 阶段 | 版本 | 技术与变化 |
| :--- | :--- | :--- |
| 初始前端 | v1–v3 | Vue 3、Vite、pnpm，定制软件下载页和截图占位 |
| 纯静态 | v4–v7 | 原生 HTML/CSS/JS、轮播、主题和双语支持 |
| 动态资源 | v8–v8.1.1 | 增加 PHP 清单接口，按目录扫描图片和客户端文件 |
| 发布后台 | v10.0.0 多个构建 | 完整站点与管理后台，探索 Docker、宝塔及 Nginx/PHP 部署形式 |
| 外观与体验 | v10.1–v10.3.1 | HuLa 视觉、Studio 设计、后台精修与本地图片轮播 |

特别说明：v10.0.0 存在多个实际交付的不同构建，对应 Git 标签 `v10.0.0`、`v10.0.0.1` 至 `v10.0.0.4`，只是为区分交付包建立的 Git 修订标签，安装包内部未必采用四段版本号。

## 🔒 运行与安全

- 后台应使用 HTTPS，不要允许公网下载 `admin/private/`、`admin/lib.php` 或 `admin/init.php`。
- 管理密码、会话、私有数据及真实软件安装包请在部署环境中管理，不要提交敏感信息到 Git。
- 首次安装需要正确的 PHP-FPM 文件访问权限；务必按照当版安装文档操作。
- 历史源码中可能包含不同部署形式，切换大版本时不要直接覆盖生产站点的 `app/`、图片目录和 `admin/private/`。

## 📦 历史源码与可验证性

- 每个 Tag 对应一次当时保存的完整 ZIP 源码快照，Release 附件保留原 ZIP **完整字节**；为区别同号构建，部分 Release 附件文件名已规范化。
- 原始 ZIP 文件名、SHA-256、ChatGPT 文件库的交付日期及 Git SHA 见 [历史审计表](docs/历史版本清单.csv)。
- 标签源代码逐文件与当时 ZIP 一致；`main` 另增加 GitHub 说明文档，不改变历史标签内容。
- **版本来源和语法检查不等于真实网站安装验收。** 使用前应测试安全配置、资源加载和后台权限。

## 📄 原项目与版权说明

本网站围绕 HuLa 聊天客户端的下载与介绍进行定制。**网站历史 ZIP 中没有统一的顶层 LICENSE 文件，因此没有擅自声明本网站代码采用 MIT 或 GPL 许可证。** 第三方素材、名称和上游项目的许可需分别遵守其原有条款。具体权属以各文件实际许可为准。

---

<div align="center">
九流网络 · Jiuliu Network
</div>
