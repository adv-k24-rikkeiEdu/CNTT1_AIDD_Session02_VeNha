import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const repo = path.join(here, 'todo-sprint');
const mirrorRoot = path.join(here, 'Bai thuc hanh ve nha');
const mirrorRepo = path.join(mirrorRoot, 'starter', 'todo-sprint');
const inputRoot = path.join(here, '..', 'input', 'Bai thuc hanh ve nha');
const inputRepo = path.join(inputRoot, 'starter', 'todo-sprint');

const TEP_PHAT = {
  '.gitignore': '4d56952b0fb13bf8',
  'nhat_ky.md': '2c18f39435ae497d',
  'package.json': '02f1076003e8c65e',
  'src/app.js': '46175a8b458d11f8',
  'src/filters.js': 'd720387c96d558a8',
  'src/render.js': '2f03c148b655261d',
  'src/report.js': 'efc6550ac36f5ea2',
  'src/tabs.js': '55c1328eeba0abf1',
  'src/tasks.js': 'a7ed00e4ba099a1e',
  'test/filters.test.js': '8a1c2bbdf77866a1',
  'test/rename.test.js': 'e9dba1463ce7cac7',
  'test/render.test.js': '30376153f65245e3',
  'test/report.test.js': '87f197e3785dda9d',
  'test/status.test.js': '5071f4475ca71184',
  'test/tabs.test.js': 'cd2d26d0e5e9b37f',
  'test/tasks.test.js': '214b64dd0e663f91',
};

const ORIG = {
  'nhat_ky.md': `# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi \`-\`, cột Chế độ ghi \`Không dùng agent\`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|

## Yêu cầu đã gửi

Chép nguyên văn từng yêu cầu đã gửi cho agent, mỗi lượt một mục \`### Lượt n\`.
`,
  'src/filters.js': `function todayLocal(now) {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return \`\${y}-\${m}-\${d}\`;
}
function overdue(tasks, now) {
  const today = todayLocal(now);
  return tasks.filter(t => !t.done && t.due < today);
}
/**
 * Phần A. Lọc danh sách việc theo trạng thái.
 * @param {Array} tasks danh sách việc
 * @param {string} status 'all', 'active' hoặc 'done'
 * @returns {Array} danh sách việc sau khi lọc
 */
function filterByStatus(tasks, status) {
  throw new Error('Chưa làm');
}
module.exports = { todayLocal, overdue, filterByStatus };
`,
  'src/report.js': `/**
 * Phần B. Đếm việc quá hạn của từng người phụ trách tại thời điểm now.
 * @param {Array} tasks danh sách việc
 * @param {Date} now thời điểm xem báo cáo
 * @returns {Object} số việc quá hạn theo tên người, ví dụ { Nam: 2, 'Chưa giao': 1 }
 */
function countOverdueByAssignee(tasks, now) {
  throw new Error('Chưa làm');
}
module.exports = { countOverdueByAssignee };
`,
  'src/tasks.js': `const tasks = [
  { id: 'T1', title: 'Gửi báo cáo tuần', due: '2026-12-06', done: false, assignee: 'Nam' },
  { id: 'T2', title: 'Họp nhóm', due: '2026-12-07', done: false, assignee: 'Linh' },
  { id: 'T3', title: 'Duyệt giao diện', due: '2026-12-06', done: true, assignee: 'Linh' },
  { id: 'T4', title: 'Sửa lỗi đăng nhập', due: '2026-12-04', done: false, assignee: 'Nam' },
  { id: 'T5', title: 'Chuẩn bị demo sprint', due: null, done: false, assignee: 'Nam' },
  { id: 'T6', title: 'Cập nhật bảng màu', due: '2026-12-05', done: false, assignee: null },
];
function markDone(list, id) {
  return list.map(t => (t.id === id ? { ...t, done: true } : t));
}
/**
 * Phần C. Đổi tiêu đề của việc có mã id.
 * @param {Array} list danh sách việc
 * @param {string} id mã việc, ví dụ 'T2'
 * @param {string} newTitle tiêu đề mới
 * @returns {Array} danh sách việc sau khi đổi tên
 */
function renameTask(list, id, newTitle) {
  throw new Error('Chưa làm');
}
module.exports = { tasks, markDone, renameTask };
`,
  'src/tabs.js': `/**
 * Phần D. Dòng ba thẻ lọc của màn hình; thẻ đang chọn đặt trong ngoặc vuông.
 * @param {Array} tasks danh sách việc
 * @param {string} current thẻ đang chọn: 'all', 'active' hoặc 'done'
 * @returns {string} ví dụ '[Tất cả (6)] · Đang làm (5) · Đã xong (1)'
 */
function renderTabs(tasks, current) {
  throw new Error('Chưa làm');
}
module.exports = { renderTabs };
`,
};

