import { writeFileSync } from 'node:fs'
import { defineConfig, loadEnv } from 'vite'
import Vue from '@vitejs/plugin-vue'
import VueRouter from 'vue-router/vite'
import UnoCSS from 'unocss/vite'
import Markdown from 'unplugin-vue-markdown/vite'
import shiki from '@shikijs/markdown-exit'
import type { ViteSSGOptions } from 'vite-ssg'
import { readPosts, rss } from './build/posts.ts'

export default defineConfig(({ mode }) => {
  const posts = readPosts()
  const env = loadEnv(mode, process.cwd(), ['SITE_URL', 'VERCEL_PROJECT_PRODUCTION_URL'])
  const base = env.SITE_URL || (env.VERCEL_PROJECT_PRODUCTION_URL
    ? 'https://' + env.VERCEL_PROJECT_PRODUCTION_URL
    : 'http://127.0.0.1:3333')

  return {
    plugins: [
      VueRouter({
        routesFolder: 'pages', caseSensitive: true, dts: false, importMode: 'async',
        beforeWriteFiles(root) {
          // Only public metadata is shared. Each article remains a separate import.
          for (const post of posts)
            root.insertRoute(post.path, post.source).addToMeta({ article: post.meta })
        },
      }),
      UnoCSS(),
      Vue({ include: [/\.vue$/, /\.md$/] }),
      Markdown({
        headEnabled: false,
        markdownSetup(md) {
          md.use(shiki({ themes: { light: 'vitesse-light', dark: 'vitesse-dark' } }))
        },
      }),
      {
        name: 'jazzen-feed',
        configureServer(server) {
          server.middlewares.use('/feed.xml', (req, res) => {
            res.setHeader('Content-Type', 'application/rss+xml; charset=utf-8')
            res.end(rss(posts, 'http://' + req.headers.host))
          })
          server.watcher.on('all', (event, file) => {
            if (['add', 'unlink', 'change'].includes(event) && file.includes('/content/posts/') && file.endsWith('.md'))
              void server.restart()
          })
        },
      },
    ],
    ssgOptions: {
      dirStyle: 'nested',
      onFinished() {
        writeFileSync('dist/feed.xml', rss(posts, base))
      },
    } satisfies ViteSSGOptions,
  }
})
