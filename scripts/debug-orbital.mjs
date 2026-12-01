import { chromium } from 'playwright-core';

const browser = await chromium.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: true,
  args: ['--no-sandbox', '--enable-webgl', '--ignore-gpu-blocklist'],
});
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [];
const warns = [];
page.on('pageerror', (e) => errors.push('PAGE: ' + e.message));
page.on('console', (msg) => {
  if (msg.type() === 'error') errors.push('CONSOLE: ' + msg.text().slice(0, 300));
});

await page.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle' });
await page.waitForSelector('.scene-canvas', { timeout: 20000 });
await page.waitForTimeout(800);

// 点击视口中心选中原子
const vp = await page.locator('.viewport').boundingBox();
if (vp) await page.mouse.click(vp.x + vp.width / 2, vp.y + vp.height / 2);
await page.waitForTimeout(500);

// 检查电子结构面板和分段按钮
const segCount = await page.locator('.electron-panel .segmented').count();
console.log('SEGMENTED_IN_ELECTRON_PANEL', segCount);

// 获取轨道按钮
const orbitalBtn = page.locator('.electron-panel .segmented button').filter({ hasText: '轨道' });
const orbitalBtnCount = await orbitalBtn.count();
console.log('ORBITAL_BTN_COUNT', orbitalBtnCount);

if (orbitalBtnCount > 0) {
  const beforePressed = await orbitalBtn.getAttribute('aria-pressed');
  console.log('BEFORE PRESSED', beforePressed);
  
  // 点击
  await orbitalBtn.click();
  await page.waitForTimeout(500);
  
  const afterPressed = await orbitalBtn.getAttribute('aria-pressed');
  console.log('AFTER PRESSED', afterPressed);
  
  const orbitalRows = await page.locator('.orbital-row').count();
  console.log('ORBITAL_ROWS_RENDERED', orbitalRows);
  
  // 再点击电子层按钮
  const shellBtn = page.locator('.electron-panel .segmented button').filter({ hasText: '电子层' });
  if (await shellBtn.count() > 0) {
    await shellBtn.click();
    await page.waitForTimeout(300);
    const shellPressed = await shellBtn.getAttribute('aria-pressed');
    console.log('SHELL_AFTER_RETURN', shellPressed);
  }
  
  // 尝试 3D 按钮
  const btn3d = page.locator('.electron-panel .segmented button').filter({ hasText: '3D 模型' });
  if (await btn3d.count() > 0) {
    await btn3d.click();
    await page.waitForTimeout(500);
    const pressed3d = await btn3d.getAttribute('aria-pressed');
    console.log('3D_PRESSED', pressed3d);
    console.log('3D_CANVAS_RENDERED', await page.locator('.atom-3d-canvas').count());
  }
}

console.log('=== ERRORS ===');
for (const e of errors) console.log(e);
if (errors.length === 0) console.log('(none)');

await page.screenshot({ path: 'docs/screenshots/debug-orbital-click.png', fullPage: false });
await browser.close();