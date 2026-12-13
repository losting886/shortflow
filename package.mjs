// 打包：根目录必须是 plugin.json，产物命名 {id}_{version}.zip
import { execFileSync } from 'node:child_process';
import { readFileSync, rmSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const manifest = JSON.parse(readFileSync('plugin.json', 'utf8'));
const name = `${manifest.id}_${manifest.version}.zip`;
const entries = ['plugin.json', 'dist', 'schemas', 'skills', 'agents', 'icons'].filter((entry) =>
  existsSync(entry)
);

rmSync(name, { force: true });
execFileSync('zip', ['-rq', name, ...entries], { stdio: 'inherit' });

const size = statSync(name).size;
console.log(`打包完成 ${name} ${(size / 1024).toFixed(1)} KiB`);
if (size > 16 * 1024 * 1024) {
  console.error('超过 16 MiB 的商店上限');
  process.exit(1);
}
console.log('包内条目：' + entries.join(', '));
void join;
