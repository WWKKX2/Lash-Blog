# Virshow Blog

个人博客源码仓库 —— 记录技术折腾、读书笔记和日常思考。

基于 [Firefly](https://github.com/CuteLeaf/Firefly) 主题二次定制，使用 Astro 构建的静态站点。

## 技术栈

| 分类 | 选型 |
| --- | --- |
| 框架 | [Astro](https://astro.build/) 7.x（静态输出） |
| UI | Svelte 5、Tailwind CSS 4 |
| 内容 | Markdown / MDX（`src/content/posts`） |
| 搜索 | [Pagefind](https://pagefind.app/) 本地全文索引 |
| 代码高亮 | Expressive Code |
| 格式化 / 静态检查 | Biome |
| 包管理 | pnpm（锁定版本见 `package.json`） |

## 环境要求

- Node.js **>= 22.23.0**（`scripts/check-node.mjs` 会校验）
- pnpm **11.22.0**（`packageManager` 字段已锁定）

## 本地开发

```bash
pnpm install
pnpm dev          # http://localhost:4321
```

Windows 用户也可以直接双击 `start.bat`，它封装了版本检查、依赖安装与 `dev` / `build` / `preview` 三种动作。

## 构建与预览

```bash
pnpm build        # 产物输出到 dist/
pnpm preview      # 本地预览构建结果
```

`pnpm build` 不是单纯的 `astro build`，而是一条流水线：

1. `generate-github-card-data` — 生成 GitHub 仓库卡片数据（带缓存）
2. `generate-lqips` — 生成 LQIP 图片占位
3. `generate-vndb-covers` — 生成 VNDB 封面（该页面关闭时跳过）
4. `astro build --force` — 主构建
5. `prune-pio-assets` — 裁剪未启用的看板娘素材
6. `subset-fonts` — 字体子集化
7. `minify-inline-scripts` — 压缩内联脚本
8. `run-pagefind` — 生成搜索索引

## 内容写作

```bash
pnpm new-post      # 新建文章到 src/content/posts
pnpm new-dynamic   # 新建动态
```

- 文章：`src/content/posts/`（`.md` / `.mdx`）
- 单页文案：`src/content/spec/`（关于、友链、留言板）
- 图片等静态资源：`public/assets/`，或放 `src/assets/` 交给构建器优化

## 站点配置

所有个性化配置集中在 `src/config/`：

| 文件 | 作用 |
| --- | --- |
| `siteConfig.ts` | 站点标题、副标题、`site_url`、描述、关键词、主题色、页面开关 |
| `profileConfig.ts` | 头像、昵称、签名、社交链接 |
| `navBarConfig.ts` / `sidebarConfig.ts` | 导航栏与侧边栏 |
| `backgroundWallpaper.ts` | 壁纸（`public/assets/images/wallpaper/` 下的 webp） |
| `commentConfig.ts` / `analyticsConfig.ts` | 评论与统计（默认关闭） |

> `site_url` 会影响 canonical、Open Graph、RSS 与 sitemap，是站点唯一的域名来源。换域名后务必同步修改并重新构建。

## 部署

产物是纯静态文件（`dist/`），可放任意静态托管。本仓库验证过的路径：

**EdgeOne Pages（直接上传）**

1. 控制台创建项目 → 选「直接上传」
2. 把 `dist/` 打成 zip（`index.html` 必须在压缩包根层，不能多套一层 `dist/`）
3. 上传后点「新建部署」覆盖

注意：加速区域含中国大陆时，分配的免费域名 `*.edgeone.cool` 只是**带签名的临时预览地址**（默认 3 小时有效），对外长期访问需绑定已备案的自定义域名。

**Cloudflare Pages**

```bash
npx wrangler pages deploy dist --project-name <项目名>
```

**GitHub Pages**

`.github/workflows/deploy.yml` 仅保留手动触发（Actions → Run workflow）。使用「项目站点」（`https://<用户名>.github.io/<仓库名>/`）前，需要把 `site_url` 改成该地址并在 `astro.config.mjs` 配置 `base`；使用「用户站点」则部署在根路径，无需 `base`。

## 目录结构

```
.
├── .github/workflows/     # CI：构建检查、Biome 检查、Pages 部署（手动）
├── docs/                  # 主题原始多语言说明文档
├── patches/               # 依赖补丁（pnpm patchedDependencies）
├── public/                # 原样拷贝的静态资源（壁纸、音乐、图片、字体）
├── scripts/               # 构建辅助脚本（卡片、图片、字体子集、搜索索引）
├── src/
│   ├── assets/            # 参与构建优化的图片
│   ├── components/        # 组件
│   ├── config/            # 站点配置（改这里）
│   ├── content/           # 文章与单页文案
│   ├── layouts/ styles/   # 布局与样式
│   └── utils/ types/      # 工具与类型定义
├── astro.config.mjs       # Astro 配置（集成、站点、base）
├── start.bat              # Windows 一键脚本
└── package.json
```

## 说明

- 仓库包含壁纸、音乐等素材，跟踪内容约 44 MB、552 个文件，克隆会比纯代码仓库慢。
- 构建产物 `dist/`、依赖 `node_modules/`、各类 zip 与日志均已忽略。
- 文章内容仅代表个人观点。

## 许可与致谢

本项目沿用 MIT License，见 [LICENSE](LICENSE)。

主题 [Firefly](https://github.com/CuteLeaf/Firefly) 由 [saicaca](https://github.com/saicaca) 与 [CuteLeaf](https://github.com/CuteLeaf) 开发，版权归原作者所有。主题的完整说明见 `docs/`。
