# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | e7cd4a5 | OpenCode hỗ trợ trực tiếp (auto) | src/filters.js | tests 14, pass 7, fail 7 | Giữ | Diff chỉ thêm thân hàm filterByStatus trong src/filters.js; 3 test phần A qua, test cũ vẫn qua; status được trim và toLowerCase nên ' Done ' chỉ còn T3, giá trị lạ trả mảng mới đủ 6 việc. |
| 2 | B | 2fb3899 | OpenCode hỗ trợ trực tiếp (auto) | src/report.js | tests 14, pass 9, fail 5 | Giữ | Diff chỉ thêm thân hàm countOverdueByAssignee trong src/report.js; 2 test phần B qua, các test A và test cũ vẫn qua; ngày lấy theo giờ máy, now không hợp lệ ném lỗi Thời điểm không hợp lệ. |
| 3 | C | f706668 | OpenCode hỗ trợ trực tiếp (auto) | src/tasks.js | tests 14, pass 12, fail 2 | Giữ | Diff chỉ thêm thân hàm renameTask trong src/tasks.js; 3 test phần C qua, các test A, B và test cũ vẫn qua; tiêu đề được trim, chặn rỗng và quá 60 ký tự, lỗi mã không có theo mẫu Không có việc cộng mã. |
| - | D | c4a72ea | Không dùng agent | src/tabs.js | tests 14, pass 14, fail 0 | Giữ | Tự viết thân hàm renderTabs trong src/tabs.js; npm test 14 qua tại commit Phần D; ghi chú bài nộp được OpenCode hỗ trợ, phần D không giao agent. |

## Yêu cầu đã gửi

### Lượt 1

Phần A. Lọc việc theo trạng thái. Chỉ sửa src/filters.js, viết hàm filterByStatus(tasks, status) trả mảng mới: 'all' là mọi việc, 'active' là việc chưa xong, 'done' là việc đã xong; một việc đã xong khi và chỉ khi done === true. status bỏ khoảng trắng hai đầu và không phân biệt chữ hoa chữ thường; giá trị khác ba giá trị trên, kể cả không truyền, null hay số, thì lấy mọi việc và không báo lỗi. Giữ nguyên thứ tự, không đổi danh sách hay việc truyền vào.

### Lượt 2

Phần B. Việc quá hạn theo người phụ trách. Chỉ sửa src/report.js, viết hàm countOverdueByAssignee(tasks, now) trả đối tượng đếm số việc quá hạn theo tên người tại đúng thời điểm now, chỉ gồm người có ít nhất 1 việc quá hạn, không có ai thì trả {}. Việc quá hạn là việc chưa xong và có due dạng YYYY-MM-DD trước ngày của now theo giờ máy; due đúng ngày hôm nay chưa quá hạn; due null, chuỗi rỗng hoặc không có trường due thì không tính. Tên người bỏ khoảng trắng hai đầu; trống hoặc không có assignee thì ghi 'Chưa giao'. now không phải ngày giờ hợp lệ thì ném Error với thông báo Thời điểm không hợp lệ. Không đổi danh sách hay việc truyền vào.

### Lượt 3

Phần C. Đổi tên việc có kiểm tra dữ liệu nhập. Chỉ sửa src/tasks.js, viết hàm renameTask(list, id, newTitle) trả danh sách mới trong đó việc có mã id mang tiêu đề mới đã bỏ khoảng trắng hai đầu, các trường khác của việc đó và các việc khác giữ nguyên. Ném Error với đúng thông báo và danh sách gốc vẫn không đổi: newTitle không phải chuỗi hoặc rỗng sau khi bỏ khoảng trắng hai đầu thì Tiêu đề phải là chuỗi khác rỗng; dài hơn 60 ký tự sau khi bỏ khoảng trắng hai đầu thì Tiêu đề tối đa 60 ký tự; không có việc mã id thì Không có việc cộng mã id.
