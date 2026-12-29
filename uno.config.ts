import { defineConfig, presetIcons, presetWind3 } from 'unocss'
import { projects } from './content/site.ts'

export default defineConfig({
  presets: [presetWind3(), presetIcons()],
  safelist: Object.values(projects).map(project => project.icon),
})
