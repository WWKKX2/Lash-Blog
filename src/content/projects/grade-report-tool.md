---
title: "成绩报告工具"
published: 2026-10-02
order: 150
description: "面向新高一 / 高二 / 高三的成绩记录与分析工具。v1.1.0 换上 INK & ULTRAMARINE 新设计，新增 3D 数据沙盘、2160×2920 成绩报告海报导出与 Windows 单文件 exe。"
image: "https://opengraph.githubassets.com/1/WWKKX2/Grade-Report-Tool"
status: "published"
tags:
  - HTML
  - Canvas
  - 本地优先
link:
  - label: "在线使用"
    icon: "material-symbols:open-in-new"
    value: "https://wwkkx2.github.io/Grade-Report-Tool/"
  - label: "下载 exe"
    icon: "material-symbols:download"
    value: "https://github.com/WWKKX2/Grade-Report-Tool/releases/latest"
  - label: "GitHub"
    icon: "fa7-brands:github"
    value: "https://github.com/WWKKX2/Grade-Report-Tool"
---

## 为什么做这个

高中三年考了那么多次试，成绩散在成绩单、班级群和自己的记忆里，想知道「这学期到底有没有进步」「哪一科在拖后腿」，往往得手工翻一堆纸。

这个工具把每次考试的六科成绩录进去，剩下的交给图表和统计。

## v1.1.0 新东西（2026-12-31）

- **INK & ULTRAMARINE 重设计**：墨色 + 群青的新视觉，深色模式换肤是从主题按钮位置晕开的软边径向「墨染」过渡
- **立体数据沙盘**：零依赖 Canvas 2D 自研透视投影，六科均分柱阵 / 总分塔阵 / 层次阶梯三个场景，可拖动环绕、悬停读数、双击复位
- **导出报告图片**：一键生成 `2160 × 2920` PNG 成绩报告海报（纯 Canvas 离屏排版，不截 DOM），预览可切「浅色纸面 / 深色图纸」
- **Windows 单文件 exe**：Go + WebView2，仿 macOS 标题栏，单个 `GradeReport.exe`（约 7.7 MB）双击即用，可随便挪位置
- **作者主页入口**：顶部导航、页脚、设置内链统一指向 GitHub 主页，exe 内点击交给系统默认浏览器打开

## 功能

- **六科成绩录入**：语文 / 数学 / 外语 / 首选二选一 / 再选四选二，按「3+1+2」组合来
- **概览**：总分平均、最近一次完整考试总分、院校层次参考、六科平均横向条形
- **成绩**：按考试 / 按科目双视角查看
- **图表**：自研 Canvas 雷达图（得分率归一）+ 趋势折线，缺考自动断线、绝不补 0
- **统计**：单科平均（含不完整考试的已录科目）、总分平均（仅统计完整考试）
- **设置**：选科组合、自定义满分、院校层次区间编辑器、导出 / 导入 JSON / 清空、导出报告图片
- **深色模式 + 响应式**：跟随系统 + 手动切换，桌面 / 平板 / 手机都能用

## 技术形态

单个 `index.html` 约 4869 行 / 223 KB（HTML + CSS + JS 全内联）。没有 CDN、没有 `fetch`、没有 ES Module、不需要服务器、不需要构建，Chrome / Edge / Firefox 双击就能开。数据存在浏览器 `localStorage`，设置里可以导出 JSON 备份。

exe 版内嵌同一份 `index.html`，数据落在 `%LOCALAPPDATA%\GradeReportTool\WebView2`，与浏览器直开的那份互相独立，两边可用 JSON 导入导出互通。

> 用隐私模式打开、或浏览器禁用了本地存储时，页面顶部会弹出橙色警告条——此时数据只在内存里，记得先导出备份。