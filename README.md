# HuLa Download Page

## 开发
```bash
pnpm install
pnpm dev
```

## 构建
```bash
pnpm build
```

构建产物在 `dist/`。

## 主要配置
直接修改 `src/App.vue` 顶部 `CONFIG`：

- `appName`: 应用名
- `tagline`: 标语
- `description`: 简介
- `version`: 版本号
- `updatedAt`: 更新时间
- `showFeatures`: 是否显示功能介绍
- `showAllDownloads`: 是否显示全部下载
- `showShare`: 是否显示分享按钮
- `downloads[].enabled`: 控制每个平台入口是否显示
- `downloads[].href`: 安装包地址

默认示例：
- Android: `/app/anzhuo.apk`
- Windows EXE: `/app/pc.exe`
- Windows MSI: `/app/pc.msi`
- macOS: `/app/mac.dmg`
- Linux AppImage: `/app/linux.AppImage`
- Linux DEB: `/app/linux.deb`
- iOS: `/app/ios.ipa`
