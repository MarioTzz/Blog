import { defineConfig } from 'vitest/config'

// Keep unit tests independent of the site's Vite plugins and real Markdown posts.
export default defineConfig({
  test: { environment: 'node' },
})