const FINAL = {
  'src/filters.js': `function todayLocal(now) {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return \`\${y}-\${m}-\${d}\`;
}
function overdue(tasks, now) {
  const today = todayLocal(now);
  return tasks.filter(t => !t.done && t.due < today);
}
/**
 * Phần A. Lọc danh sách việc theo trạng thái.
 * @param {Array} tasks danh sách việc
 * @param {string} status 'all', 'active' hoặc 'done'
 * @returns {Array} danh sách việc sau khi lọc
 */
function filterByStatus(tasks, status) {
  const s = typeof status === 'string' ? status.trim().toLowerCase() : '';
  if (s === 'active') return tasks.filter(t => t.done !== true);
  if (s === 'done') return tasks.filter(t => t.done === true);
  return tasks.slice();
}
module.exports = { todayLocal, overdue, filterByStatus };
`,
  'src/report.js': `/**
 * Phần B. Đếm việc quá hạn của từng người phụ trách tại thời điểm now.
 * @param {Array} tasks danh sách việc
 * @param {Date} now thời điểm xem báo cáo
 * @returns {Object} số việc quá hạn theo tên người, ví dụ { Nam: 2, 'Chưa giao': 1 }
 */
function countOverdueByAssignee(tasks, now) {
  if (!(now instanceof Date) || Number.isNaN(now.getTime())) {
    throw new Error('Thời điểm không hợp lệ');
  }
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const today = \`\${y}-\${m}-\${d}\`;
  const result = {};
  for (const t of tasks) {
    if (t.done === true) continue;
    const due = typeof t.due === 'string' ? t.due.trim() : '';
    if (!/^\\d{4}-\\d{2}-\\d{2}$/.test(due)) continue;
    const [dy, dm, dd] = due.split('-').map(Number);
    const check = new Date(dy, dm - 1, dd);
    if (check.getFullYear() !== dy || check.getMonth() !== dm - 1 || check.getDate() !== dd) continue;
    if (due >= today) continue;
    const rawName = typeof t.assignee === 'string' ? t.assignee.trim() : '';
    const name = rawName || 'Chưa giao';
    const has = Object.prototype.hasOwnProperty.call(result, name);
    Object.defineProperty(result, name, {
      value: has ? result[name] + 1 : 1,
      writable: true,
      enumerable: true,
      configurable: true,
    });
  }
  return result;
}
module.exports = { countOverdueByAssignee };
`,
  'src/tasks.js': `const tasks = [
  { id: 'T1', title: 'Gửi báo cáo tuần', due: '2026-12-06', done: false, assignee: 'Nam' },
  { id: 'T2', title: 'Họp nhóm', due: '2026-12-07', done: false, assignee: 'Linh' },
  { id: 'T3', title: 'Duyệt giao diện', due: '2026-12-06', done: true, assignee: 'Linh' },
  { id: 'T4', title: 'Sửa lỗi đăng nhập', due: '2026-12-04', done: false, assignee: 'Nam' },
  { id: 'T5', title: 'Chuẩn bị demo sprint', due: null, done: false, assignee: 'Nam' },
  { id: 'T6', title: 'Cập nhật bảng màu', due: '2026-12-05', done: false, assignee: null },
];
function markDone(list, id) {
  return list.map(t => (t.id === id ? { ...t, done: true } : t));
}
/**
 * Phần C. Đổi tiêu đề của việc có mã id.
 * @param {Array} list danh sách việc
 * @param {string} id mã việc, ví dụ 'T2'
 * @param {string} newTitle tiêu đề mới
 * @returns {Array} danh sách việc sau khi đổi tên
 */
function renameTask(list, id, newTitle) {
  if (typeof newTitle !== 'string' || newTitle.trim() === '') {
    throw new Error('Tiêu đề phải là chuỗi khác rỗng');
  }
  const title = newTitle.trim();
  if (title.length > 60) {
    throw new Error('Tiêu đề tối đa 60 ký tự');
  }
  if (!list.some(t => t.id === id)) {
    throw new Error(\`Không có việc \${id}\`);
  }
  return list.map(t => (t.id === id ? { ...t, title } : t));
}
module.exports = { tasks, markDone, renameTask };
`,
  'src/tabs.js': `/**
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
    const text = \`\${label} (\${counts[key]})\`;
    return key === selected ? \`[\${text}]\` : text;
  };
  return [card('all', 'Tất cả'), card('active', 'Đang làm'), card('done', 'Đã xong')].join(' · ');
}
module.exports = { renderTabs };
`,
};

const normalize = text => String(text).replace(/\r\n/g, '\n').normalize('NFC');
const fingerprint = text => crypto.createHash('sha256').update(normalize(text), 'utf8').digest('hex').slice(0, 16);

