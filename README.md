# Flashcard Trung – Anh chuyên ngành

Ứng dụng web học từ vựng tiếng Trung và tiếng Anh theo thẻ, có pinyin, phiên âm, nghĩa tiếng Việt và câu ví dụ. Chạy ngay trên trình duyệt, cài được lên màn hình chính điện thoại. Tiến độ học lưu trên máy của từng người.

## Ôn tập (thư mục `on-tap/`)

App đi kèm để ôn lại các từ đã học bằng bài tập: trắc nghiệm nghĩa, chọn pinyin, điền từ vào câu tiếng Trung và tiếng Anh, dịch nghĩa câu, sắp xếp câu, phân biệt từ dễ nhầm, chữ đồng âm, đúng/sai, nghe chọn từ, tự gõ đáp án và ghép cặp. App đọc chung bộ từ và tiến độ học của Flashcard trên cùng máy, lưu điểm và từ hay sai riêng.

Bộ từ của app Ôn tập: app lấy bản mới nhất từ trang Flashcard; nếu không được thì dùng `on-tap/words.json`. Sau khi sửa từ trong `index.html`, chạy `node on-tap/make-words.js` để cập nhật file này.

## Bộ từ của tôi (12/2026)
- Bộ riêng lưu ở `localStorage` khóa `fcTA.sets` (`[{k,n}]`), tùy chọn `fcTA.opt` (`{mine}`: chỉ học bộ của tôi). Từ thuộc bộ khi `t` chứa khóa bộ; từ có sẵn được đưa vào bộ bằng bản ghi `fcTA.words[id].f.t`.
- Nhập: dán từ Excel (có hoặc không có dòng tiêu đề), file .xlsx/.csv; file mẫu tải trong app (SheetJS tải từ jsdelivr khi cần).
- Sao lưu v2 gồm từ, tiến độ Flashcard, bộ từ, tùy chọn và kết quả Ôn tập (`otTA.st`, `otTA.hist`); vẫn khôi phục được bản v1.
