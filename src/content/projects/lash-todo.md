---
title: "Lash Todo"
published: 2026-12-06
order: 180
description: "用地图代替列表的 todo 应用，v1.0.0 带来「子午线」界面外壳与三种形态：单文件 HTML 浏览器版、Go + WebView2 Windows 桌面版、键盘驱动的终端 TUI 版。横轴是可无限缩放的混合时间轴，纵轴是生活 / 工作 / 学习 / 健康四条泳道。"
image: "https://opengraph.githubassets.com/1/WWKKX2/Lash-todo"
status: "published"
tags:
  - Canvas 2D
  - Go
  - 时间管理
link:
  - label: "在线使用"
    icon: "material-symbols:open-in-new"
    value: "https://wwkkx2.github.io/Lash-todo/"
  - label: "下载 exe"
    icon: "material-symbols:download"
    value: "https://github.com/WWKKX2/Lash-todo/releases/latest"
  - label: "GitHub"
    icon: "fa7-brands:github"
    value: "https://github.com/WWKKX2/Lash-todo"
---

## 它解决什么问题

普通 todo 应用默认「todo = 可以完成的动作」。但「高考」不是动作，是**一个时间点 + 围绕它的一堆准备动作**。而 1 小时和 1 年之间差了 8760 倍——任何线性时间轴都装不下这个尺度差。

Lash Todo 的答案是**二维化**：

- **横轴 = 时间**，用 asinh 混合投影（`u = asinh(d / S)`，S = 1 天）。近处近似线性，1 小时能看清；远处近似对数，1 年能塞进一屏
- **纵轴 = 领域泳道**：生活 / 工作 / 学习 / 健康
- **点的大小 = 事件分量**（todo / task / milestone），颜色 = 领域，圈 = 里程碑
- **渐进浮现**：距离越远越小越淡，里程碑永远满亮——远处的石头有存在感，但不抢戏

## 功能

| 模块 | 说明 |
|---|---|
| 缩放与平移 | 滚轮 / 捏合以光标为锚点缩放，拖拽平移，今天 / 本周 / 本月 / 今年四档快捷 |
| 刻度尺 | 几何级数刻度（1h → 2h → 4h → … → 1y），随缩放自动切换 |
| 密度带 LOD | 极远缩放下小 todo 聚合成加权折线（权重 1/2/3），crossfade 不硬切 |
| 界面外壳 | 只保留「子午线」：哑光地面 · 实体薄片 · 3D 提升卡 / 驻留详情 / 聚光 |
| 主题 | 亮 / 暗两档（首次跟随系统，可手动切换并记忆）；切换走 View Transitions 软边径向揭示 + canvas 逐帧插值，不支持时 520ms 回退 |
| 交互 | 框选批量处理、拖拽改时间、跨泳道移动、右键菜单、键盘导航、搜索跳转、多行备注 |
| 命令模式 | `Ctrl+/` 或 `:` 唤出：`add 倒垃圾 @30m #生活`、`mv 高考 @2027-06-07`、`done`、`tag`、`size`、`find`、`filter`、`theme`、`span`、`export`、`undo` 等，缩到看不清卡片也能精确指认某一条 |
| 数据 | IndexedDB 持久化、JSON 导入导出、实时时间流动 |
| 提醒 | 事件结束前提醒、里程碑倒计时与鼓励语 |
| 适配 | 桌面大画布优先，手机竖 / 横屏抽屉式布局 + 触屏手势 |

## 三种形态（v1.0.0）

- **浏览器版**：`web/index.html` 单文件 Canvas 2D，零依赖、零构建、双击即开，是全项目唯一真源
- **Windows 桌面版**：`pack/` 用 Go + WebView2 把整个 `index.html` 打进单文件 exe（约 7.5 MB），起 `127.0.0.1:47823` 本地服务 + 仿 macOS 红绿灯标题栏，`build.bat` 一键构建；数据在 `%LOCALAPPDATA%\LashTodo\WebView2`
- **终端 TUI 版**：`node tui/main.mjs` 在备用屏里键盘驱动，`h j k l` 移动、`hjkl`/方向键平移、`v` 范围选、`:` 命令模式；与浏览器版共享核 `tui/core.mjs`（由 `web/index.html` 抽取并逐字节校验），还支持 `--json` / `--snapshot --plain` 脚本化输出

## 技术形态

浏览器版是单文件 HTML + Canvas 2D，全部自绘、没有框架也没有构建步骤；桌面版是 Go 静态二进制 + WebView2（`CGO_ENABLED=0` 可构建）；TUI 是零依赖 Node ESM。回归靠 22 个浏览器脚本（Playwright / Chromium）与终端脚本，主回归 60fps 基准 avg 16.7ms / p95 16.8ms。