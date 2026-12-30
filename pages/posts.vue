<script setup lang="ts">
import { site } from '../content/site'
import { formatDate, usePosts } from '../src/posts'

const posts = usePosts()
</script>

<template>
  <section class="listing flow-in">
    <h1>Blog</h1>
    <ul>
      <li v-for="post in posts" :key="post.path">
        <h2>
          <RouterLink :to="post.path">{{ post.title }}</RouterLink>
        </h2>
        <p>{{ post.description }}</p>
        <time :datetime="post.date">{{ formatDate(post.date) }} · {{ post.kind === 'tech' ? '技术' : '生活' }}</time>
      </li>
    </ul>
    <RouterLink class="back" to="/">← {{ site.author }}</RouterLink>
  </section>
</template>
