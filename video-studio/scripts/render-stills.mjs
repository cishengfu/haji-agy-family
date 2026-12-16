import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const STILLS_DIR = path.join(ROOT_DIR, 'out', 'stills');
fs.mkdirSync(STILLS_DIR, { recursive: true });

const npxCmd = process.platform === 'win32' ? 'cmd.exe' : 'npx';
const frames = [55, 145, 215, 380, 500];

for (const frame of frames) {
  const outFile = path.join(STILLS_DIR, `frame-${frame}.png`);
  console.log(`正在渲染第 ${frame} 帧 -> ${outFile}`);
  const args = process.platform === 'win32'
    ? ['/c', 'npx.cmd', 'remotion', 'still', 'src/index.ts', 'HajiFamilyShowcase', outFile, `--frame=${frame}`]
    : ['remotion', 'still', 'src/index.ts', 'HajiFamilyShowcase', outFile, `--frame=${frame}`];
  execFileSync(
    npxCmd,
    args,
    {
      cwd: ROOT_DIR,
      stdio: 'inherit',
    }
  );
}
console.log('全部关键帧渲染完成。');
