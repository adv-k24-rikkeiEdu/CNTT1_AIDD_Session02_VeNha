import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const env = { ...process.env };
delete env.GIT_DIR;
delete env.GIT_WORK_TREE;
delete env.GIT_INDEX_FILE;
for (const key of Object.keys(env)) {
  if (/^GIT_CONFIG_(COUNT|KEY_\d+|VALUE_\d+|PARAMETERS)$/i.test(key)) delete env[key];
}

const r = spawnSync(process.execPath, [
  path.join(here, 'Bai thuc hanh ve nha', 'kiem_tra.mjs'),
  path.join(here, 'todo-sprint'),
], {
  cwd: here,
  env,
  stdio: 'inherit',
});
if (r.error) {
  console.error(r.error.message);
  process.exit(1);
}
process.exit(r.status === null ? 1 : r.status);
