const { chromium } = require('C:/Users/VINEET VARDHAN/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright');

(async () => {
  const browser = await chromium.launch({ channel: 'msedge', headless: true });
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 960 } });
  const page = await ctx.newPage();

  const consoleErrors = [];
  page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text()); });
  page.on('pageerror', (e) => consoleErrors.push(e.message));

  await page.goto('http://localhost:3000/#pricing', { waitUntil: 'load', timeout: 45000 });
  const section = page.locator('#pricing');
  await section.scrollIntoViewIfNeeded();
  await page.waitForTimeout(900);

  // Light Mode INR
  await section.screenshot({ path: 'C:/Users/VINEET VARDHAN/.gemini/antigravity/brain/3d41223e-6406-4b36-9beb-61a2227e279d/pricing_15off_inr_light.png' });

  // Switch to Dark Mode + USD
  await page.locator('button[title="Switch to Dark Theme"]').first().click();
  await section.getByRole('button', { name: 'International (USD)' }).click();
  await page.waitForTimeout(700);
  await section.screenshot({ path: 'C:/Users/VINEET VARDHAN/.gemini/antigravity/brain/3d41223e-6406-4b36-9beb-61a2227e279d/pricing_15off_usd_dark.png' });

  const desktopOverflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);

  // Mobile 375px check
  const mCtx = await browser.newContext({ viewport: { width: 375, height: 812 } });
  await mCtx.addInitScript(() => localStorage.setItem('theme', 'dark'));
  const mp = await mCtx.newPage();
  await mp.goto('http://localhost:3000/#pricing', { waitUntil: 'load', timeout: 45000 });
  const ms = mp.locator('#pricing');
  await ms.scrollIntoViewIfNeeded();
  await mp.waitForTimeout(800);
  const mobileOverflow = await mp.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
  await ms.screenshot({ path: 'C:/Users/VINEET VARDHAN/.gemini/antigravity/brain/3d41223e-6406-4b36-9beb-61a2227e279d/pricing_15off_mobile_375.png' });

  await browser.close();
  console.log('Desktop overflow:', desktopOverflow, 'Mobile overflow:', mobileOverflow);
  console.log('Console errors:', consoleErrors.length);
})();
