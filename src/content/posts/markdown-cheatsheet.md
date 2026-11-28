---
title: 写作速查：这个站支持哪些排版
published: 2026-11-15
description: 常用 Markdown 写法的速查表，写新文章时直接抄改。
tags: [Markdown, 备忘]
category: 备忘录
---

写文章时不用记全部语法，把这篇留着当模板抄就行。

## 标题与强调

一级到三级标题用 `#` `##` `###`。粗体 `**这样**`，斜体 `*这样*`，行内代码 `` `这样` ``。

## 列表

无序列表：

- 第一项
- 第二项
  - 缩进一层

有序列表：

1. 先做这个
2. 再做那个

## 引用与提示块

> 普通引用：一段想强调的话。

## 表格

| 项目 | 用途 | 状态 |
|---|---|---|
| Astro | 静态站点框架 | 已用 |
| Firefly | 博客主题模板 | 已用 |
| 域名 | 对外访问 | 待定 |

## 代码块

```ts
// 带语言标记会有高亮
const posts = await getCollection("posts");
posts.sort((a, b) => b.data.published.valueOf() - a.data.published.valueOf());
```

## 数学公式

行内公式 $E = mc^2$，独占一行：

$$
\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$

## 链接与图片

普通链接：[Astro 文档](https://docs.astro.build)。

图片放进 `src/content/posts/images/` 后按相对路径引用：

```md
![说明文字](./images/example.webp)
```

## 写新文章的最小模板

```md
---
title: 文章标题
published: 2026-11-15
description: 一句话摘要，会出现在列表和分享卡片里
tags: [标签一, 标签二]
category: 分类名
---

正文从这里开始。
```

frontmatter 里还有 `pinned`（置顶）、`draft`（草稿）、`series` 与 `seriesOrder`（系列文章）等可选字段，需要时再加。
