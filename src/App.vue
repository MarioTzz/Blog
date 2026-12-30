<script setup lang="ts">
import { computed } from 'vue'
import { useHead } from '@unhead/vue'
import { useRoute } from 'vue-router'
import { site } from '../content/site'
import { formatDate } from './posts'
import Signature from './components/Signature.vue'
import ThemeToggle from './components/ThemeToggle.vue'
import Landscape from './components/Landscape.vue'

const route = useRoute()
const article = computed(() => route.meta.article)
const home = computed(() => route.path === '/')
useHead(() => {
  const name = article.value?.title || (route.path.startsWith('/projects') ? 'Projects' : 'Blog')
  return {
    htmlAttrs: { lang: 'zh-CN' },
    title: home.value ? site.author : name + ' · ' + site.author,
    meta: [
      { name: 'author', content: site.author },
      { name: 'description', content: article.value?.description ?? site.description },
    ],
  }
})
</script>

<template>
  <a href="#main" class="skip">跳到正文</a>
  <header class="masthead flex items-center justify-between">
    <RouterLink to="/" class="brand" :aria-label="site.author + ' 首页'">
      <Signature />
    </RouterLink>
    <nav aria-label="主导航" class="navigation flex items-center">
      <RouterLink to="/posts" title="Blog" aria-label="Blog">
        <span>Blog</span><i class="i-ri-book-open-line" aria-hidden="true" />
      </RouterLink>
      <RouterLink to="/projects" title="Projects" aria-label="Projects">
        <span>Projects</span><i class="i-ri-lightbulb-line" aria-hidden="true" />
      </RouterLink>
      <a :href="site.github" aria-label="GitHub" title="GitHub" target="_blank" rel="noopener">
        <i class="i-ri-github-fill" aria-hidden="true" />
      </a>
      <ThemeToggle />
    </nav>
  </header>
  <main id="main" class="column" tabindex="-1">
    <article v-if="article" class="article flow-in" :key="route.path">
      <h1>{{ article.title }}</h1>
      <time :datetime="article.date">{{ formatDate(article.date) }}</time>
      <RouterView />
      <RouterLink to="/posts" class="back">← 返回文章列表</RouterLink>
    </article>
    <RouterView v-else />
  </main>
  <footer class="column">
    <small>© {{ site.year }} {{ site.author }}</small>
  </footer>
  <Landscape v-if="home" />
</template>
