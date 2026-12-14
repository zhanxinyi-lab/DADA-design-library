#!/usr/bin/env node
// 给仓库里每个效果截一张快照（effects/<id>/snapshot.webp），写进它的 README，
// 并出缩略图总览拼图 + CSV/Markdown 勾选清单（docs/overview/）。
// 截不出的效果记进清单的「状态」列，不中断整体。
//
// 用法：node scripts/snapshot-effects.mjs [仓库根]
// 依赖（不进 package.json，避免污染仓库；运行前自己装一次）：
//   mkdir -p /tmp/shotenv && cd /tmp/shotenv && npm install playwright-core@1.65.2 sharp@0.34
//   SHOTENV=/tmp/shotenv node scripts/snapshot-effects.mjs .
// 环境变量：
//   SHOTENV   上面装 playwright-core/sharp 的目录（默认 /tmp/shotenv）
//   CHROME_PATH  浏览器路径，缺省用系统 Chrome / Playwright 自带 chromium
//   WAIT_MS   打开后等动画稳定多少毫秒再截（默认 2500，固定值保证可复现）
import { createRequire } from 'node:module';
import { readdirSync, readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = resolve(process.argv[2] || '.');
const WAIT_MS = Number(process.env.WAIT_MS || 2500);
const WORKERS = 4;
const SHOTENV = process.env.SHOTENV || '/tmp/shotenv';
const require2 = createRequire(join(SHOTENV, 'noop.js'));
const { chromium } = require2('playwright-core');
const sharp = require2('sharp');

const WIDTH = 720;
const MAX_BYTES = 150 * 1024;
const OVERVIEW_DIR = join(ROOT, 'docs', 'overview');
mkdirSync(OVERVIEW_DIR, { recursive: true });

const VIEWPORT = { width: 960, height: 760 };
const MARK_BEGIN = '<!-- SNAPSHOT:BEGIN -->';
const MARK_END = '<!-- SNAPSHOT:END -->';

function chromePath() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  for (const p of [
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium-browser',
  ]) if (existsSync(p)) return p;
  return undefined; // 让 playwright 自己找
}

const allIds = readdirSync(join(ROOT, 'effects'), { withFileTypes: true })
  .filter((e) => e.isDirectory()).map((e) => e.name).sort();
// 只重截个别效果时：ONLY=slug1,slug2。其余效果不重截，
// 状态沿用 docs/overview/effects-checklist.csv 里已有的记录，拼图和清单仍按全量重建。
const onlySet = process.env.ONLY ? new Set(process.env.ONLY.split(',')) : null;
const ids = allIds;
const snapIds = onlySet ? allIds.filter((id) => onlySet.has(id)) : allIds;
const prevStatus = {};
if (onlySet && existsSync(join(OVERVIEW_DIR, 'effects-checklist.csv'))) {
  const parseCsvLine = (line) => {
    const cols = [];
    for (let i = 0, cur = '', q = false; i <= line.length; i++) {
      const c = line[i];
      if (q) {
        if (c === '"' && line[i + 1] === '"') { cur += '"'; i++; }
        else if (c === '"') q = false;
        else cur += c;
      } else if (c === '"') q = true;
      else if (c === ',' || c === undefined) { cols.push(cur); cur = ''; }
      else cur += c;
    }
    return cols;
  };
  for (const line of readFileSync(join(OVERVIEW_DIR, 'effects-checklist.csv'), 'utf8').replace(/^﻿/, '').split('\n').slice(1)) {
    if (!line.trim()) continue;
    const cols = parseCsvLine(line);
    if (cols.length >= 6) prevStatus[cols[1]] = cols[5];
  }
}

const browser = await chromium.launch({
  executablePath: chromePath(),
  args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'],
});

