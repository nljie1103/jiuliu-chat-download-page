# 九流Chat 官网下载页 · v10.0.0 完整独立发行版

本压缩包是**可从零安装的新站完整源码**，而非升级补丁。它直接包含首页、下载页、关于页、隐私页、PHP 资源接口、后台管理系统、样式、脚本、资源目录和 Docker 运行环境配置。**不需要任何 v8.1 或 v8.1.1 文件。**

## 首次部署，二选一

**宝塔 / 已有 Nginx + PHP**：将 `site/` 里的所有文件放入新网站根目录，按 `docs/宝塔全新部署.md` 初始化。PHP ≥ 8.0。

**全新 Linux/Windows 机器（推荐 Docker）**：在本目录运行 `docker compose up -d --build`，然后执行 `docker compose exec web php admin/init.php` 设置一次管理员密码。打开本机 `http://127.0.0.1:18080/`，后台 `http://127.0.0.1:18080/admin/`。公网必须通过 HTTPS 反代。详情 `docs/Docker全新部署.md`。

## 目录

```text
jiuliu-chat-download-page-v10.0.0-full/
├── site/                        # 可直接作为 Web 根目录的完整网站
│   ├── index.html              # 首页
│   ├── about.html / privacy.html
│   ├── manifest.php            # 自动读取公开资源和发布信息
│   ├── admin/                  # 带登录的版本管理后台
│   │   ├── index.php
│   │   ├── init.php             # CLI 首次初始化
│   │   └── private/           # 初始化后生成状态（不得公网读取）
│   ├── assets/                 # 页面 CSS、JS、内部资源
│   ├── app/                    # APK、EXE 等软件下载包
│   ├── logo/ ico/             # 自定义品牌图片和 favicon
│   └── main1/ main2/ main3/ main4/  # 真实产品截图
├── docker-compose.yml         # 独立运行环境
├── docker/                    # Apache PHP 运行镜像、安全设置
├── scripts/                   # Linux、Windows 启动辅助脚本
└── docs/                      # 两种从零安装说明
```

## 后台能力

- Windows、Android、macOS、Linux、iOS 和其他平台分别维护版本；填写真实版本号、发布日期和中英文更新日志。
- 可以选择现有文件，也可以后台上传 APK/EXE 等安装包，发布时计算 SHA-256；历史记录自动归档。
- 自动扫描 `app/`、`logo/`、`ico/` 和四个截图目录；支持按设备推荐下载、图片预览和下载帮助。
- PC 和移动端共用原 v8 风格，已保留 v8.1.1 横向溢出修复。
- 官网版本固定为 10.0.0；**客户端版本必须按实际 APK/EXE 构建填写，不能随官网自动变更**。

## 必须知道的限制

- 这里提供的是**完整下载网站**，不是 HuLa 聊天软件本体。你还需要上传自己已经构建好的安装包与真实客户端截图。首次安装时资源文件夹为空，网页会显示明确的截图占位，不会虚构可下载客户端。
- 没有默认后台用户名密码，防止新机器开放时被抢占。首次用 `php admin/init.php` 安全设置一次密码，之后都通过网页后台管理。
- 普通 PHP 服务器必须启用 HTTPS 并配置 `admin/private/` 拒绝访问；不要直接用纯静态网站托管后台。
- Docker 默认只绑定本机回环地址 `127.0.0.1:18080`；要给朋友公网使用，请配置自己域名的 HTTPS 反向代理。
- 官网二维码默认是静态预设域名，只有在对应域名下才显示；自定义域名应按说明重生成二维码。
- 原站点原有用户配置、旧版安装包不会自动出现在全新安装环境中。需要迁移数据时另行拷贝。

## 验证和备份

PHP 版本检查：`php -v`；可用 `php scripts/doctor.php`（压缩包根目录）检查文件、权限和管理员初始化状态。Docker 则运行 `docker compose exec web php /var/www/html/admin/init.php` 设置密码。

如果要移到第二台服务器，复制完整目录（包含使用过程中写入的 `site/app/`、`site/admin/private/` 和自定义资源目录），并保持数据文件私有访问限制；这比重复发布版本更省事。
