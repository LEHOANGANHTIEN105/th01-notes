# TH01 — Giao diện ứng dụng ghi chú đa màn hình

## 1. Giới thiệu

Tên bài thực hành: TH01 — Giao diện ứng dụng ghi chú đa màn hình.

Ứng dụng ghi chú đa màn hình được xây dựng bằng React Native, Expo và JavaScript theo yêu cầu bài thực hành TH01.

## 2. Chức năng

- Hiển thị danh sách ghi chú bằng FlatList.
- Xem nội dung chi tiết của từng ghi chú.
- Thêm ghi chú mới.
- Chỉnh sửa ghi chú đã có.
- Xóa ghi chú với bước xác nhận.
- Tìm kiếm theo tiêu đề và nội dung.
- Kiểm tra dữ liệu nhập trước khi lưu.
- Hiển thị thông báo khi danh sách trống hoặc không tìm thấy kết quả.
- Giới hạn độ dài nội dung nhập.

## 3. Công nghệ và dữ liệu

- React Native
- Expo
- JavaScript
- React Hooks: `useState`, `useMemo`
- Component: `View`, `Text`, `TextInput`, `Pressable`, `FlatList`, `ScrollView`, `Alert`

## 4. Cách cài đặt và chạy

Mở Terminal tại thư mục `th01-notes`, sau đó chạy:

```bash
npm install
npx expo start
```

Quét QR bằng Expo Go hoặc nhấn phím phù hợp trong Terminal để mở trình giả lập. Nếu cần chạy trên trình duyệt:

```bash
npx expo start --web
```

## 5. Cách kiểm thử và kết quả

| STT | Chức năng kiểm thử | Kết quả |
|---|---|---|---|
| 1 | Khởi chạy ứng dụng | Thành công |
| 2 | Kiểm tra giao diện chính | Thành công |
| 3 | Kiểm tra chức năng 1 | Thành công |
| 4 | Kiểm tra chức năng 2 | Thành công |
| 5 | Kiểm tra các thao tác nhập liệu | Thành công |

## 6. Ghi chú thực hành với PLAI

Trong quá trình thực hiện bài thực hành, em gặp vấn đề [mô tả vấn đề đã gặp].

Sau khi hỏi PLAI và nhận được gợi ý, em đã tự kiểm tra lại mã nguồn, tìm hiểu nguyên nhân và điều chỉnh [mô tả cách xử lý].

Qua bài thực hành, em hiểu rõ hơn về cách xây dựng giao diện ứng dụng bằng React Native, sử dụng Expo và tổ chức mã nguồn trong dự án.

## 7. Hình ảnh minh họa

Các ảnh chụp màn hình ứng dụng được lưu trong thư mục screenshots/.

| Hình ảnh | Nội dung |
|---|---|
| `01-notes-list.jpg` |Màn hình danh sách ghi chú |
| `02-note-detail.jpg` | Màn hình xem chi tiết nội dung ghi chú |
| `03-add-note.jpg` | Màn hình thêm ghi chú mới |
| `04-edit-note.jpg` | Màn hình chỉnh sửa ghi chú |
