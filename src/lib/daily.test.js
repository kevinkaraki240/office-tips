import { describe, expect, it } from 'vitest'
import { tipOfTheDay } from './daily'

const tips = ['a', 'b', 'c']

describe('tipOfTheDay', () => {
  it('cùng một ngày thì luôn ra cùng một mẹo, bất kể giờ nào', () => {
    const sang = tipOfTheDay(tips, new Date(2026, 11, 1, 0, 5))
    const toi = tipOfTheDay(tips, new Date(2026, 11, 1, 23, 59))
    expect(sang).toBe(toi)
  })

  it('sang ngày hôm sau thì đổi mẹo', () => {
    const d1 = tipOfTheDay(tips, new Date(2026, 11, 1))
    const d2 = tipOfTheDay(tips, new Date(2026, 11, 2))
    expect(d1).not.toBe(d2)
  })

  it('luôn trả về một mẹo có trong danh sách', () => {
    for (let day = 1; day <= 60; day++) {
      expect(tips).toContain(tipOfTheDay(tips, new Date(2026, 0, day)))
    }
  })
})