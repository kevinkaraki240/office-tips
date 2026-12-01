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