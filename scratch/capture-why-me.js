const { chromium } = require('C:/Users/VINEET VARDHAN/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright');

(async () => {
  const browser = await chromium.launch({ channel: 'msedge', headless: true });
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();

  console.log('Navigating to http://localhost:3000/#why-me ...');
  await page.goto('http://localhost:3000/#why-me', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);

  const section = page.locator('#why-me');
  await section.scrollIntoViewIfNeeded();
  await page.waitForTimeout(800);

  // Capture Default Light Mode
  await section.screenshot({ path: 'C:/Users/VINEET VARDHAN/.gemini/antigravity/brain/3d41223e-6406-4b36-9beb-61a2227e279d/whyme_anim_direct_1440.png' });
  console.log('Saved whyme_anim_direct_1440.png');

  // Click Traditional Agency toggle
  const agencyBtn = section.getByRole('button', { name: /Traditional Agency/i });
  await agencyBtn.click();
  await page.waitForTimeout(600);

  await section.screenshot({ path: 'C:/Users/VINEET VARDHAN/.gemini/antigravity/brain/3d41223e-6406-4b36-9beb-61a2227e279d/whyme_anim_agency_1440.png' });
  console.log('Saved whyme_anim_agency_1440.png');

  // Toggle Dark Mode
  const darkToggle = page.locator('button[title="Switch to Dark Theme"]').first();
  await darkToggle.click();
  await page.waitForTimeout(600);

  await section.screenshot({ path: 'C:/Users/VINEET VARDHAN/.gemini/antigravity/brain/3d41223e-6406-4b36-9beb-61a2227e279d/whyme_anim_dark_agency_1440.png' });
  console.log('Saved whyme_anim_dark_agency_1440.png');

  // Switch back to Direct in dark mode
  const soloBtn = section.getByRole('button', { name: /Solo Engineer/i });
  await soloBtn.click();
  await page.waitForTimeout(600);

  await section.screenshot({ path: 'C:/Users/VINEET VARDHAN/.gemini/antigravity/brain/3d41223e-6406-4b36-9beb-61a2227e279d/whyme_anim_dark_direct_1440.png' });
  console.log('Saved whyme_anim_dark_direct_1440.png');

  // Mobile screenshot with classList.add('dark')
  const mobileContext = await browser.newContext({ viewport: { width: 375, height: 812 } });
  const mobilePage = await mobileContext.newPage();
  await mobilePage.goto('http://localhost:3000/#why-me', { waitUntil: 'networkidle' });
  await mobilePage.evaluate(() => document.documentElement.classList.add('dark'));
  await mobilePage.waitForTimeout(600);
  const mobileSection = mobilePage.locator('#why-me');
  await mobileSection.scrollIntoViewIfNeeded();
  await mobilePage.waitForTimeout(600);
  await mobileSection.screenshot({ path: 'C:/Users/VINEET VARDHAN/.gemini/antigravity/brain/3d41223e-6406-4b36-9beb-61a2227e279d/whyme_anim_mobile_375.png' });
  console.log('Saved whyme_anim_mobile_375.png');

  await browser.close();
  console.log('All Why-Me screenshots captured successfully.');
})();
