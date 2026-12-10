const { chromium } = require('C:/Users/VINEET VARDHAN/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright');

(async () => {
  const browser = await chromium.launch({ channel: 'msedge', headless: true });
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();

  const consoleErrors = [];
  page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text()); });
  page.on('pageerror', (e) => consoleErrors.push(e.message));

  await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  await page.waitForTimeout(800);

  // Light Mode: Hero + Services
  await page.screenshot({ path: 'C:/Users/VINEET VARDHAN/.gemini/antigravity/brain/3d41223e-6406-4b36-9beb-61a2227e279d/apple_bg_hero_light.png' });
  const services = page.locator('#services');
  await services.scrollIntoViewIfNeeded();
  await page.waitForTimeout(900);
  await services.screenshot({ path: 'C:/Users/VINEET VARDHAN/.gemini/antigravity/brain/3d41223e-6406-4b36-9beb-61a2227e279d/apple_bg_services_light.png' });

  // Switch to Dark Mode: Hero + Services + WhyMe
  await page.locator('button[title="Switch to Dark Theme"]').first().click();
  await page.waitForTimeout(600);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(600);
  await page.screenshot({ path: 'C:/Users/VINEET VARDHAN/.gemini/antigravity/brain/3d41223e-6406-4b36-9beb-61a2227e279d/apple_bg_hero_dark.png' });

  await services.scrollIntoViewIfNeeded();
  await page.waitForTimeout(900);
  await services.screenshot({ path: 'C:/Users/VINEET VARDHAN/.gemini/antigravity/brain/3d41223e-6406-4b36-9beb-61a2227e279d/apple_bg_services_dark.png' });

  const whyMe = page.locator('#why-me');
  await whyMe.scrollIntoViewIfNeeded();
  await page.waitForTimeout(900);
  await whyMe.screenshot({ path: 'C:/Users/VINEET VARDHAN/.gemini/antigravity/brain/3d41223e-6406-4b36-9beb-61a2227e279d/apple_bg_whyme_dark.png' });

  await browser.close();
  console.log('Console errors:', consoleErrors.length);
})();
