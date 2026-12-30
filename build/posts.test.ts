import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, beforeEach, expect, it } from 'vitest'
import { readPosts } from './posts'

const now = Date.parse('2026-01-01T00:00:00Z')
let root: string

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), 'jazzen-posts-'))
})

afterEach(() => {
  rmSync(root, { recursive: true, force: true })
})

function writePost(slug: string, overrides: Record<string, unknown> = {}) {
  const data = {
    title: slug,
    description: '测试文章',
    date: '2026-01-01T08:00:00+08:00',
    kind: 'tech',
    draft: false,
    ...overrides,
  }
  writeFileSync(join(root, slug + '.md'), `---\n${JSON.stringify(data)}\n---\n正文`)
}

it('仅发布明确标记为非草稿的文章', () => {
  writePost('public')
  writePost('draft', { draft: true })
  writePost('missing', { draft: undefined })
  writePost('string', { draft: 'false' })
  expect(readPosts(root, now).map(post => post.path)).toEqual(['/posts/public'])
})

it('到达发布时间才收录文章，并按实际时间倒序排列', () => {
  writePost('earlier', { date: '2026-01-01T08:59:59+09:00', kind: 'life' })
  writePost('latest', { project: 'blog' })
  expect(readPosts(root, now - 1).map(post => post.path)).toEqual(['/posts/earlier'])
  const posts = readPosts(root, now)
  expect(posts.map(post => post.path)).toEqual(['/posts/latest', '/posts/earlier'])
  expect(posts[0].meta).toMatchObject({ date: '2026-01-01T00:00:00.000Z', project: 'blog' })
})

it.each([
  ['Invalid_Name', {}],
  ['no-title', { title: '' }],
  ['no-description', { description: '' }],
  ['invalid-date', { date: 'invalid' }],
  ['invalid-kind', { kind: 'other' }],
  ['unknown-project', { project: 'unknown' }],
] as const)('非法文章 %s 在报错中标明文件名', (slug, data) => {
  writePost(slug, data)
  expect(() => readPosts(root, now)).toThrow(slug + '.md')
})
