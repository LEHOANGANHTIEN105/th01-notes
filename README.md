# TH01 – Notes App

Ứng dụng ghi chú đa màn hình được xây dựng bằng React Native, Expo và JavaScript theo yêu cầu bài thực hành TH01.

## Chức năng

- [x] Màn hình danh sách ghi chú sử dụng `FlatList`.
- [x] Màn hình xem chi tiết một ghi chú.
- [x] Màn hình thêm và chỉnh sửa ghi chú.
- [x] Quản lý dữ liệu bằng `useState` tại `App.js`.
- [x] Component `NoteCard` tái sử dụng.
- [x] Tìm kiếm theo tiêu đề và nội dung.
- [x] Kiểm tra tiêu đề/nội dung rỗng hoặc chỉ có khoảng trắng.
- [x] Xóa ghi chú có hộp thoại xác nhận.
- [x] Trạng thái danh sách trống và không có kết quả.
- [x] Giới hạn độ dài đầu vào và hiển thị bộ đếm ký tự.

## Công nghệ

- React Native
- Expo
- JavaScript
- React Hooks: `useState`, `useMemo`
- Component: `View`, `Text`, `TextInput`, `Pressable`, `FlatList`, `ScrollView`, `Alert`

## Cấu trúc thư mục

```text
th01-notes/
├── App.js
├── index.js
├── app.json
├── package.json
├── README.md
└── src/
    ├── screens/
    │   ├── NotesListScreen.js
    │   ├── NoteDetailScreen.js
    │   └── NoteFormScreen.js
    └── components/
        └── NoteCard.js
```

## Yêu cầu môi trường

- Node.js phiên bản LTS.
- VS Code hoặc trình soạn thảo tương đương.
- Expo Go trên Android/iOS hoặc trình giả lập phù hợp.
- Git nếu muốn đẩy mã nguồn bằng dòng lệnh.

## Cách cài đặt và chạy

Mở Terminal tại thư mục `th01-notes`, sau đó chạy:

```bash
npm install
npx expo start
```

Quét QR bằng Expo Go hoặc nhấn phím phù hợp trong Terminal để mở trình giả lập. Nếu cần chạy trên trình duyệt:

```bash
npx expo start --web
```

## Kịch bản tự kiểm thử

Đánh dấu PASS chỉ sau khi đã thực sự chạy và quan sát kết quả trên thiết bị.

| STT | Thao tác | Kết quả mong đợi | Kết quả thực tế |
|---|---|---|---|
| 1 | Mở ứng dụng | Danh sách ghi chú mẫu hiển thị | CHƯA THỬ |
| 2 | Nhấn nút `+` | Mở màn hình thêm ghi chú | CHƯA THỬ |
| 3 | Lưu tiêu đề và nội dung hợp lệ | Ghi chú mới xuất hiện và mở chi tiết | CHƯA THỬ |
| 4 | Để trống tiêu đề rồi lưu | Hiện cảnh báo, không lưu | CHƯA THỬ |
| 5 | Nhập tiêu đề chỉ có dấu cách | Hiện cảnh báo, không lưu | CHƯA THỬ |
| 6 | Để trống nội dung rồi lưu | Hiện cảnh báo, không lưu | CHƯA THỬ |
| 7 | Mở hai ghi chú khác nhau | Mỗi màn hình chi tiết hiển thị đúng dữ liệu | CHƯA THỬ |
| 8 | Chỉnh sửa ghi chú | Nội dung mới được cập nhật | CHƯA THỬ |
| 9 | Xóa ghi chú và chọn Hủy | Ghi chú vẫn còn | CHƯA THỬ |
| 10 | Xóa ghi chú và xác nhận | Ghi chú biến mất khỏi danh sách | CHƯA THỬ |
| 11 | Tìm kiếm từ khóa có kết quả | Hiện đúng các ghi chú phù hợp | CHƯA THỬ |
| 12 | Tìm kiếm từ khóa không có kết quả | Hiện thông báo không tìm thấy | CHƯA THỬ |
| 13 | Xóa hết ghi chú | Hiện trạng thái danh sách trống | CHƯA THỬ |
| 14 | Thử trên màn hình điện thoại nhỏ | Nội dung có thể cuộn, thao tác được | CHƯA THỬ |

**Lưu ý về dữ liệu:** Bản TH01 này dùng `useState` để quản lý dữ liệu trong bộ nhớ theo yêu cầu cốt lõi của đề. Dữ liệu sẽ trở về dữ liệu mẫu khi ứng dụng khởi động lại. Lưu trữ bền vững là phần mở rộng, không phải tiêu chí bắt buộc trong rubric TH01 được cung cấp.

## Ghi chú quá trình học với PLAI

Hãy ghi lại câu hỏi thực tế đã gửi trên tài khoản PLAI và phần em đã tự chỉnh sửa sau khi nhận gợi ý. Không ghi rằng đã hỏi PLAI nếu chưa thực hiện.

## Trạng thái kiểm thử

Dự án được tạo và đóng gói để người học cài đặt, chạy thử. Các trường trong cột “Kết quả thực tế” hiện để `CHƯA THỬ`; cần cập nhật trung thực sau khi chạy trên Android/iOS hoặc trình giả lập.