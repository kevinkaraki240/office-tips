import { APPS } from '../data/apps'

// Tạo link tới trang tìm kiếm chính thức của Microsoft Support
export function sourceUrl(query) {
  return `https://support.microsoft.com/vi-vn/search?query=${encodeURIComponent(query)}`
}

// Các mức độ: dùng chung cho dữ liệu, bộ lọc và nhãn hiển thị
export const LEVELS = {
  basic: 'Cơ bản',
  intermediate: 'Trung bình',
  advanced: 'Nâng cao',
}

// Viết đủ chuỗi class để Tailwind nhận diện (không ghép chuỗi động)
export const LEVEL_STYLE = {
  basic: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300',
  intermediate: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300',
  advanced: 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300',
}

// Tra ứng dụng theo id: APP_BY_ID.excel -> { name: 'Excel', ... }
export const APP_BY_ID = Object.fromEntries(APPS.map((a) => [a.id, a]))