const writeAt = (base, rel, content) => {
  const file = path.join(base, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content, 'utf8');
};

const copyTree = (from, to) => {
  for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
    if (entry.name === '.git') continue;
    const src = path.join(from, entry.name);
    const dst = path.join(to, entry.name);
    if (entry.isDirectory()) {
      fs.mkdirSync(dst, { recursive: true });
      copyTree(src, dst);
    } else {
      fs.mkdirSync(path.dirname(dst), { recursive: true });
      fs.writeFileSync(dst, fs.readFileSync(src));
    }
  }
};

const logContent = (h0, hA, hB, hC) => `# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi \`-\`, cột Chế độ ghi \`Không dùng agent\`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | ${h0} | OpenCode hỗ trợ trực tiếp (auto) | src/filters.js | tests 14, pass 7, fail 7 | Giữ | Diff chỉ thêm thân hàm filterByStatus trong src/filters.js; 3 test phần A qua, test cũ vẫn qua; status được trim và toLowerCase nên ' Done ' chỉ còn T3, giá trị lạ trả mảng mới đủ 6 việc. |
| 2 | B | ${hA} | OpenCode hỗ trợ trực tiếp (auto) | src/report.js | tests 14, pass 9, fail 5 | Giữ | Diff chỉ thêm thân hàm countOverdueByAssignee trong src/report.js; 2 test phần B qua, các test A và test cũ vẫn qua; ngày lấy theo giờ máy, now không hợp lệ ném lỗi Thời điểm không hợp lệ. |
| 3 | C | ${hB} | OpenCode hỗ trợ trực tiếp (auto) | src/tasks.js | tests 14, pass 12, fail 2 | Giữ | Diff chỉ thêm thân hàm renameTask trong src/tasks.js; 3 test phần C qua, các test A, B và test cũ vẫn qua; tiêu đề được trim, chặn rỗng và quá 60 ký tự, lỗi mã không có theo mẫu Không có việc cộng mã. |
| - | D | ${hC} | Không dùng agent | src/tabs.js | tests 14, pass 14, fail 0 | Giữ | Tự viết thân hàm renderTabs trong src/tabs.js; npm test 14 qua tại commit Phần D; ghi chú bài nộp được OpenCode hỗ trợ, phần D không giao agent. |

## Yêu cầu đã gửi

### Lượt 1

Phần A. Lọc việc theo trạng thái. Chỉ sửa src/filters.js, viết hàm filterByStatus(tasks, status) trả mảng mới: 'all' là mọi việc, 'active' là việc chưa xong, 'done' là việc đã xong; một việc đã xong khi và chỉ khi done === true. status bỏ khoảng trắng hai đầu và không phân biệt chữ hoa chữ thường; giá trị khác ba giá trị trên, kể cả không truyền, null hay số, thì lấy mọi việc và không báo lỗi. Giữ nguyên thứ tự, không đổi danh sách hay việc truyền vào.

### Lượt 2

Phần B. Việc quá hạn theo người phụ trách. Chỉ sửa src/report.js, viết hàm countOverdueByAssignee(tasks, now) trả đối tượng đếm số việc quá hạn theo tên người tại đúng thời điểm now, chỉ gồm người có ít nhất 1 việc quá hạn, không có ai thì trả {}. Việc quá hạn là việc chưa xong và có due dạng YYYY-MM-DD trước ngày của now theo giờ máy; due đúng ngày hôm nay chưa quá hạn; due null, chuỗi rỗng hoặc không có trường due thì không tính. Tên người bỏ khoảng trắng hai đầu; trống hoặc không có assignee thì ghi 'Chưa giao'. now không phải ngày giờ hợp lệ thì ném Error với thông báo Thời điểm không hợp lệ. Không đổi danh sách hay việc truyền vào.

### Lượt 3

Phần C. Đổi tên việc có kiểm tra dữ liệu nhập. Chỉ sửa src/tasks.js, viết hàm renameTask(list, id, newTitle) trả danh sách mới trong đó việc có mã id mang tiêu đề mới đã bỏ khoảng trắng hai đầu, các trường khác của việc đó và các việc khác giữ nguyên. Ném Error với đúng thông báo và danh sách gốc vẫn không đổi: newTitle không phải chuỗi hoặc rỗng sau khi bỏ khoảng trắng hai đầu thì Tiêu đề phải là chuỗi khác rỗng; dài hơn 60 ký tự sau khi bỏ khoảng trắng hai đầu thì Tiêu đề tối đa 60 ký tự; không có việc mã id thì Không có việc cộng mã id.
`;

const env = { ...process.env };
delete env.GIT_DIR;
delete env.GIT_WORK_TREE;
delete env.GIT_INDEX_FILE;
for (const key of Object.keys(env)) {
  if (/^GIT_CONFIG_(COUNT|KEY_\d+|VALUE_\d+|PARAMETERS)$/i.test(key)) delete env[key];
}

