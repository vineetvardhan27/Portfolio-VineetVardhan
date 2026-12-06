const { chromium } = require('C:/Users/VINEET VARDHAN/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright');

(async () => {
  const browser = await chromium.launch({ channel: 'msedge', headless: true });
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();

  await page.goto('http://localhost:3000/#services', { waitUntil: 'networkidle' });
  const darkToggle = page.locator('button[title="Switch to Dark Theme"]').first();
  await darkToggle.click();
  await page.waitForTimeout(600);

  const servicesSection = page.locator('#services');
  await servicesSection.scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);

  // PMS in Dark Mode
  const pmsBtn = page.getByRole('button', { name: /Custom PMS/i });
  await pmsBtn.click();
  await page.waitForTimeout(700);

  await servicesSection.screenshot({ path: 'C:/Users/VINEET VARDHAN/.gemini/antigravity/brain/3d41223e-6406-4b36-9beb-61a2227e279d/services_anim_dark_pms_1440.png' });
  console.log('Saved services_anim_dark_pms_1440.png');

  await browser.close();
})();
