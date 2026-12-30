import { expect, it } from 'vitest'
import { formatDate } from './posts'

it('按上海时区显示跨年的文章日期', () => {
  expect(formatDate('2025-12-31T16:00:00Z')).toBe('2026年1月1日')
})
