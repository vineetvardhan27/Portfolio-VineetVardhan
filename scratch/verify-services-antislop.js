const { chromium } = require('C:/Users/VINEET VARDHAN/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright');

(async () => {
  const browser = await chromium.launch({ channel: 'msedge', headless: true });
  const context = await browser.newContext({ viewport: { width: 1440, height: 960 } });
  const page = await context.newPage();

  const consoleErrors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });
  page.on('pageerror', (err) => consoleErrors.push(err.message));

  await page.goto('http://localhost:3000/#services', { waitUntil: 'networkidle' });
  await page.waitForTimeout(800);

  const servicesSection = page.locator('#services');
  await servicesSection.scrollIntoViewIfNeeded();
  await page.waitForTimeout(600);

  // Light Mode - Module 01 (interact with Villa + 3N to verify AppleRollingNumber)
  await servicesSection.getByRole('button', { name: 'Valley Villa' }).click();
  await servicesSection.getByRole('button', { name: '3N' }).click();
  await page.waitForTimeout(550);
  await servicesSection.screenshot({ path: 'C:/Users/VINEET VARDHAN/.gemini/antigravity/brain/3d41223e-6406-4b36-9beb-61a2227e279d/services_antislop_light_01.png' });

  // Light Mode - Module 02 (PMS)
  await servicesSection.getByRole('button', { name: /Custom PMS/i }).click();
  await page.waitForTimeout(600);
  await servicesSection.getByRole('button', { name: /102/ }).click();
  await page.waitForTimeout(500);
  await servicesSection.screenshot({ path: 'C:/Users/VINEET VARDHAN/.gemini/antigravity/brain/3d41223e-6406-4b36-9beb-61a2227e279d/services_antislop_light_02.png' });

  // Switch to Dark Mode
  const darkToggle = page.locator('button[title="Switch to Dark Theme"]').first();
  await darkToggle.click();
  await page.waitForTimeout(500);

  // Dark Mode - Module 03 (Speed & SEO)
  await servicesSection.getByRole('button', { name: /Speed & SEO/i }).click();
  await page.waitForTimeout(850);
  await servicesSection.screenshot({ path: 'C:/Users/VINEET VARDHAN/.gemini/antigravity/brain/3d41223e-6406-4b36-9beb-61a2227e279d/services_antislop_dark_03.png' });

  // Dark Mode - Module 04 (Web applications & RBAC)
  await servicesSection.getByRole('button', { name: /Web applications/i }).click();
  await page.waitForTimeout(600);
  await servicesSection.getByRole('button', { name: 'staff' }).click();
  await page.waitForTimeout(400);
  await servicesSection.screenshot({ path: 'C:/Users/VINEET VARDHAN/.gemini/antigravity/brain/3d41223e-6406-4b36-9beb-61a2227e279d/services_antislop_dark_04.png' });

  // Dark Mode - Module 01
  await servicesSection.getByRole('button', { name: /Booking engines/i }).click();
  await page.waitForTimeout(600);
  await servicesSection.screenshot({ path: 'C:/Users/VINEET VARDHAN/.gemini/antigravity/brain/3d41223e-6406-4b36-9beb-61a2227e279d/services_antislop_dark_01.png' });

  const desktopOverflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);

  const mobileContext = await browser.newContext({ viewport: { width: 375, height: 812 } });
  const mobilePage = await mobileContext.newPage();
  await mobilePage.goto('http://localhost:3000/#services', { waitUntil: 'networkidle' });
  await mobilePage.evaluate(() => document.documentElement.classList.add('dark'));
  await mobilePage.waitForTimeout(600);
  const mobileServices = mobilePage.locator('#services');
  await mobileServices.scrollIntoViewIfNeeded();
  await mobilePage.waitForTimeout(500);
  await mobileServices.screenshot({ path: 'C:/Users/VINEET VARDHAN/.gemini/antigravity/brain/3d41223e-6406-4b36-9beb-61a2227e279d/services_antislop_mobile_375.png' });
  const mobileOverflow = await mobilePage.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);

  await browser.close();
  console.log('Console errors:', consoleErrors.length);
  console.log('Desktop overflow:', desktopOverflow, 'Mobile overflow:', mobileOverflow);
  if (consoleErrors.length > 0) console.error(consoleErrors);
})();
