---
title: 用 SVG 写一个会动的签名
description: 让线条沿着笔顺出现，再把两段笔画衔接起来。
date: '2026-12-29T09:00:00+08:00'
draft: false
kind: tech
project: blog
---

<script setup>
import { ref } from 'vue'
import Signature from '../../src/components/Signature.vue'
const replay = ref(0)
</script>

首页左上角的签名分两笔写完。先写一个带长弧线的 J，再接上连在一起的 azzen。点击下面的签名，可以再看一遍落笔的过程。

<button type="button" class="replay" @click="replay++" aria-label="重播签名动画">
  <Signature :key="replay" />
  <span><i class="i-ri-restart-line" aria-hidden="true"></i>重播</span>
</button>

## 把路径当成一条虚线

每笔都是一条 SVG 路径。给路径加上 `pathLength="1"`，就可以用 0 到 1 表示从起笔到收笔的进度，不用先测量每条曲线的长度。

```css
@media (prefers-reduced-motion: no-preference) {
  .stroke {
    stroke-dasharray: 1 1.1;
    animation: write 800ms ease-out both;
  }

  @keyframes write {
    from { stroke-dashoffset: 1.05; }
    to   { stroke-dashoffset: 0; }
  }
}
```

实线部分恰好覆盖整条路径，空隙略长一点。动画开始时，整条路径落在空隙里。偏移量逐渐归零，实线沿着路径向前移动，看起来就像笔尖走过纸面。

## 让两笔接上

第一笔用 800 毫秒，第二笔在第 760 毫秒开始。两笔重叠的 40 毫秒，让 J 的收尾和 a 的起笔衔接得更自然。最后再淡入几段细小的笔锋，补足下笔时的粗细变化。

签名默认完整显示。只有系统允许动画时，才应用上面的书写效果。这样，即使读者开启了减少动态效果，也能看到完整的署名。
