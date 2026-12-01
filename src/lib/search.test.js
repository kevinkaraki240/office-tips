import { describe, expect, it } from 'vitest'
import { filterTips, normalize } from './search'
import { TIPS } from '../data/tips'

describe('normalize', () => {
  it('bỏ dấu tiếng Việt và đổi về chữ thường', () => {
    expect(normalize('Mục lục')).toBe('muc luc')
    expect(normalize('Đạt')).toBe('dat')
    expect(normalize('ĐÃ GIAO')).toBe('da giao')
  })

  it('không lỗi với giá trị rỗng', () => {
    expect(normalize(undefined)).toBe('')
    expect(normalize(null)).toBe('')
  })
})

describe('filterTips', () => {
  const ids = (list) => list.map((t) => t.id)

  it('không điều kiện thì trả về tất cả', () => {
    expect(filterTips(TIPS)).toHaveLength(TIPS.length)
  })

  it('tìm không dấu vẫn ra kết quả có dấu', () => {
    expect(ids(filterTips(TIPS, { query: 'muc luc' }))).toContain('word-muc-luc-tu-dong')
  })

  it('tìm theo tên hàm', () => {
    expect(ids(filterTips(TIPS, { query: 'xlookup' }))).toContain('excel-xlookup')
  })

  it('nhiều từ: mẹo phải chứa tất cả các từ', () => {
    expect(ids(filterTips(TIPS, { query: 'excel flash' }))).toEqual(['excel-flash-fill'])
  })

  it('lọc theo ứng dụng', () => {
    const list = filterTips(TIPS, { app: 'excel' })
    expect(list.length).toBeGreaterThan(0)
    expect(list.every((t) => t.app === 'excel')).toBe(true)
  })

  it('lọc theo mức độ', () => {
    const list = filterTips(TIPS, { level: 'basic' })
    expect(list.length).toBeGreaterThan(0)
    expect(list.every((t) => t.level === 'basic')).toBe(true)
  })

  it('lọc theo thẻ', () => {
    const list = filterTips(TIPS, { tag: 'phím tắt' })
    expect(list.length).toBeGreaterThan(0)
    expect(list.every((t) => t.tags.includes('phím tắt'))).toBe(true)
  })

  it('kết hợp nhiều bộ lọc', () => {
    const list = filterTips(TIPS, { app: 'excel', level: 'basic', query: 'ngay' })
    expect(ids(list)).toContain('excel-ngay-gio-hien-tai')
    expect(list.every((t) => t.app === 'excel' && t.level === 'basic')).toBe(true)
  })

  it('không khớp thì trả về mảng rỗng', () => {
    expect(filterTips(TIPS, { query: 'asdfghjkl' })).toEqual([])
  })
})