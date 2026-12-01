import { describe, expect, it } from 'vitest'
import { toSemicolon } from './formula'

describe('toSemicolon', () => {
  it('đổi dấu phẩy phân cách thành chấm phẩy', () => {
    expect(toSemicolon('=SUM(A1,B1)')).toBe('=SUM(A1;B1)')
  })

  it('giữ nguyên dấu phẩy nằm trong chuỗi ""', () => {
    expect(toSemicolon('=TEXTJOIN(", ",TRUE,A2:A6)')).toBe('=TEXTJOIN(", ";TRUE;A2:A6)')
  })

  it('công thức không có dấu phẩy thì không đổi', () => {
    expect(toSemicolon('=TODAY()')).toBe('=TODAY()')
  })

  it('xử lý nhiều đối số và chuỗi chữ', () => {
    expect(toSemicolon('=IF(B2>=5,"Đạt","Chưa đạt")')).toBe('=IF(B2>=5;"Đạt";"Chưa đạt")')
  })
})