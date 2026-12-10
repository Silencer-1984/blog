# 金融笔记

个人博客：金融学及相关领域的笔记与经验。基于 [AstroPaper](https://github.com/satnaing/astro-paper) 主题，部署在 GitHub Pages。

站点地址：https://silencer-1984.github.io/blog/

## 本地开发

需要 Node.js 22.23.4+ 与 pnpm。

```bash
pnpm install
pnpm dev
```

打开 http://localhost:4321/blog/ 。

## 写文章

在 `src/content/posts/` 下新建 `.md` 或 `.mdx` 文件：

```markdown
---
title: 文章标题
description: 一句话摘要
pubDate: 2026-12-10
tags: ["金融"]
---

正文……
```

## 发布

推送到 `main` 分支后，GitHub Actions 会自动构建并发布到 GitHub Pages。

站点信息、导航、功能开关在 `astro-paper.config.ts` 修改。站点部署在 `/blog` 子路径，`astro.config.ts` 中的 `base` 已设为 `/blog`。

依赖只保留构建站点所需的最小集合；ESLint、Prettier、Pagefind 搜索、动态 OG 图片生成均已关闭。
