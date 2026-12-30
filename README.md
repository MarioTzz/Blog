# Jazzen

基于 Vue 3、TypeScript、Vite、UnoCSS 和 vite-ssg 的个人博客。Markdown 可以直接嵌入 Vue 组件。

## 本地开发

项目使用 pnpm 10.33.3，`pnpm-workspace.yaml` 将项目脚本的 Node.js 版本固定为 24.24.0。

```sh
pnpm install
pnpm dev
```

打开 [本地首页](http://127.0.0.1:3333/)。运行 `pnpm build` 做类型检查并生成静态文件到 `dist/`，用 `pnpm preview` 预览构建结果。

## 仓库检查

提交前运行 `pnpm check`，依次执行以下检查。任一步失败时，可单独运行对应命令排查。

| 命令 | 检查内容 |
| --- | --- |
| `pnpm format:check` | 用 Prettier 检查代码格式。运行 `pnpm format` 可自动整理，跳过 Markdown 和 pnpm 锁文件。 |
| `pnpm lint` | 用 ESLint 检查 JavaScript、TypeScript 和 Vue 组件。 |
| `pnpm test` | 用 Vitest 验证文章发布、元数据校验、排序和日期显示。 |
| `pnpm build` | 运行类型检查并构建静态站点。 |

推送到 `main` 或创建、更新 PR 时，[GitHub Actions](.github/workflows/check.yml) 会使用锁文件安装依赖并运行 `pnpm check`。部署仍由 Vercel 负责。

## 编辑内容

- [首页自述](content/home.md) 中的 `InlineLink` 会带上图标和链接。
- [站点和作品](content/site.ts) 管理署名、GitHub 账号及作品信息。
- 在 [content/posts/](content/posts/) 新建 Markdown 文件。文件名使用小写英文、数字及短横线，决定文章地址。可参考[签名示例](content/posts/svg-signature.md)。

文章头部示例

```yaml
---
title: 第一篇随笔
description: 记一件小事。
date: '2026-12-29T09:00:00+08:00'
kind: life
draft: true
---
```

`kind` 取 `tech` 或 `life`。可选的 `project` 填作品 ID，例如 `blog`。仅当 `draft: false` 且构建时已到发布日期，文章才会公开显示。定时文章到期后需要重新构建。
