---
title: "Expl 仿 Finder 文件管理器"
published: 2026-12-19
order: 125
description: "外观高度还原 macOS Finder 的本地文件管理器：四种视图、Dock、快速查看、七色标签、废纸篓与明暗主题。主线是 Tauri 2 + Rust 桌面版，另带一个跑在浏览器里的静态演示。"
image: "https://opengraph.githubassets.com/1/WWKKX2/Expl"
status: "developing"
tags:
  - Tauri 2
  - Rust
  - 文件管理
link:
  - label: "在线演示"
    icon: "material-symbols:open-in-new"
    value: "https://wwkkx2.github.io/Expl/"
  - label: "GitHub"
    icon: "fa7-brands:github"
    value: "https://github.com/WWKKX2/Expl"
---

## 是什么

一个在浏览器里跑的、外观高度还原 macOS Finder 的**本地文件管理器**：抽象渐变壁纸、毛玻璃菜单栏、Dock、交通灯窗口控件、侧边栏、路径栏、快速查看、显示简介与设置面板都照着 Finder 复刻，真实读写本机文件系统。

当前主线是 **Tauri 2 + Rust 桌面版（v0.2.0）**：Rust workspace（`finder-core` 文件系统内核、`finder-platform` 系统集成、`finder-app` Tauri commands）复用原生前端，不再需要 Node 进程。原来的 **Node.js 本地服务 + 浏览器** 形态保留为回退方案，零 npm 依赖、`npm start` 即用。

## 能做什么

- **四种视图**：图标（真实缩略图 + 标签圆点）、列表（可展开层级、表头排序、行内重命名）、列（级联列 + 文件预览）、画廊（大图预览 + 胶片条）
- **文件操作**：新建文件夹、重命名、复制 / 剪切 / 粘贴、拖拽移动、复制副本、移到废纸篓 / 放回原处 / 清空、撤销轻提示
- **七色标签**：右键或工具栏切换，标签页视图实时过滤，重命名和移动时标签跟随
- **快速查看**：文本、图片、PDF、音频、视频、文件夹摘要，空格键开关、方向键切换
- **搜索**：按名称递归搜索（限时 / 限量 / 限深度，跳过 `node_modules`、`.git`、`AppData` 等目录）
- **桌面氛围**：Dock 悬停放大与运行指示点、控制中心弹层、完整明暗主题、全内联 SVG 图标
- **快捷键**：保留 `⌘` 标签用于还原视觉，在 Windows / Linux 上同时接受 `Ctrl`

## 技术形态

| 层 | 选型 |
|---|---|
| 桌面外壳 | Tauri 2 + Rust（win-x64 打 NSIS 安装包） |
| 文件系统内核 | `finder-core`，操作串行化 + 回收站独立索引 + 标签重映射 |
| 系统集成 | `finder-platform`，枚举本机磁盘卷、打开方式、资源管理器定位 |
| 前端 | 原生 HTML / CSS / JS，无框架、无构建，内联 SVG 图标 |
| 本地预览 | `public/vendor/` 离线内置 pdf.js、mammoth.js |
| Web 回退版 | 零依赖 Node HTTP 服务（`server.js`）或静态演示后端 |

## 在线演示

GitHub Pages 只能托管静态文件，所以线上挂的是**静态演示版**：前端是完整的 `public/`，`site-demo/demo-backend.js` 在浏览器里接管 `/api/*`，文件系统来自仓库自带的 `demo-folder/`。新建、重命名、移动、废纸篓、标签等写操作只在内存生效，刷新页面即恢复初始状态，不读写访问者电脑上的真实文件。

## 说明

- 桌面版面向 Windows 10 / 11（x64），暂未提供 macOS / Linux 安装包
- 当前版本未做代码签名，首次运行 exe 或安装包可能触发 SmartScreen 提示（更多信息 → 仍要运行）
- 代码以 MIT 许可发布；内置第三方库各随其原许可