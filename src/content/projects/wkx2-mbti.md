---
title: "WKX2's MBTI 十六型人格图谱"
published: 2026-12-12
order: 120
description: "能离线阅读、能答题、能导出报告的 16 型人格图鉴站。24 个静态页面、OEJTS / IPIP-50 与荣格八维三档自测，另外封成了约 10 MB 的 Windows 单文件 exe。"
image: "https://opengraph.githubassets.com/1/WWKKX2/WKX2-s-MBTI"
status: "published"
tags:
  - Python
  - 静态站点
  - Go
link:
  - label: "在线体验"
    icon: "material-symbols:open-in-new"
    value: "https://wwkkx2.github.io/WKX2-s-MBTI/"
  - label: "下载 exe"
    icon: "material-symbols:download"
    value: "https://github.com/WWKKX2/WKX2-s-MBTI/releases/latest"
  - label: "GitHub"
    icon: "fa7-brands:github"
    value: "https://github.com/WWKKX2/WKX2-s-MBTI"
---

## 是什么

把公开可读的 16 型人格资料重做成了一个**纯静态**的图鉴站：24 个 HTML 页面（首页 / 类型总览 / 16 型详情 / 荣格八维 / 八维自测 / 扩展题库 / 十六型测试 / 方法论 / 404），不依赖后端、不请求 CDN、不写 Cookie，断网也能读。

同一份 `dist/` 还被 Go 的 `//go:embed` 打进了一个约 10 MB 的 `MBTI-16.exe`，用 WebView2 起独立窗口，双击即用。

## 能做什么

- **16 型图鉴**：每型 8 个板块（人格 / 优缺点 / 职场 / 恋爱 / 朋友 / 亲子 / 同事 / 总结），正文为服务端预渲染，禁掉 JS 也完整可读
- **荣格八维**：Ni / Ne / Si / Se / Ti / Te / Fi / Fe 八种认知功能详解 + 四对姊妹功能 + 16 型功能栈与阴影功能总表
- **八维自测**：三档共用 1–5 计分——长版 96 题（原创 48 + Keys2Cognition 48，中英对照）、精简版 48 题（原创）、Caloz 原版 30 题；按功能栈 4/3/2/1 加权拟合 16 型，给出匹配指数
- **十六型测试**：简版 OEJTS 32 组双极题，或完整版 82 题（OEJTS 32 + IPIP-50 50 句）；随机题序、一题一屏、本机计分
- **扩展题库**：收录 9 套原站题面共 756 题，支持切换与搜索（其中 K2C、Caloz 接入计分，其余只读对照）
- **结果导出**：单文件 HTML 报告 + 1080×1350 PNG 分享卡片，全在浏览器本地生成
- **测试历史**：`localStorage` 保留最近 20 条快照，可单删 / 清空
- **双主题**：默认暗色「心灵星图」，可切亮色「晨光纸页」

## 技术形态

| 层 | 选型 |
|---|---|
| 站点生成 | Python 3 标准库，零第三方依赖，幂等重建 + 8 项自检 |
| 前端 | 原生 HTML / CSS / JS，多页静态生成，不用 SPA |
| 动效 | GSAP 3.13 + ScrollTrigger（本地 vendor，支持降级） |
| exe 外壳 | Go 1.22+、`jchv/go-webview2`，静态二进制，单实例锁 |
| 发布 | GitHub Actions 自动发 Pages；`MBTI-16.exe` 挂在 Releases |

字体、脚本、图形全部本地化，运行时外部请求为 0；`file://`、本地服务、exe 三种宿主行为一致。

## 说明

- 16 型正文与中文引言抽取自 16Personalities 公开页面，版权归 NERIS Analytics Limited，仅作个人非商业学习整理，不在 MIT 范围内
- 荣格八维文案、功能栈模型、48 题精简版与拟合公式为原创，随代码按 MIT 发布；自编题目未经独立信效度检验
- 第三方题本（OEJTS 为 CC BY-NC-SA 4.0，其余各套归原平台）版权不归本项目
- 测试结果仅供自我观察，不构成心理学评估或医学诊断