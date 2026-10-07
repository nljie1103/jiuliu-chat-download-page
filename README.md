# HuLa 下载页 v5（纯静态）

这一版重点修改：

- 背景不再是纯黑 + 一块紫色：改为深蓝 / 靛青 / 紫 / 青多层渐变、Aurora 色雾、轻纹理、光束。
- 增加轻量 Canvas 粒子背景，粒子速度和连接线都刻意压低，不影响正文阅读。
- 4 个截图位置全部升级为轮播图；支持自动轮播、左右箭头、圆点、鼠标悬停暂停、移动端简单滑动。
- 没有任何图片时仍显示占位设计；只放 1 张图片时自动变成静态展示，不显示轮播控件。
- 仍然是纯 HTML/CSS/JS，不需要 Node、Vite 或构建工具。

## 截图放置

把真实 HuLa 截图放入 `assets/images/`，文件名如下：

### 首页主视觉（横图）
- `hero-1.png`
- `hero-2.png`
- `hero-3.png`

### 聊天功能展示（横图）
- `chat-1.png`
- `chat-2.png`
- `chat-3.png`

### Android 展示（竖图）
- `mobile-1.png`
- `mobile-2.png`
- `mobile-3.png`

### 设置 / 文件 / 好友等细节（横图）
- `detail-1.png`
- `detail-2.png`
- `detail-3.png`

可以只放其中一部分，不需要凑满 3 张。

## 安装包

仍然使用：

- `app/pc.exe`
- `app/pc.msi`
- `app/anzhuo.apk`

## 本地预览

直接双击 `index.html` 即可。部署到 `chat.jiuliu.org` 时，把整个目录上传到网站根目录。
