// Bỏ dấu tiếng Việt và đưa về chữ thường: "Mục lục" -> "muc luc"
export function normalize(text) {
  return String(text ?? '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
}

// Gộp mọi chữ trong một mẹo thành một chuỗi để tìm
function haystack(tip) {
  return normalize(
    [
      tip.title,
      tip.summary,
      tip.tags.join(' '),
      tip.steps.join(' '),
      tip.formula ?? '',
      tip.shortcut?.win ?? '',
      tip.shortcut?.mac ?? '',
    ].join(' ')
  )
}

// Lọc danh sách mẹo. Chuỗi tìm kiếm gồm nhiều từ: mẹo phải chứa TẤT CẢ các từ.
// app / level / tag rỗng ('') nghĩa là không lọc theo mục đó.
export function filterTips(tips, { query = '', app = '', level = '', tag = '' } = {}) {
  const words = normalize(query).split(/\s+/).filter(Boolean)

  return tips.filter((tip) => {
    if (app && tip.app !== app) return false
    if (level && tip.level !== level) return false
    if (tag && !tip.tags.includes(tag)) return false
    if (words.length === 0) return true
    const text = haystack(tip)
    return words.every((w) => text.includes(w))
  })
}