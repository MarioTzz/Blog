import { defineConfig } from 'vite'
import Vue from '@vitejs/plugin-vue'
import VueRouter from 'vue-router/vite'
import UnoCSS from 'unocss/vite'
import Markdown from 'unplugin-vue-markdown/vite'
import shiki from '@shikijs/markdown-exit'
import type { ViteSSGOptions } from 'vite-ssg'
import { readPosts } from './build/posts.ts'

export default defineConfig(() => {
  const posts = readPosts()

  return {
    plugins: [
      VueRouter({
        routesFolder: 'pages',
        caseSensitive: true,
        dts: false,
        importMode: 'async',
        beforeWriteFiles(root) {
          // Only public metadata is shared. Each article remains a separate import.
          for (const post of posts) root.insertRoute(post.path, post.source).addToMeta({ article: post.meta })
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
        name: 'jazzen-posts',
        configureServer(server) {
          server.watcher.on('all', (event, file) => {
            if (['add', 'unlink', 'change'].includes(event) && file.includes('/content/posts/') && file.endsWith('.md'))
              void server.restart()
          })
        },
      },
    ],
    ssgOptions: {
      dirStyle: 'nested',
    } satisfies ViteSSGOptions,
  }
})
