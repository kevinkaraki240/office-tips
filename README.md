# Mẹo Office

Website tra cứu mẹo, phím tắt và công thức cho Word, Excel, PowerPoint, Outlook, Teams và OneNote, viết bằng tiếng Việt cho dân văn phòng.

**Demo:** (thêm link Vercel sau khi deploy)

> Dự án cá nhân để học tập. Không liên kết với Microsoft. Nội dung do tác giả tự viết và có liên kết tới tài liệu chính thức; không sao chép bài của Microsoft.

## Tính năng

- 24 mẹo, mỗi mẹo có trang riêng (`/meo/:id`), các bước thực hiện, phím tắt Windows/Mac, công thức có nút sao chép.
- Tìm kiếm tức thì, **tìm không dấu** ("muc luc" ra "mục lục"); lọc theo ứng dụng, mức độ, thẻ. Bộ lọc nằm trên địa chỉ web nên nút Quay lại giữ nguyên kết quả.
- Bảng phím tắt chuyển Windows/Mac, tự đoán theo hệ điều hành, có chế độ in.
- 19 công thức Excel hay dùng, chuyển dấu phân cách `,` / `;` để dán đúng vào Excel theo cài đặt vùng.
- Lưu mẹo yêu thích, đánh dấu "đã biết", thanh tiến độ, "Mẹo hôm nay"; dữ liệu lưu trong trình duyệt, có sao lưu/khôi phục bằng file JSON.
- Giao diện sáng/tối, dùng tốt trên điện thoại.

## Công nghệ

React 19 · Vite · React Router · Tailwind CSS v4 · Vitest · triển khai trên Vercel. Không có backend: dữ liệu là file JS tĩnh, trạng thái người dùng lưu bằng `localStorage`.

## Chạy trên máy

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # chạy test
npm run build    # build bản production
```

## Cấu trúc

```
src/
  data/        mẹo, phím tắt, công thức, danh sách ứng dụng
  lib/         tìm kiếm không dấu, đổi dấu công thức, mẹo hôm nay, link nguồn
  hooks/       useTipState: trạng thái đã lưu/đã biết (useSyncExternalStore)
  components/  giao diện dùng chung
  pages/       trang chủ, trang mẹo, phím tắt, công thức
```

## Thêm một mẹo mới

Thêm một object vào mảng `TIPS` trong `src/data/tips.js` (xem các mẹo có sẵn để biết các trường). Chạy `npm test`: bài kiểm tra dữ liệu sẽ báo nếu thiếu trường hoặc sai tên ứng dụng.

## Về nội dung

Phím tắt và thao tác có thể khác nhau tùy phiên bản Office và hệ điều hành. Mỗi mẹo có nút dẫn tới tìm kiếm chính thức của Microsoft Support để đối chiếu.