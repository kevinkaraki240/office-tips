import { describe, expect, it } from 'vitest'
import { APPS } from './apps'
import { TIPS } from './tips'
import { FORMULAS, FORMULA_CATEGORIES } from './formulas'
import { SHORTCUT_GROUPS } from './shortcuts'
import { LEVELS } from '../lib/links'

const appIds = APPS.map((a) => a.id)

describe('dữ liệu mẹo', () => {
  it('mỗi id là duy nhất và đúng định dạng', () => {
    const ids = TIPS.map((t) => t.id)
    expect(new Set(ids).size).toBe(ids.length)
    ids.forEach((id) => expect(id).toMatch(/^[a-z0-9-]+$/))
  })

  it('mỗi mẹo có đủ trường bắt buộc và giá trị hợp lệ', () => {
    TIPS.forEach((t) => {
      expect(appIds, `${t.id}: app không hợp lệ`).toContain(t.app)
      expect(Object.keys(LEVELS), `${t.id}: level không hợp lệ`).toContain(t.level)
      expect(t.title.length, `${t.id}: thiếu title`).toBeGreaterThan(0)
      expect(t.summary.length, `${t.id}: thiếu summary`).toBeGreaterThan(0)
      expect(t.steps.length, `${t.id}: thiếu steps`).toBeGreaterThan(0)
      expect(t.tags.length, `${t.id}: thiếu tags`).toBeGreaterThan(0)
      expect(t.q.length, `${t.id}: thiếu q`).toBeGreaterThan(0)
    })
  })

  it('phím tắt (nếu có) có phần Windows', () => {
    TIPS.filter((t) => t.shortcut).forEach((t) => {
      expect(typeof t.shortcut.win, `${t.id}: thiếu shortcut.win`).toBe('string')
    })
  })

  it('mỗi ứng dụng có ít nhất một mẹo', () => {
    appIds.forEach((id) => {
      expect(TIPS.some((t) => t.app === id), `ứng dụng ${id} chưa có mẹo`).toBe(true)
    })
  })
})

describe('dữ liệu công thức', () => {
  it('id duy nhất, nhóm hợp lệ, công thức bắt đầu bằng dấu =', () => {
    const ids = FORMULAS.map((f) => f.id)
    expect(new Set(ids).size).toBe(ids.length)
    const catIds = FORMULA_CATEGORIES.map((c) => c.id)
    FORMULAS.forEach((f) => {
      expect(catIds, `${f.id}: nhóm không hợp lệ`).toContain(f.cat)
      expect(f.formula.startsWith('='), `${f.id}: công thức phải bắt đầu bằng =`).toBe(true)
    })
  })
})

describe('dữ liệu phím tắt', () => {
  it('mỗi dòng có mô tả và phím Windows; phím Mac là chuỗi hoặc null', () => {
    SHORTCUT_GROUPS.forEach((g) => {
      g.items.forEach((it) => {
        expect(it.desc.length, `${g.id}: thiếu desc`).toBeGreaterThan(0)
        expect(typeof it.win, `${g.id} / ${it.desc}: thiếu win`).toBe('string')
        expect(it.mac === null || typeof it.mac === 'string').toBe(true)
      })
    })
  })
})