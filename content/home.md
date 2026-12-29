<script setup lang="ts">
import { site } from './site'
import InlineLink from '../src/components/InlineLink.vue'
</script>

嗨，我是 {{ site.author }}，一名喜欢折腾的开发者。<br>
在这里写<RouterLink to="/posts">技术文章</RouterLink>，也记录生活里的小事。

最近在用 <InlineLink name="Vue" />、<InlineLink name="Vite" /> 和 <span class="phrase"><InlineLink name="UnoCSS" /> 搭建<RouterLink to="/projects">这个博客</RouterLink>。</span><br>
之前用 <InlineLink name="React" /> 做过 <span class="phrase"><InlineLink name="oasis" /> 和 <InlineLink name="travel" />。</span>
