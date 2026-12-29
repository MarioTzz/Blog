# Jazzen 个人博客技术调研

2026-12-29 · 选型与可行性验证

**结论**　采用两站共用的 Vue 3、TypeScript、Vite、vite-ssg、Vue Router 和 UnoCSS。首页以 **Jazzen** 的个人自述为主，配手写签名、行内作品链接和低对比度背景。技术文章与生活随笔共用一套写作流程，在归档里平级展示。首版可以全部静态发布。

这份调研记录了建站前的方案和隔离构建实验。首版首页已实现，当前的启动方式与内容目录见 [README](../README.md)。

## 一、两份参考实现如何取舍

核对快照为 [antfu/antfu.me · 7f6a148](https://github.com/antfu/antfu.me/tree/7f6a148e1be478241fc39bb1b99e1e8d37d3a081) 和 [seaeam/me · 1d9dae8](https://github.com/seaeam/me/tree/1d9dae86feb8c7e35cac720991320e9fe3dc4b60)。

| 环节 | antfu.me | seam | Jazzen 的选择 |
| --- | --- | --- | --- |
| 应用 | [Vue 3、Vite 8、Router 5、vite-ssg 29](https://github.com/antfu/antfu.me/blob/7f6a148e1be478241fc39bb1b99e1e8d37d3a081/pnpm-workspace.yaml) | [Vue 3、Vite 7、Router 4、vite-ssg 28](https://github.com/seaeam/me/blob/1d9dae86feb8c7e35cac720991320e9fe3dc4b60/package.json) | 用已验证的 Vite 8 与 Router 5 组合，直接用 Router 内置文件路由。 |
| 首页 | [Markdown 自述](https://github.com/antfu/antfu.me/blob/main/pages/index.md)，将项目和兴趣链接穿插在段落中 | [首页组件](https://github.com/seaeam/me/blob/main/src/pages/home/index.vue)把可编辑自述、产品键盘和计时器分开 | 用 Vue 组织布局，Markdown 写自述。签名与项目链接独立成组件。 |
| 正文 | [插件将 Markdown 编译为 Vue](https://github.com/antfu/antfu.me/blob/main/vite.config.ts#L55-L142)，统一布局与高亮 | [自定义插件](https://github.com/seaeam/me/blob/main/build/render-markdown.ts)识别图表和 GitHub 项目标记，再用 Vue 渲染 | 使用现成 Markdown 插件。普通文章直接写，交互文章显式导入 Vue 示例。 |
| 路由与归档 | [文章列表](https://github.com/antfu/antfu.me/blob/main/src/components/ListPosts.vue#L12-L49)从路由元数据生成 | [按语言和文章标识生成路由](https://github.com/seaeam/me/blob/main/src/router/routes.ts)，内容独立存放 | 保留独立内容目录，构建时注册文章路由，正文分篇加载。 |
| 发布 | [Netlify 发布 dist](https://github.com/antfu/antfu.me/blob/main/netlify.toml) | [Vercel 发布 dist](https://github.com/seaeam/me/blob/main/vercel.json)，另有 GitHub Issues 接口 | 两者都可承载静态站。首版建议 Vercel 静态托管，项目直接链向 GitHub。 |

两项差异直接影响长期维护。

- **正文体积。** seam 的[内容入口](https://github.com/seaeam/me/blob/main/src/features/posts/index.ts)一次导入全部中英文文章。调研时，线上首页主脚本包含多篇正文，gzip 传输约 290 KiB。Jazzen 只把公开文章的索引字段交给归档，正文交给各自的异步模块。
- **发布范围。** Antfu 的[归档](https://github.com/antfu/antfu.me/blob/main/src/components/ListPosts.vue#L12-L17)会跳过草稿，[订阅脚本](https://github.com/antfu/antfu.me/blob/main/scripts/rss.ts#L26-L61)单独扫描且只收英文。Jazzen 在打包前生成一份公开清单，详情页、归档、首页引用、项目复盘与订阅都从这里取数。

## 二、Jazzen 首页规范

参照 [Antfu 首页](https://antfu.me/) 和 [seam 首页](https://me.506resume.cc/)，中央是左对齐的窄栏自述。姓名、在做的事、代表作品和联系入口按阅读顺序出现。以下仅为结构示意，文案不代表作者的真实履历。

```text
Jazzen 手写签名                                  Blog   Projects   GitHub   主题

                    Jazzen

                    你好，我是 Jazzen。
                    我在这里写技术文章，也记录生活。

                    最近在做    [作品名] · [开发复盘]
                    最近写了    [一篇技术文章] 和 [一篇生活随笔]

                    ──────────────────────────
                    GitHub     RSS
```

- **署名。** `site.author` 只设置一次，值为 `Jazzen`。首页 H1、标题后缀、作者元信息、订阅、分享卡片和页脚读取同一值。GitHub 链接沿用现有账号 [MarioTzz](https://github.com/MarioTzz)，署名与账号分开管理。
- **导航。** 左上用原创 Jazzen 手写 SVG 作为首页入口，右上放 Blog、Projects、GitHub 和明暗切换。桌面外边距 32px。小于 768px 时改为有无障碍名称的图标，点击区 44×44px。参考 [seam 导航](https://github.com/seaeam/me/blob/main/src/components/site-header/index.vue#L66-L126)和[签名](https://github.com/seaeam/me/blob/main/src/components/site-header/signature.vue)。
- **排版。** 首页阅读栏最大宽度 65ch，姓名 36px、字重 800。正文 16px，首页行高 1.9，文章 1.75 起步。英文 Inter，中文系统字体。手机两侧留 20px，行内链接自然换行，长代码块单独滚动。参考 [Antfu 正文](https://github.com/antfu/antfu.me/blob/main/src/styles/prose.css#L1-L12)、[seam 全局样式](https://github.com/seaeam/me/blob/main/src/styles/base.css)及[首页行高](https://github.com/seaeam/me/blob/main/src/pages/home/index.vue#L54-L75)。
- **个人识别。** 黑白灰为主。首访时签名从 J 起笔，连续两个 z 作为视觉特征。首页边缘可有淡淡的 Canvas 线条，正文区域保持干净。作品与文章用短链接嵌进段落，各取一条技术与生活内容，空项隐藏。
- **动效边界。** 签名默认完整可见，动画只播一次。背景在浏览器挂载后再加载，绘完停止，路由离开时释放资源。系统开启减少动态效果时使用静止版本。主题默认跟随系统，手动选择在首屏绘制前恢复。参考 [Antfu 客户端背景](https://github.com/antfu/antfu.me/blob/main/src/components/WrapperPost.vue#L78-L98)、[seam 背景生命周期](https://github.com/seaeam/me/blob/main/src/components/background/plum-branches.vue)和[主题切换](https://github.com/seaeam/me/blob/main/src/components/site-header/theme-toggle.vue)。

## 三、内容与构建架构

```text
content/posts/*.md  →  校验元数据、按发布时间过滤  →  公开文章清单
                                                      ├─ 首页与归档
                                                      ├─ 作品关联与 RSS
                                                      └─ 每篇一个异步路由
                                                            ↓
                                              Markdown 编译为 Vue + Shiki
                                                            ↓
                                         vite-ssg 预渲染 → dist/ → 静态托管
```

**页面路由**　`/` 为个人主页，`/posts` 按年份倒序归档，提供「全部 / 技术 / 生活」三个视图。`/projects` 展示作品、源码和相关复盘。`/posts/<slug>` 是稳定的文章链接，调整栏目或标题不改变地址。`/feed.xml` 同时收录中文技术文与随笔。将来实际有译文时再扩展 `/en/posts/<slug>`。

**建议的文件分工**

```text
content/
  site.ts                    Jazzen、站点地址、社交账号
  home.md                    个人自述
  projects.ts                项目 ID、简介、源码、演示地址
  posts/                     每篇一个 Markdown 文件
pages/
  index.vue                  个人主页
  posts.vue                  文章归档
  projects.vue               作品及复盘
build/
  posts.ts                   读取、校验、过滤、排序
  feed.ts                    从公开文章生成订阅
src/
  main.ts                    ViteSSG 入口
  App.vue                    导航、路由出口、页脚
  components/                签名、背景、主题、文章布局、交互示例
  styles/                    主题变量和正文排版
vite.config.ts               文件路由、Markdown、高亮与静态生成
uno.config.ts                样式预设与图标
```

**文章示例**　`content/posts/why-static.md` 对应 `/posts/why-static`。技术文章可用 `project` 引用作品 ID，作品页据此反查文章。随笔将 `kind` 改为 `life`，可省略 `project`。

```yaml
---
title: 静态博客里的按钮为什么能动
description: 从构建出的 HTML 追到 Vue 接管页面的过程。
date: '2026-12-29T10:00:00+08:00'
kind: tech
project: blog
draft: false
---
```

**实现关键点**

1. 构建时用 gray-matter 读文件头。先校验标题、日期、栏目与关联作品，再筛选显式 `draft: false` 且到期的文章。未填写发布状态时保持草稿。私密原稿仍应留在公开 Git 仓库之外。定时发布需要到期后再构建一次。
2. [Vue Router 文件路由](https://router.vuejs.org/file-based-routing/)负责 `pages/`。在 [beforeWriteFiles](https://router.vuejs.org/file-based-routing/extending-routes) 中，对公开文章执行 `root.insertRoute(path, absoluteFile).addToMeta(meta)`，保持 `importMode: 'async'`。只放标题、日期、摘要、栏目、关联 ID 等字段。新增或删除文章时需刷新路由清单，开发期先重启 Vite，后续可加文件监听。
3. `VueRouter()` 放在 `Vue()` 前。Vue 插件同时处理 `.vue` 和 `.md`，[unplugin-vue-markdown](https://github.com/unplugin/unplugin-vue-markdown) 使用 `markdownSetup` 接入 [Shiki](https://shiki.style/packages/markdown-exit)。技术文可以直接导入 Vue 组件，普通随笔只写 Markdown。先有真实示例需求，再引入重型图形库。
4. [vite-ssg](https://github.com/antfu-collective/vite-ssg) 使用 `dirStyle: 'nested'` 生成目录式 HTML。静态 HTML 已包含正文，浏览器加载 Vue 后接管交互。在 `onFinished` 中用 [feed](https://github.com/jpmonette/feed) 输出订阅。上线前统一正式域名和尾斜杠规则，补齐站点地图、分享图与真实 404。
5. `includedRoutes` 适合控制要预渲染的 URL，但[它执行时客户端构建已完成](https://github.com/antfu-collective/vite-ssg/blob/main/src/node/build.ts)。排除草稿要在路由生成时完成，同时检查输出的 HTML、JS 和 RSS。

## 四、隔离实验结果

**环境约束**　当前默认 Node 为 22.17.1。[vite-ssg 29.1.0 的 engines](https://github.com/antfu-collective/vite-ssg/blob/v29.1.0/package.json#L48-L50) 要求 `^22.22.2 || ^24.15.0 || >=26.0.0`。实验在临时目录使用 [Node 24.24.0](https://nodejs.org/dist/v24.24.0/) 和 pnpm 10.33.3，未修改全局 Node。正式项目建议固定同一 Node 24 版本并提交锁文件。

| 验证层 | 实际使用版本 |
| --- | --- |
| Vue 与构建 | Vue 3.5.48、Vue Router 5.7.7、Vite 8.4.6、@vitejs/plugin-vue 6.1.2、vite-ssg 29.1.0 |
| 类型与元信息 | TypeScript 6.0.3、vue-tsc 3.4.5、@unhead/vue 3.5.5 |
| 文章与高亮 | unplugin-vue-markdown 32.1.1、gray-matter 4.0.3、markdown-exit 1.3.0、Shiki 与 @shikijs/markdown-exit 4.8.2 |
| 样式与订阅 | UnoCSS 66.15.0、@iconify-json/ri 1.2.10、feed 6.0.0 |

样例包含技术、生活、草稿、未来日期四份 Markdown。执行 `vue-tsc --noEmit`、`vite-ssg build`，检查输出文件，再用本地静态服务器验证交互。

| 检查项 | 结果 |
| --- | --- |
| 类型检查与构建 | 通过。生成首页、归档、作品页及两篇已发布文章，共 5 个静态页面。 |
| 中文与署名 | 首轮仅在 HTML 模板设置语言，产物仍出现 `lang="en"`。通过 `useHead` 显式设定 `htmlAttrs.lang` 后，5 个页面均为 `zh-CN`，作者均为 Jazzen。 |
| 按篇加载 | 两篇正文各自仅出现在对应 HTML 和对应路由 JS 中。首页未预加载这两个模块。 |
| 草稿与未来文章 | 在 15 个构建产物中查找两份未公开文章的测试标题、正文标识与路径，均未命中。 |
| 交互与代码高亮 | 构建出的技术文已有按钮和 Shiki 双主题代码。经首页跳转进入文章、直接刷新文章后，按钮均可从 0 点到 1。 |
| 合并订阅 | 解析 RSS XML，确认只含两篇已公开中文文章，按日期倒序排列。 |

实验验证了核心技术组合。以上测试基于隔离样例，正式站的页面数量随已发布的文章变化。