async function snapOne(id) {
  const dir = join(ROOT, 'effects', id);
  const html = join(dir, 'code', 'index.html');
  const out = join(dir, 'snapshot.webp');
  if (!existsSync(html)) return { id, ok: false, status: '无代码（没有 code/index.html，跳过截图）', bytes: 0 };
  const page = await browser.newPage({ viewport: VIEWPORT });
  try {
    const errors = [];
    page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text().slice(0, 120)); });
    page.on('pageerror', (e) => errors.push(String(e.message || e).slice(0, 120)));
    await page.route('**/*', (route) => {
      const u = route.request().url();
      if (u.startsWith('file:') || u.startsWith('data:') || u.startsWith('blob:')) return route.continue();
      return route.abort();
    });
    try {
      await page.goto(pathToFileURL(html).href, { waitUntil: 'load', timeout: 20000 });
      await page.waitForTimeout(WAIT_MS); // 固定视口 + 固定等待，动画效果截同一个时刻
    } catch (e) {
      return { id, ok: false, status: '打不开：' + String(e.message || e).split('\n')[0].slice(0, 80), bytes: 0 };
    }
    let png;
    try {
      png = await page.screenshot({ type: 'png' });
    } catch (e) {
      return { id, ok: false, status: '截图失败：' + String(e.message || e).split('\n')[0].slice(0, 80), bytes: 0 };
    }
    // 空白判定：缩到 64×64 算颜色跨度
    const tiny = await sharp(png).resize(64, 64).raw().toBuffer({ resolveWithObject: true });
    let min = 765, max = 0;
    for (let i = 0; i < tiny.data.length; i += tiny.info.channels) {
      const v = tiny.data[i] + tiny.data[i + 1] + tiny.data[i + 2];
      if (v < min) min = v; if (v > max) max = v;
    }
    const spread = max - min;
    // 压到 ≤720 宽、<150KB 的 webp；先 q80，超了逐步降质量
    let webp = null;
    for (const q of [80, 70, 60, 50, 40]) {
      webp = await sharp(png).resize({ width: WIDTH, withoutEnlargement: true }).webp({ quality: q }).toBuffer();
      if (webp.length <= MAX_BYTES) break;
    }
    writeFileSync(out, webp);
    const notes = [];
    if (errors.length) notes.push('控制台报错：' + errors[0]);
    if (webp.length > MAX_BYTES) notes.push(`体积 ${(webp.length / 1024).toFixed(0)}KB 仍超 150KB`);
    return {
      id, ok: spread >= 24 && webp.length <= MAX_BYTES,
      blank: spread < 24,
      status: spread < 24 ? '截图空白/纯色（需人工核对）' : (notes.length ? '已截，但' + notes.join('；') : '成功'),
      bytes: webp.length,
    };
  } catch (e) {
    return { id, ok: false, status: '异常：' + String(e.message || e).split('\n')[0].slice(0, 80), bytes: 0 };
  } finally {
    await page.close().catch(() => {});
  }
}

const results = new Array(ids.length);
let cursor = 0;
async function worker() {
  for (;;) {
    const i = cursor++;
    if (i >= ids.length) return;
    if (!snapIds.includes(ids[i])) {
      // 本轮不重截：状态沿用上一份清单，编号位置不变
      results[i] = { id: ids[i], ok: true, num: i + 1, bytes: 0, status: prevStatus[ids[i]] || '成功' };
      continue;
    }
    const r = await snapOne(ids[i]);
    results[i] = { ...r, num: i + 1 };
    process.stderr.write(`[${i + 1}/${ids.length}] ${ids[i]} → ${r.status}\n`);
  }
}
await Promise.all(Array.from({ length: WORKERS }, () => worker()));
await browser.close();

