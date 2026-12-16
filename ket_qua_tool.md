# Kết quả kiểm tra do tool thực hiện

Model: `opencode/deepseek-v4.1-flash-free`.
Bài có OpenCode hỗ trợ; không tự nhận thực hiện ở mức AI-0.

```text
.: node build_git_history.mjs -> exit 0
Đã tạo lịch sử git: e7cd4a5 -> 2fb3899 -> f706668 -> c4a72ea -> Phần D

.: node run_kiem_tra.mjs -> exit 0
Bài thực hành về nhà Session 02 - C:\Users\LEGION\Documents\Repos_and_tools\auto_homework\.local\homework\6b10d88dc2d761576a1eb9a5\6fbe99592f2b\solution\todo-sprint
  Đạt      Thư mục bài là một repo git
  Đạt      Repo đã có commit
  Đạt      Commit đầu tiên đúng như tệp phát (điểm lưu trước khi giao phần A)
  Đạt      Có commit riêng cho từng phần, tiêu đề bắt đầu bằng "Phần A" ... "Phần D", theo thứ tự A, B, C, D
  Đạt      Mỗi commit chỉ đổi tệp trong phạm vi của phần đó (và nhat_ky.md)
  Đạt      Tệp test, package.json và các tệp ngoài phạm vi còn nguyên; không thêm, không xóa tệp
  Đạt      Test qua rồi mới commit: ở mỗi commit của phần, test của phần đó, các phần trước và test cũ đều qua
  Đạt      npm test: 14 test, 14 qua, 0 lỗi
  Đạt      git status --short không in gì (mọi thay đổi đã commit)
  Đạt      nhat_ky.md có bảng nhật ký đủ 8 cột
  Đạt      Nhật ký có dòng cho phần A, B, C (mỗi lượt giao việc một dòng, đánh số) và một dòng phần D "Không dùng agent"
  Đạt      Mỗi dòng ghi đủ chế độ, ba số của npm test, quyết định (Giữ, Sửa, Quay lui), lý do và bằng chứng
  Đạt      Cột "Commit trước khi giao" khớp lịch sử git (dòng đầu của mỗi phần là commit ngay trước commit đầu của phần)
  Đạt      Lượt cuối của mỗi phần được nhận (Giữ hoặc Sửa); dòng Giữ ghi đúng số test chạy tại commit của phần
  Đạt      Mục "Yêu cầu đã gửi" có nguyên văn yêu cầu của từng lượt (### Lượt n)
Kết quả: 15/15 mục đạt

todo-sprint: npm test -> exit 0

> test
> node --test

✔ 09:00 ngày 07/12: T1, T4, T6 quá hạn (1.3081ms)
✔ 06:30 ngày 08/12: thêm T2 quá hạn (0.1073ms)
✔ phần C: đổi tên T2, danh sách gốc giữ tên cũ (0.5514ms)
✔ phần C: tiêu đề rỗng thì báo lỗi (0.467ms)
✔ phần C: mã không có thì báo lỗi (0.1313ms)
✔ tiêu đề đếm việc quá hạn lúc 09:00 ngày 07/12 (1.1448ms)
✔ phần B: 09:00 ngày 07/12 (2.6895ms)
✔ phần B: 09:00 ngày 08/12, thêm việc của Linh (0.1817ms)
✔ phần A: lọc việc đã xong (0.6487ms)
✔ phần A: lọc việc đang làm, giữ thứ tự (0.116ms)
✔ phần A: lọc tất cả, danh sách gốc vẫn đủ 6 việc (0.0733ms)
✔ phần D: đang chọn thẻ Tất cả (0.5003ms)
✔ phần D: đang chọn thẻ Đã xong (0.0889ms)
✔ đánh dấu T2 đã xong, không đổi danh sách gốc (0.4723ms)
ℹ tests 14
ℹ suites 0
ℹ pass 14
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 143.798

```