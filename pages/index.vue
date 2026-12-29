<script setup lang="ts">
import { site } from '../content/site'
import Intro from '../content/home.md'
import Plane from '../src/components/Plane.vue'
import { usePosts } from '../src/posts'

const posts = usePosts()
const recent = [posts.find(p => p.kind === 'tech'), posts.find(p => p.kind === 'life')].filter(p => p != null)
</script>

<template>
  <div class="home">
    <h1 class="flow-in flex items-center">{{ site.author }}<Plane /></h1>
    <Intro class="flow-in intro" />
    <p v-if="recent.length" class="flow-in latest">
      最近写了
      <template v-for="(post, i) in recent" :key="post.path">
        <span v-if="i">和</span>
        <RouterLink :to="post.path">{{ post.title }}<i class="i-ri-arrow-right-up-line" aria-hidden="true" /></RouterLink>
      </template>
    </p>
    <section class="flow-in socials">
      <h2>Find me on</h2>
      <div class="flex items-center gap-7">
        <a :href="site.github" target="_blank" rel="noopener">
          <i class="i-ri-github-fill" aria-hidden="true" />GitHub
        </a>
        <a href="/feed.xml" target="_blank" rel="noopener">
          <i class="i-ri-rss-fill" aria-hidden="true" />RSS
        </a>
      </div>
    </section>
  </div>
</template>