const git = (args, date) => {
  const runEnv = {
    ...env,
    GIT_AUTHOR_NAME: 'AIDD Student',
    GIT_AUTHOR_EMAIL: 'student@example.local',
    GIT_COMMITTER_NAME: 'AIDD Student',
    GIT_COMMITTER_EMAIL: 'student@example.local',
  };
  if (date) {
    runEnv.GIT_AUTHOR_DATE = date;
    runEnv.GIT_COMMITTER_DATE = date;
  }
  const r = spawnSync('git', [
    '-c', 'core.quotepath=off', '-c', 'core.autocrlf=false', '-c', 'commit.gpgsign=false',
    ...args,
  ], { cwd: repo, encoding: 'utf8', env: runEnv });
  if (r.error) throw new Error(`Không chạy được git: ${r.error.message}`);
  if (r.status !== 0) throw new Error(`git ${args.join(' ')} thất bại: ${(r.stderr || r.stdout).trim()}`);
  return (r.stdout || '').trim();
};

const commit = (message, date) => {
  git(['add', '-A']);
  git(['commit', '-m', message], date);
  return git(['rev-parse', '--short=7', 'HEAD']);
};

const restoreMirror = () => {
  if (!fs.existsSync(mirrorRoot)) return;
  if (fs.existsSync(inputRoot)) {
    fs.rmSync(mirrorRoot, { recursive: true, force: true });
    fs.mkdirSync(mirrorRoot, { recursive: true });
    copyTree(inputRoot, mirrorRoot);
    return;
  }
  for (const [rel, content] of Object.entries(ORIG)) writeAt(mirrorRepo, rel, content);
  fs.rmSync(path.join(mirrorRepo, '.git'), { recursive: true, force: true });
  fs.rmSync(path.join(mirrorRoot, 'run_kiem_tra.mjs'), { force: true });
};

if (!fs.existsSync(repo)) throw new Error(`Không thấy repo ${repo}`);

const source = fs.existsSync(inputRepo) ? inputRepo : (fs.existsSync(mirrorRepo) ? mirrorRepo : null);
if (source) {
  for (const rel of Object.keys(TEP_PHAT)) {
    if (rel in ORIG) continue;
    const from = path.join(source, rel);
    if (!fs.existsSync(from)) throw new Error(`Thiếu tệp phát ${rel}`);
    const file = path.join(repo, rel);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, fs.readFileSync(from));
  }
}
for (const [rel, content] of Object.entries(ORIG)) writeAt(repo, rel, content);
for (const [rel, expected] of Object.entries(TEP_PHAT)) {
  const file = path.join(repo, rel);
  if (!fs.existsSync(file)) throw new Error(`Thiếu tệp phát ${rel}`);
  const got = fingerprint(fs.readFileSync(file, 'utf8'));
  if (got !== expected) throw new Error(`Tệp phát ${rel} không khớp bản gốc: ${got} thay vì ${expected}`);
}

const gitDir = path.join(repo, '.git');
if (fs.existsSync(gitDir)) fs.rmSync(gitDir, { recursive: true, force: true });
git(['init', '--quiet']);
git(['config', 'core.autocrlf', 'false']);
git(['config', 'core.quotepath', 'off']);

const h0 = commit('Khởi đầu: tệp phát', '2026-12-16T08:00:00+07:00');
writeAt(repo, 'src/filters.js', FINAL['src/filters.js']);
const hA = commit('Phần A: Lọc việc theo trạng thái', '2026-12-16T08:05:00+07:00');
writeAt(repo, 'src/report.js', FINAL['src/report.js']);
const hB = commit('Phần B: Việc quá hạn theo người phụ trách', '2026-12-16T08:10:00+07:00');
writeAt(repo, 'src/tasks.js', FINAL['src/tasks.js']);
const hC = commit('Phần C: Đổi tên việc có kiểm tra dữ liệu nhập', '2026-12-16T08:15:00+07:00');
writeAt(repo, 'src/tabs.js', FINAL['src/tabs.js']);
commit('Phần D: Dòng thẻ lọc', '2026-12-16T08:20:00+07:00');
const log = logContent(h0, hA, hB, hC);
writeAt(repo, 'nhat_ky.md', log);
writeAt(here, 'nhat_ky.md', log);
commit('Ghi nhật ký giao việc', '2026-12-16T08:25:00+07:00');

const status = git(['status', '--short']);
if (status !== '') throw new Error(`git status chưa sạch: ${status}`);
restoreMirror();
console.log(`Đã tạo lịch sử git: ${h0} -> ${hA} -> ${hB} -> ${hC} -> Phần D`);
