// Đổi dấu phẩy phân cách đối số thành dấu chấm phẩy (kiểu Excel vùng châu Âu/Việt Nam).
// Dấu phẩy nằm trong chuỗi "..." được giữ nguyên.
export function toSemicolon(formula) {
  let inQuote = false
  let out = ''
  for (const ch of formula) {
    if (ch === '"') inQuote = !inQuote
    out += ch === ',' && !inQuote ? ';' : ch
  }
  return out
}