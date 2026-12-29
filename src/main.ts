import '@fontsource-variable/inter'
import 'virtual:uno.css'
import './styles/main.css'
import { ViteSSG } from 'vite-ssg'
import { routes } from 'vue-router/auto-routes'
import App from './App.vue'

export const createApp = ViteSSG(App, {
  routes,
  scrollBehavior(to, _from, saved) {
    return saved ?? (to.hash ? { el: to.hash } : { top: 0 })
  },
})
