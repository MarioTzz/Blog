<script setup lang="ts">
import { projects, site } from '../content/site'
import { usePosts } from '../src/posts'

const posts = usePosts()
</script>

<template>
  <section class="listing flow-in">
    <h1>Projects</h1>
    <ul>
      <li v-for="(project, id) in projects" :key="id">
        <h2>
          <a :href="site.github + '/' + project.repo" target="_blank" rel="noopener">
            <i :class="project.icon" aria-hidden="true" />{{ project.name }}
            <i class="i-ri-arrow-right-up-line" aria-hidden="true" />
          </a>
        </h2>
        <p>{{ project.description }}</p>
        <RouterLink
          v-for="post in posts.filter(p => p.project === id)"
          :key="post.path"
          class="related"
          :to="post.path"
        >
          {{ post.title }}
        </RouterLink>
      </li>
    </ul>
    <RouterLink class="back" to="/">← {{ site.author }}</RouterLink>
  </section>
</template>
