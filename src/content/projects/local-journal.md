---
title: "日记 Local Journal"
published: 2026-11-07
order: 185
description: "完全运行在浏览器里的本地 Markdown 日记本，v1.2.1 换上「墨与纸」新视觉与墨色方章图标并发布 Windows 单文件 exe。没有账号、没有云端、没有后端——你的日记就是你自己文件夹里的几个 .md 文件。"
image: "https://opengraph.githubassets.com/1/WWKKX2/Local-Journal"
status: "published"
tags:
  - Markdown
  - 本地优先
  - Go
link:
  - label: "在线使用"
    icon: "material-symbols:open-in-new"
    value: "https://wwkkx2.github.io/Local-Journal/"
  - label: "下载 exe"
    icon: "material-symbols:download"
    value: "https://github.com/WWKKX2/Local-Journal/releases/latest"
  - label: "GitHub"
    icon: "fa7-brands:github"
    value: "https://github.com/WWKKX2/Local-Journal"
---

## 它解决什么问题

市面上的日记应用，数据大多躺在别人的服务器上。导出功能常常是残的，格式往往是私有的，服务哪天关了，记录也就没了。

Local Journal 把这件事彻底反过来：日记是**你本地文件夹里的 `.md` 文件**，应用只是一个编辑器。删掉应用，数据一点不少；运行时不发任何网络请求，断网也能写一整年。

## 核心特性

- **写作**：编辑 / 分屏 / 预览三模式；完整 Markdown（含表格、任务列表、`[[双向链接]]`、代码高亮）；工具栏选区包裹、格式回显；图片粘贴 / 拖拽 / 选择文件，自动压缩后按 SHA-256 落盘去重；停止输入 800ms 自动保存
- **AI 助手（可选，默认关闭）**：任意 OpenAI 兼容接口（预置 OpenAI / DeepSeek / Moonshot / 智谱 / 百炼 / Ollama），润色前左右对比再采用、拟标题、流式输出；API Key 只存浏览器 IndexedDB，不随导出带走
- **组织**：时间线、日历视图、全屏大日历（格子里直接显示标题 / 天气 / 心情）、多日记本、标签、心情天气、全文搜索
- **回顾**：那年今日、26 周写作热力图、连续记录天数、随机回顾、内置模板、版本历史（每篇 50 版可回滚）、回收站（30 天软删除）
- **体重记录**：千克 / 斤切换、按中国标准的 BMI 分级、目标体重进度、折线面积图（近 30 天 / 90 天 / 一年 / 全部，可切按次 / 周均 / 月均与体重 / BMI）
- **快捷键可自定义**：任意动作直接按新组合键改位，撞车提示占用者，单个或全部恢复默认

## v1.2.0 / v1.2.1 更新（2026-12-31 — 2027-01-01）

- **「墨与纸 · Ink on Paper」视觉升级**：暖纸底色 + 墨色文字 + 纸纹颗粒，黛青 / 琥珀 / 藏蓝三套强调色；卡片是「纸片」，悬停 3D 倾斜 + 指针高光 + 弹簧回正
- **主题切换柔边动效**：深浅色与强调色切换用 View Transitions 做径向渐变软边绽放，不支持的浏览器退回全页颜色过渡
- **Windows 单文件 exe**：Go + WebView2 内嵌整个站点（约 7.5 MB），仿 macOS 无边框红绿灯标题栏，固定端口组 47823–47826，单实例、绿色版
- **v1.2.1 应用图标**：改用界面同款墨色方章，exe 资源同步重建
- **作者主页入口**与在线版 `https://wwkkx2.github.io/Local-Journal/` 正式上线

## 技术形态

原生 HTML / CSS / JS，无框架、无构建、运行时零第三方依赖（仅 fflate 做 zip）；Markdown 渲染器自研（先整体转义再插标签，杜绝 XSS）；编辑器用 `textarea` 避开中文输入法组合态的光标跳动问题。CI 每次提交扫描全部源码，禁止出现 `fetch` / `XHR` / 外部资源，唯一豁免是用户主动开启的 `js/llm.js`。

浏览器支持：Chrome / Edge 86+ 完整功能（File System Access API）；Firefox / Safari 自动降级为内存模式，需用导出 zip 备份。exe 版数据在 `%LOCALAPPDATA%\LocalJournal\`，不写注册表。

> 如果 exe 所在目录带受限 ACL（例如部分受保护的项目目录），WebView2 子进程会被降权而无法启动，把 exe 复制到桌面或文档等普通文件夹再双击即可。