<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { drawLandscape } from './landscape'

const canvas = ref<HTMLCanvasElement>()
let dispose: (() => void) | undefined
onMounted(() => {
  dispose = drawLandscape(canvas.value!)
})
onUnmounted(() => dispose?.())
</script>

<template>
  <canvas ref="canvas" class="landscape" aria-hidden="true" />
</template>

<style scoped>
/* Only the lower 67.5% of the 3:1 print contains ink. */
:global(#app:has(> .landscape)) {
  --print-width: max(100vw, min(184vw, 720px));
  --print-align: 0.22;
  padding-bottom: calc(var(--print-width) * 0.225 + 10px);
}
/* On short laptop screens the curl fits alongside the text column. */
@media (min-width: 75rem) and (max-height: 54rem) {
  :global(#app:has(> .landscape)) {
    --print-width: max(100vw, 75vw + 32rem);
    --print-align: 1;
    padding-bottom: calc(var(--print-width) * 0.1 + 12px);
  }
}
.landscape {
  position: absolute;
  inset: auto 0 0;
  width: 100%;
  height: calc(var(--print-width) / 3);
  z-index: -1;
  pointer-events: none;
}
.landscape:not([data-ready]) {
  background: url('../assets/kanagawa.webp') calc(var(--print-align) * 100%) bottom / var(--print-width) auto no-repeat;
}
</style>
