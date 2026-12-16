/**
 * Phần D. Dòng ba thẻ lọc của màn hình; thẻ đang chọn đặt trong ngoặc vuông.
 * @param {Array} tasks danh sách việc
 * @param {string} current thẻ đang chọn: 'all', 'active' hoặc 'done'
 * @returns {string} ví dụ '[Tất cả (6)] · Đang làm (5) · Đã xong (1)'
 */
function renderTabs(tasks, current) {
  const s = typeof current === 'string' ? current.trim().toLowerCase() : '';
  const selected = s === 'active' || s === 'done' ? s : 'all';
  const counts = {
    all: tasks.length,
    active: tasks.filter(t => t.done !== true).length,
    done: tasks.filter(t => t.done === true).length,
  };
  const card = (key, label) => {
    const text = `${label} (${counts[key]})`;
    return key === selected ? `[${text}]` : text;
  };
  return [card('all', 'Tất cả'), card('active', 'Đang làm'), card('done', 'Đã xong')].join(' · ');
}
module.exports = { renderTabs };
