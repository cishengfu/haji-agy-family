import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const WORKSPACE_DIR = path.resolve(ROOT_DIR, '..');

function assert(cond, message) {
  if (!cond) {
    throw new Error(message);
  }
}

const designMdPath = path.join(WORKSPACE_DIR, 'DESIGN.md');
assert(fs.existsSync(designMdPath), `缺少 DESIGN.md: ${designMdPath}`);
const designText = fs.readFileSync(designMdPath, 'utf8');
for (const section of [
  'Visual Theme & Atmosphere',
  'Color Palette & Roles',
  'Typography Rules',
  'Layout Principles',
  'Elevation, Depth & Shapes',
  'Core Component Specs',
]) {
  assert(designText.includes(section), `DESIGN.md 缺少关键章节: ${section}`);
}

const showcasePath = path.join(ROOT_DIR, 'src', 'data', 'showcase.json');
const showcase = JSON.parse(fs.readFileSync(showcasePath, 'utf8'));
assert(Array.isArray(showcase.plugins) && showcase.plugins.length >= 7, 'showcase.json 必须至少包含 7 个插件');

const requiredFields = ['id', 'cnName', 'enName', 'version', 'logo', 'accent', 'tagline', 'highlights'];
for (const plugin of showcase.plugins) {
  for (const field of requiredFields) {
    assert(plugin[field], `插件 ${plugin.id || 'unknown'} 缺少字段 ${field}`);
  }
  assert(Array.isArray(plugin.highlights) && plugin.highlights.length >= 3, `插件 ${plugin.id} highlights 不足 3 条`);
  const logoAbs = path.join(ROOT_DIR, 'public', plugin.logo);
  assert(fs.existsSync(logoAbs) && fs.statSync(logoAbs).size > 0, `缺少有效图标: ${logoAbs}`);
}

console.log(`校验通过: DESIGN.md 章节完整，showcase.json ${showcase.plugins.length} 个插件及 ${showcase.plugins.length} 张图标均就绪。`);
