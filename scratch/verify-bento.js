const { chromium } = require('C:/Users/VINEET VARDHAN/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright');

(async () => {
  const browser = await chromium.launch({ channel: 'msedge', headless: true });
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
  const page = await context.newPage();

  const consoleErrors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });
  page.on('pageerror', (err) => consoleErrors.push(err.message));

  await page.goto('http://localhost:3000/#services', { waitUntil: 'networkidle' });
  await page.waitForTimeout(900);

  const s = page.locator('#services');
  await s.scrollIntoViewIfNeeded();
  await page.waitForTimeout(1000);

  // Capture Light Mode Overview (Direct Booking + PMS Domino + Speed Race + RBAC Owner)
  await s.screenshot({ path: 'C:/Users/VINEET VARDHAN/.gemini/antigravity/brain/3d41223e-6406-4b36-9beb-61a2227e279d/bento_light_direct.png' });

  // Switch Module 01 to OTA middleman & Module 04 to Staff token to verify interactive animations
  await s.getByRole('button', { name: 'OTA middleman' }).click();
  await s.getByRole('button', { name: 'staff' }).click();
  await s.getByRole('button', { name: 'Simulate check-in' }).click();
  await page.waitForTimeout(1900); // catch stage 2/3 of domino & rolling numbers settled

  await s.screenshot({ path: 'C:/Users/VINEET VARDHAN/.gemini/antigravity/brain/3d41223e-6406-4b36-9beb-61a2227e279d/bento_light_interactive.png' });

  // Switch to Dark Mode & test Direct + Guest states
  const darkToggle = page.locator('button[title="Switch to Dark Theme"]').first();
  await darkToggle.click();
  await page.waitForTimeout(500);
  await s.getByRole('button', { name: 'Your direct site' }).click();
  await s.getByRole('button', { name: 'guest' }).click();
  await page.getByRole('button', { name: 'Replay speed test' }).click();
  await page.waitForTimeout(1100);

  await s.screenshot({ path: 'C:/Users/VINEET VARDHAN/.gemini/antigravity/brain/3d41223e-6406-4b36-9beb-61a2227e279d/bento_dark_1440.png' });

  const desktopOverflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);

  // Mobile 375px Check (Dark mode via localStorage pre-hydration)
  const mobileCtx = await browser.newContext({ viewport: { width: 375, height: 812 } });
  await mobileCtx.addInitScript(() => localStorage.setItem('theme', 'dark'));
  const mobilePage = await mobileCtx.newPage();
  await mobilePage.goto('http://localhost:3000/#services', { waitUntil: 'networkidle' });
  await mobilePage.waitForTimeout(900);
  const ms = mobilePage.locator('#services');
  await ms.scrollIntoViewIfNeeded();
  await mobilePage.waitForTimeout(1000);
  await ms.screenshot({ path: 'C:/Users/VINEET VARDHAN/.gemini/antigravity/brain/3d41223e-6406-4b36-9beb-61a2227e279d/bento_mobile_375.png' });
  const mobileOverflow = await mobilePage.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);

  await browser.close();
  console.log('Console errors:', consoleErrors.length);
  console.log('Desktop overflow:', desktopOverflow, 'Mobile overflow:', mobileOverflow);
  if (consoleErrors.length > 0) console.error(consoleErrors);
})();
