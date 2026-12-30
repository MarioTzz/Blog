<script setup lang="ts">
function toggle(event: MouseEvent) {
  const root = document.documentElement
  const dark = getComputedStyle(root).colorScheme === 'dark'
  const theme = dark ? 'light' : 'dark'
  const apply = () => {
    root.dataset.theme = theme
    try {
      localStorage.setItem('jazzen:theme', theme)
    } catch {
      /* Storage may be unavailable in private browsing. */
    }
  }

  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    apply()
    return
  }
  const box = (event.currentTarget as HTMLElement).getBoundingClientRect()
  const x = event.detail ? event.clientX : box.x + box.width / 2
  const y = event.detail ? event.clientY : box.y + box.height / 2
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
  root.style.setProperty('--origin', x + 'px ' + y + 'px')
  root.style.setProperty('--radius', radius + 'px')
  document.startViewTransition(apply)
}
</script>

<template>
  <button class="theme-toggle" type="button" aria-label="切换明暗主题" title="切换明暗主题" @click="toggle">
    <i aria-hidden="true" class="i-ri-sun-line sun" />
    <i aria-hidden="true" class="i-ri-moon-line moon" />
  </button>
</template>

<style>
.theme-toggle .sun {
  display: var(--show-light);
}
.theme-toggle .moon {
  display: var(--show-dark);
}

::view-transition-old(root),
::view-transition-new(root) {
  mix-blend-mode: normal;
  animation: none;
}
::view-transition-new(root) {
  animation: reveal-theme 500ms cubic-bezier(0.25, 0.65, 0.3, 1);
}
@keyframes reveal-theme {
  from {
    clip-path: circle(0 at var(--origin));
  }
  to {
    clip-path: circle(var(--radius) at var(--origin));
  }
}
</style>
