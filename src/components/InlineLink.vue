<script setup lang="ts">
import { computed } from 'vue'
import { projects, site } from '../../content/site'

const links = {
  ...projects,
  Vue: { href: 'https://vuejs.org/', icon: 'i-logos-vue' },
  Vite: { href: 'https://vite.dev/', icon: 'i-logos-vite-icon' },
  UnoCSS: { href: 'https://unocss.dev/', icon: 'i-logos-unocss' },
  React: { href: 'https://react.dev/', icon: 'i-logos-react' },
}
const props = defineProps<{ name: keyof typeof links }>()
const link = computed(() => {
  const entry = links[props.name]
  return 'repo' in entry
    ? { ...entry, href: site.github + '/' + entry.repo }
    : { ...entry, name: props.name }
})
</script>

<template>
  <a :href="link.href" target="_blank" rel="noopener"><i :class="link.icon" aria-hidden="true" />{{ link.name }}</a>
</template>
