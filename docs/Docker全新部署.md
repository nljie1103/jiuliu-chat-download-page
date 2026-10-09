# Windows / Linux / ARM64：Docker Compose 全新安装

依赖：Docker Engine + Compose 插件（Windows 请使用 Docker Desktop）。**不需要预先安装 PHP、Apache、Nginx 或旧版九流Chat 官网。** 第一次 `up --build` 时需要联网拉取官方 PHP Apache 镜像。

1. 解压完整发行包，进入包含 `docker-compose.yml` 的最外层目录。
2. 执行 `docker compose up -d --build`；或在 Linux 执行 `bash scripts/start-linux.sh`，在 PowerShell 执行 `./scripts/start-windows.ps1`。
3. 首次设置管理员密码：`docker compose exec web php admin/init.php`，按提示输入两次至少 12 位密码。
4. 当前电脑打开 `http://127.0.0.1:18080/` 和 `http://127.0.0.1:18080/admin/`。只在本机回环地址允许 HTTP 管理后台；远程访问请通过 HTTPS 反向代理。
5. 登录后台上传软件并填写真实客户端版本信息。`app/` 和 `admin/private/` 被映射到本机目录，Docker 重启后数据不会清空。

## 端口与生产域名

- 默认仅监听 **127.0.0.1:18080**，不会直接公开到互联网。改端口可设置环境变量 `JIULIU_PORT=18081`，并重新 `docker compose up -d`。
- 如果已使用宝塔 Nginx，给新域名配置 SSL，再反向代理到 `http://127.0.0.1:18080`。请设置 Host 和 `X-Forwarded-Proto $scheme`；这时不要再让宝塔 PHP 处理此站点 `/manifest.php`，它应转发给 Docker 内的 Apache PHP。
- 使用现有 Nginx `server` 配置时，确认所有 URL（包括 `.php`）都被反向代理处理；可参考：

```nginx
location ^~ / {
    proxy_pass http://127.0.0.1:18080;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
}
```

- 用 Docker 方式时，Apache 已禁止外部请求 `/admin/private/`、`/admin/lib.php`、`/admin/init.php`。**不要**再把容器 80 端口直接暴露到公网。
- Docker 默认 PHP 上传上限约 512 MB；更大文件可直接放入宿主机 `site/app/`，并确保 PHP 容器对该目录有读取权限。

## 检查与维护

```bash
docker compose ps
docker compose logs --tail=60 web
docker compose exec web php /var/www/html/admin/init.php
docker compose stop
docker compose up -d
```

`init.php` 只能执行一次；已经初始化时不用重复运行。更改密码请登录网页后台操作。
**异机迁移：**备份整个发行目录（尤其 `site/app/`、`site/admin/private/` 和真实截图/Logo），在另一台机器解压后执行 `docker compose up -d --build`，保留原管理员账户和发布记录。
