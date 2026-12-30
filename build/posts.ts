import { readFileSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'
import matter from 'gray-matter'
import { projects } from '../content/site.ts'

export function readPosts(root = resolve('content/posts'), now = Date.now()) {
  const posts = []
  for (const file of readdirSync(root)) {
    if (!file.endsWith('.md')) continue
    const source = resolve(root, file)
    const { data } = matter(readFileSync(source, 'utf8'))
    if (data.draft !== false) continue
    const { title, description, kind, project } = data
    const slug = file.slice(0, -3)
    const date = new Date(data.date)
    if (
      !/^[a-z0-9-]+$/.test(slug) ||
      !title ||
      !description ||
      !Number.isFinite(+date) ||
      !['tech', 'life'].includes(kind) ||
      (project && !Object.hasOwn(projects, project))
    )
      throw new Error('请检查文章文件名与头部信息 ' + file)
    if (+date > now) continue
    posts.push({
      source,
      path: '/posts/' + slug,
      meta: { title, description, kind, project, date: date.toISOString() },
    })
  }
  return posts.sort((a, b) => b.meta.date.localeCompare(a.meta.date))
}