// ---- README 快照段（幂等）----
function zhName(id) {
  const p = join(ROOT, 'effects', id, 'README.md');
  if (!existsSync(p)) return '';
  const m = readFileSync(p, 'utf8').match(/^#\s+(.+)$/m);
  return m ? m[1].trim() : '';
}

for (const r of results) {
  if (!existsSync(join(ROOT, 'effects', r.id, 'snapshot.webp'))) continue;
  const p = join(ROOT, 'effects', r.id, 'README.md');
  const section = `${MARK_BEGIN}\n\n![效果快照](snapshot.webp)\n\n${MARK_END}\n`;
  if (existsSync(p)) {
    let text = readFileSync(p, 'utf8');
    const re = new RegExp(MARK_BEGIN.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '[\\s\\S]*?' + MARK_END.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\n?');
    if (re.test(text)) {
      text = text.replace(re, section); // 已存在则原位更新，不重复插入
    } else {
      // 插到一级标题之后；找不到标题就放文件开头
      const m = text.match(/^#\s+.+$/m);
      if (m) {
        const at = m.index + m[0].length;
        text = text.slice(0, at) + '\n' + section + text.slice(at);
      } else {
        text = section + '\n' + text;
      }
    }
    writeFileSync(p, text);
  } else {
    writeFileSync(p, `# ${r.id}\n${section}\n- 作者：待补充\n- 分类：待补充\n- 状态：needs_recreation\n- 原文：待补充\n`);
  }
}

// ---- 总览拼图（HTML 渲染后截屏，再压缩成 webp）----
const thumbB64 = {};
for (const r of results) {
  const p = join(ROOT, 'effects', r.id, 'snapshot.webp');
  if (existsSync(p)) thumbB64[r.id] = 'data:image/webp;base64,' + readFileSync(p).toString('base64');
}
const COLS = 5;
const cellW = 200, pad = 16;
const htmlRows = results.map((r) => {
  const img = thumbB64[r.id]
    ? `<img src="${thumbB64[r.id]}" style="width:100%;height:118px;object-fit:cover;display:block">`
    : `<div style="width:100%;height:118px;background:#eee;color:#999;display:flex;align-items:center;justify-content:center;font-size:12px">无快照</div>`;
  return `<div style="width:${cellW}px;border:1px solid #ddd;border-radius:6px;overflow:hidden;background:#fff">
    ${img}
    <div style="padding:5px 7px;font-size:11px;line-height:1.45">
      <b>#${r.num}</b> ${r.id}<br>
      <span style="color:#555">${zhName(r.id) || '（无标题）'}</span>
    </div></div>`;
});
const rowsCount = Math.ceil(results.length / COLS);
const gridW = COLS * (cellW + pad) + pad;
const pageHtml = `<!doctype html><meta charset="utf-8"><body style="margin:0;background:#f7f7f7;font-family:system-ui,'Microsoft YaHei',sans-serif">
<div style="width:${gridW}px;padding:${pad}px;box-sizing:border-box">
<h1 style="font-size:20px;margin:4px 0 12px">DADA 效果总览（${results.length} 条）· 编号 + slug + 中文名 + 缩略图</h1>
<div style="display:flex;flex-wrap:wrap;gap:${pad}px">${htmlRows.join('')}</div>
</div></body>`;

const browser2 = await chromium.launch({ executablePath: chromePath(), args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
const pg = await browser2.newPage({ viewport: { width: gridW + 40, height: 1200 } });
await pg.setContent(pageHtml, { waitUntil: 'load' });
await pg.waitForTimeout(400);
const h = await pg.evaluate(() => document.body.scrollHeight);
await pg.setViewportSize({ width: gridW + 40, height: Math.min(h + 20, 20000) });
const overviewPng = await pg.screenshot({ type: 'png', fullPage: true });
await browser2.close();
const overviewWebp = await sharp(overviewPng).webp({ quality: 82 }).toBuffer();
writeFileSync(join(OVERVIEW_DIR, 'effects-overview.webp'), overviewWebp);

// ---- CSV / Markdown 勾选清单 ----
const csvEsc = (s) => /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
const csvRows = [['编号', '效果名', '中文名', '路径', '快照路径', '截图状态', '保留(勾)', '删除(勾)'].join(',')];
const mdRows = ['| 编号 | 效果名 | 中文名 | 快照 | 截图状态 | 保留 | 删除 |', '|---|---|---|---|---|---|---|'];
for (const r of results) {
  const name = zhName(r.id);
  const snapPath = existsSync(join(ROOT, 'effects', r.id, 'snapshot.webp')) ? `effects/${r.id}/snapshot.webp` : '';
  csvRows.push([r.num, r.id, csvEsc(name), `effects/${r.id}/`, snapPath, csvEsc(r.status), '', ''].join(','));
  const img = snapPath ? `[快照](../../effects/${r.id}/snapshot.webp)` : '—';
  mdRows.push(`| ${r.num} | \`${r.id}\` | ${name} | ${img} | ${r.status} | ☐ | ☐ |`);
}
writeFileSync(join(OVERVIEW_DIR, 'effects-checklist.csv'), '﻿' + csvRows.join('\n') + '\n');
writeFileSync(join(OVERVIEW_DIR, 'effects-checklist.md'),
  `# DADA 效果清理勾选清单\n\n共 ${results.length} 条效果。总览拼图：![总览](effects-overview.webp)\n\n在「保留」或「删除」列打勾（☐ → ☑）。\n\n` + mdRows.join('\n') + '\n');

const ok = results.filter((r) => r.status === '成功').length;
const snapped = results.filter((r) => existsSync(join(ROOT, 'effects', r.id, 'snapshot.webp'))).length;
const failed = results.filter((r) => !existsSync(join(ROOT, 'effects', r.id, 'snapshot.webp')));
console.log(`\n总数 ${results.length}，截出快照 ${snapped}，干净通过 ${ok}，未截出 ${failed.length}`);
for (const f of failed) console.log(`  未截出：${f.id} — ${f.status}`);
process.exit(0);
