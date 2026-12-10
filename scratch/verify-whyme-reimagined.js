const { chromium } = require('C:/Users/VINEET VARDHAN/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright');

(async () => {
  const browser = await chromium.launch({ channel: 'msedge', headless: true });
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
  const page = await ctx.newPage();

  const consoleErrors = [];
  page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text()); });
  page.on('pageerror', (e) => consoleErrors.push(e.message));

  await page.goto('http://localhost:3000/#why-me', { waitUntil: 'networkidle' });
  await page.waitForTimeout(900);

  const s = page.locator('#why-me');
  await s.scrollIntoViewIfNeeded();
  await page.waitForTimeout(900);

  // Light mode default (Direct + Live Staging + Layer 0 + Hotel-native)
  await s.screenshot({ path: 'C:/Users/VINEET VARDHAN/.gemini/antigravity/brain/3d41223e-6406-4b36-9beb-61a2227e279d/whyme_bento_light_direct.png' });

  // Interact with controls
  await s.getByRole('button', { name: 'Agency chain' }).click();
  await s.getByRole('button', { name: 'Push preview' }).click();
  await s.getByRole('button', { name: /PostgreSQL RLS schema/i }).click();
  await s.getByRole('button', { name: 'Generic agency site' }).click();
  await page.waitForTimeout(1000);

  await s.screenshot({ path: 'C:/Users/VINEET VARDHAN/.gemini/antigravity/brain/3d41223e-6406-4b36-9beb-61a2227e279d/whyme_bento_light_agency.png' });

  // Switch to Dark mode & restore Solo + Hotel-native
  await page.locator('button[title="Switch to Dark Theme"]').first().click();
  await page.waitForTimeout(400);
  await s.getByRole('button', { name: 'Solo engineer' }).click();
  await s.getByRole('button', { name: 'Hotel-native build' }).click();
  await page.waitForTimeout(1000);

  await s.screenshot({ path: 'C:/Users/VINEET VARDHAN/.gemini/antigravity/brain/3d41223e-6406-4b36-9beb-61a2227e279d/whyme_bento_dark_1440.png' });

  const desktopOverflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);

  // Mobile 375px dark mode check
  const mobileCtx = await browser.newContext({ viewport: { width: 375, height: 812 } });
  await mobileCtx.addInitScript(() => localStorage.setItem('theme', 'dark'));
  const mp = await mobileCtx.newPage();
  await mp.goto('http://localhost:3000/#why-me', { waitUntil: 'networkidle' });
  await mp.waitForTimeout(800);
  const ms = mp.locator('#why-me');
  await ms.scrollIntoViewIfNeeded();
  await mp.waitForTimeout(1000);
  await ms.screenshot({ path: 'C:/Users/VINEET VARDHAN/.gemini/antigravity/brain/3d41223e-6406-4b36-9beb-61a2227e279d/whyme_bento_mobile_375.png' });
  const mobileOverflow = await mp.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);

  // Font verification inside #why-me
  const nonGoogleSans = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('#why-me *')).filter((el) => {
      const ff = getComputedStyle(el).fontFamily;
      return ff && !ff.toLowerCase().includes('googlesansflex') && el.innerText?.trim();
    }).length;
  });

  await browser.close();
  console.log('Console errors:', consoleErrors.length);
  console.log('Non-Google-Sans elements:', nonGoogleSans);
  console.log('Desktop overflow:', desktopOverflow, 'Mobile overflow:', mobileOverflow);
})();
