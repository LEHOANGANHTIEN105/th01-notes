# TH01 – NOTES APP

Ứng dụng quản lý ghi chú được xây dựng bằng **React Native**, **Expo** và **JavaScript** trong khuôn khổ bài thực hành TH01.

## 1. Giới thiệu

TH01 – Notes App là ứng dụng cho phép người dùng tạo, xem, chỉnh sửa, tìm kiếm và xóa ghi chú thông qua giao diện đơn giản, dễ sử dụng.

Ứng dụng được xây dựng theo mô hình nhiều màn hình, sử dụng các component có thể tái sử dụng và quản lý trạng thái bằng React Hooks.

## 2. Chức năng chính

- Hiển thị danh sách ghi chú bằng `FlatList`.
- Xem nội dung chi tiết của từng ghi chú.
- Thêm ghi chú mới.
- Chỉnh sửa ghi chú đã có.
- Xóa ghi chú với bước xác nhận.
- Tìm kiếm ghi chú theo tiêu đề và nội dung.
- Kiểm tra dữ liệu nhập trước khi lưu.
- Hiển thị thông báo khi danh sách trống hoặc không tìm thấy kết quả.
- Giới hạn độ dài nội dung nhập.

## 3. Công nghệ sử dụng

| Công nghệ | Mục đích |
|---|---|
| React Native | Xây dựng giao diện ứng dụng |
| Expo | Phát triển và chạy ứng dụng |
| JavaScript | Ngôn ngữ lập trình |
| React Hooks | Quản lý trạng thái |
| FlatList | Hiển thị danh sách |
| TextInput | Nhập dữ liệu |

## 4. Cấu trúc dự án

```text
th01-notes/
│
├── App.js
├── index.js
├── app.json
├── package.json
├── package-lock.json
├── README.md
│
└── src/
    ├── components/
    │   └── NoteCard.js
    │
    └── screens/
        ├── NotesListScreen.js
        ├── NoteDetailScreen.js
        └── NoteFormScreen.js
```

## 5. Cài đặt và chạy ứng dụng

**Bước 1:** Cài đặt Node.js và mở thư mục dự án bằng VS Code.

**Bước 2:** Mở Terminal và cài đặt các thư viện:

```bash
npm install
```

**Bước 3:** Khởi chạy ứng dụng:

```bash
npx expo start
```

**Bước 4:** Quét mã QR bằng Expo Go để mở ứng dụng trên điện thoại.

Có thể chạy ứng dụng trên trình duyệt bằng lệnh:

```bash
npx expo start --web
```

## 6. Kiểm thử ứng dụng

Các chức năng cần kiểm tra:

| STT | Nội dung kiểm thử | Kết quả |
|---|---|---|
| 1 | Hiển thị danh sách ghi chú | Đã thử |
| 2 | Xem chi tiết ghi chú | Đã thử |
| 3 | Thêm ghi chú mới | Đã thử |
| 4 | Chỉnh sửa ghi chú | Đã thử |
| 5 | Xóa ghi chú | Đã thử |
| 6 | Tìm kiếm ghi chú | Đã thử |
| 7 | Kiểm tra dữ liệu nhập rỗng | Đã thử |
| 8 | Hiển thị danh sách trống | Đã thử |

### Hình ảnh minh chứng

**Màn hình danh sách ghi chú**

![Danh sách ghi chú](https://raw.githubusercontent.com/LEHOANGANHTIEN105/th01-notes/main/01-notes-list.jpg)

**Màn hình chi tiết ghi chú**

![Chi tiết ghi chú](screenshots/"C:\Users\laptop\OneDrive\Pictures\images\02-note-detail.jpg")

**Màn hình thêm ghi chú**

![Thêm ghi chú](screenshots/"C:\Users\laptop\OneDrive\Pictures\images\03-add-note.jpg")

**Màn hình chỉnh sửa ghi chú**

![Chỉnh sửa ghi chú](screenshots/"C:\Users\laptop\OneDrive\Pictures\images\04-edit-note.jpg")

## 7. Quản lý dữ liệu

Ứng dụng sử dụng `useState` để quản lý dữ liệu ghi chú trong bộ nhớ.

Dữ liệu hiện chưa được lưu trữ lâu dài nên sẽ trở về dữ liệu mẫu khi khởi động lại ứng dụng.
