<script setup lang="ts">
import { site } from '../content/site'
import Intro from '../content/home.md'
import Plane from '../src/components/Plane.vue'
</script>

<template>
  <div class="home">
    <h1 class="flow-in flex items-center">{{ site.author }}<Plane /></h1>
    <Intro class="flow-in intro" />
    <section class="flow-in socials">
      <h2>Find me on</h2>
      <a :href="site.github" target="_blank" rel="noopener">
        <i class="i-ri-github-fill" aria-hidden="true" />GitHub
      </a>
    </section>
  </div>
</template>
