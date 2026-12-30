import { useRouter } from 'vue-router'

interface Article {
  title: string
  date: string
  description: string
  kind: 'tech' | 'life'
  project?: string
}

declare module 'vue-router' {
  interface RouteMeta {
    article?: Article
  }
}

export function usePosts() {
  return useRouter()
    .getRoutes()
    .flatMap(({ path, meta }) => (meta.article ? [{ ...meta.article, path }] : []))
    .sort((a, b) => b.date.localeCompare(a.date))
}

export function formatDate(iso: string) {
  return new Intl.DateTimeFormat('zh-CN', {
    timeZone: 'Asia/Shanghai',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(iso))
}
