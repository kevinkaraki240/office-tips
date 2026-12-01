// Chọn một mẹo cho mỗi ngày: cùng ngày thì cùng mẹo, sang ngày khác thì đổi.
export function tipOfTheDay(tips, date = new Date()) {
  const day = Math.floor(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000
  )
  return tips[day % tips.length]
}