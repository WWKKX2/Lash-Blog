---
title: "DS Stylus 桌面版"
published: 2026-12-26
order: 175
description: "用 Go + WebView2 把 DeepSeek 网页端封装成 Windows 单文件 exe：仿 macOS 无边框标题栏、实时指标 HUD（TPS、TTFT、上下文占用、token），以及一套 INK & ULTRAMARINE「墨与群青」纸感皮肤，双主题跟随 DeepSeek。"
image: "https://opengraph.githubassets.com/1/WWKKX2/ds-stylus"
status: "developing"
tags:
  - Go
  - WebView2
  - DeepSeek
link:
  - label: "GitHub"
    icon: "fa7-brands:github"
    value: "https://github.com/WWKKX2/ds-stylus"
---

## 是什么

一个**非官方**的 DeepSeek 桌面客户端：把 [chat.deepseek.com](https://chat.deepseek.com/) 封装成 Windows 单文件 exe（约 3.55 MB），用 Go + WebView2 起独立窗口，皮肤、标题栏与指标插件通过 `go:embed` 内嵌并在页面脚本执行前注入。

网页本身**原样加载、不改写逻辑**，不修改页面结构、不上传任何数据，只额外叠三样东西：标题栏、指标状态条和一层纯视觉皮肤。

## 叠加了什么

- **仿 macOS 无边框标题栏**：左上红绿灯（关闭 / 最小化 / 最大化）、圆角、边缘缩放热区，页面整体下移 38px 不遮挡内容，INK 平涂版配色
- **指标状态条（HUD）**：默认停靠在输入框底部工具栏行，实时显示 **TPS、TTFT、上下文占用、本轮输入 / 输出 token**；点 `⌃` 展开明细面板，可拖动自由浮动并记忆位置，双击复位，`Alt+M` 显隐；Shadow DOM + `all: initial` 隔离
- **INK & ULTRAMARINE（墨与群青）皮肤（2027-01-01 新增）**：把 DeepSeek 页面渲染成纸感刊物——暖纸 / 曜石双主题跟随 DeepSeek 深浅切换，重绘背景、侧栏、消息气泡、输入框、代码块、表格、按钮与滚动条；发丝线 + 平涂 + 群青 `#2742F5`、纸感噪点；侧边栏默认展开（自动检测折叠态并点击页面自带切换按钮）

## 指标怎么来的

| 通道 | 说明 |
|---|---|
| 主：`XMLHttpRequest` 拦截 | 真站走 XHR SSE，精确 token 来自 `usage_breakdown` |
| 兜底：DOM 观察 | 按整条助手消息容器观察增量，识别重渲染、估算上下文 |
| 记录 | 每轮结束追加一条 JSON 到 `metrics.jsonl`（10 MB 滚动，保留 3 份历史） |

真站已验证：注入、停靠、端到端一轮指标（`source:"sse"`、精确输入/输出 token、TTFT、均值 TPS、上下文上限）与明细面板展开。

## 技术形态

| 层 | 选型 |
|---|---|
| 桌面外壳 | Go + WebView2（`jchv/go-webview2`），`go:embed` 单文件 exe，宿主 v0.2.0 |
| 指标内核 | `web/core/metrics.core.js`（v1.3.0），UMD 纯逻辑，可 Node 直接单测 |
| 适配器 | XHR / fetch / EventSource 拦截 + DOM 兜底 + 上下文上限读取 |
| 皮肤 | `web/shells/skin.js` + `web/ui/skin.css`，只动视觉不拦页面逻辑 |
| 测试 | `node --test` 21 项（内核 11、SSE/fetch 回放 6、XHR 回放与异常 4） |
| 运行数据 | `%LOCALAPPDATA%\DeepSeekStylus\`（profile、`metrics.jsonl`、`host.log`），不写注册表 |

命令行参数：`-debug` 开 DevTools 与诊断日志、`-url <地址>` 指定初始地址、`-version` 打印版本、`-probe` 自动发一条测试消息。首次在窗口里登录一次 DeepSeek，登录态存在本地 profile，之后免登录。页面控制台 `__DSM__.diagnostics()` 可查看皮肤注入 / 主题 / 侧栏展开状态。

## 说明

- 非官方工具，与 DeepSeek 官方无任何关联；使用风险自负，请遵守 DeepSeek 服务条款
- 目前仅面向 Windows；主题美化已完成，托盘图标、自动更新尚未做；仓库还没挂 Releases，需要自行按 README 用 `build.ps1` 构建单 exe
- 项目开始时收集的第三方 Stylus 样式仅作设计参考，未内嵌进 exe，也不随仓库发布