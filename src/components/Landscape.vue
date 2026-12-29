<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { drawLandscape } from './landscape'

const canvas = ref<HTMLCanvasElement>()
let dispose: (() => void) | undefined
onMounted(() => { dispose = drawLandscape(canvas.value!) })
onUnmounted(() => dispose?.())
</script>

<template>
  <canvas ref="canvas" class="landscape" aria-hidden="true" />
</template>

<style scoped>
.landscape {
  position: absolute;
  inset: auto 0 0;
  width: 100%;
  height: clamp(148px, min(24svh, 18vw), 360px);
  z-index: -1;
  pointer-events: none;
  color: var(--ink);
  background: var(--paper);
}
@media (max-width: 767px) {
  .landscape { height: clamp(102px, 15.5svh, 162px) }
}
</style>
