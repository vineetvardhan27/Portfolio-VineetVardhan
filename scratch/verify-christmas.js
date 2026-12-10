const { chromium } = require('C:/Users/VINEET VARDHAN/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright');

(async () => {
  const browser = await chromium.launch({ channel: 'msedge', headless: true });
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();

  const consoleErrors = [];
  page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text()); });
  page.on('pageerror', (e) => consoleErrors.push(e.message));

  await page.goto('http://localhost:3000', { waitUntil: 'load', timeout: 60000 });
  const disableBtn = page.getByRole('button', { name: /Disable Christmas and snow effect/i });
  await disableBtn.waitFor({ state: 'visible', timeout: 25000 });
  await page.waitForTimeout(1400);

  // 1. Light mode with snow & lights ON
  const canvasCountOn = await page.locator('canvas').count();
  await page.screenshot({ path: 'C:/Users/VINEET VARDHAN/.gemini/antigravity/brain/3d41223e-6406-4b36-9beb-61a2227e279d/christmas_light_on.png' });

  // 2. Dark mode with snow & lights ON
  await page.locator('button[title="Switch to Dark Theme"]').first().click();
  await page.waitForTimeout(1000);
  await page.screenshot({ path: 'C:/Users/VINEET VARDHAN/.gemini/antigravity/brain/3d41223e-6406-4b36-9beb-61a2227e279d/christmas_dark_on.png' });

  // 3. Toggle corner button OFF
  await disableBtn.click();
  await page.waitForTimeout(700);
  const canvasCountOff = await page.locator('canvas').count();
  const btnTextOff = await page.getByRole('button', { name: /Enable Christmas and snow effect/i }).innerText();
  await page.screenshot({ path: 'C:/Users/VINEET VARDHAN/.gemini/antigravity/brain/3d41223e-6406-4b36-9beb-61a2227e279d/christmas_dark_off.png' });

  // 4. Mobile 375px dark mode ON check
  const mobileCtx = await browser.newContext({ viewport: { width: 375, height: 812 } });
  await mobileCtx.addInitScript(() => localStorage.setItem('theme', 'dark'));
  const mp = await mobileCtx.newPage();
  await mp.goto('http://localhost:3000', { waitUntil: 'load', timeout: 60000 });
  await mp.getByRole('button', { name: /Disable Christmas and snow effect/i }).waitFor({ state: 'visible', timeout: 20000 });
  await mp.waitForTimeout(1100);
  const mobileOverflow = await mp.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
  await mp.screenshot({ path: 'C:/Users/VINEET VARDHAN/.gemini/antigravity/brain/3d41223e-6406-4b36-9beb-61a2227e279d/christmas_mobile_375.png' });

  await browser.close();
  console.log('Canvas ON:', canvasCountOn, 'Canvas OFF:', canvasCountOff);
  console.log('Button OFF text:', JSON.stringify(btnTextOff));
  console.log('Mobile overflow:', mobileOverflow);
  console.log('Console errors:', consoleErrors.length);
})();
