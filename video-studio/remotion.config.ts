import fs from 'node:fs';
import { Config } from '@remotion/cli/config';

Config.setVideoImageFormat('jpeg');
Config.setOverwriteOutput(true);

// 若本机已安装 Chrome/Edge，优先复用以免首次下载 130MB+ Headless Shell 卡顿
const localBrowsers = [
  process.env.REMOTION_BROWSER_EXECUTABLE,
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
].filter((p): p is string => Boolean(p));

const detectedBrowser = localBrowsers.find((exePath) => fs.existsSync(exePath));
if (detectedBrowser) {
  Config.setBrowserExecutable(detectedBrowser);
}
