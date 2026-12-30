const { chromium } = require('C:/Users/VINEET VARDHAN/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright');

(async () => {
  const browser = await chromium.launch({ channel: 'msedge', headless: true });
  const artifactDir = 'C:/Users/VINEET VARDHAN/.gemini/antigravity/brain/3d41223e-6406-4b36-9beb-61a2227e279d';

  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();

  const consoleErrors = [];
  page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text()); });
  page.on('pageerror', (e) => consoleErrors.push(e.message));

  const baseUrl = `http://localhost:${process.env.VERIFY_PORT || '3000'}`;
  await page.goto(baseUrl, { waitUntil: 'load', timeout: 60000 });
  const brandLink = page.getByRole('link', { name: 'Vineet Vardhan - Home' });
  await brandLink.waitFor({ state: 'visible', timeout: 25000 });
  await page.waitForTimeout(500);

  const navBox = await page.locator('header > div').first().boundingBox();
  const avatarBoxDesktop = await brandLink.locator('div').first().boundingBox();
  const desktopOverflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);

  await page.screenshot({ path: `${artifactDir}/avatar_fix_light_desktop.png` });
  await page.screenshot({
    path: `${artifactDir}/avatar_fix_light_zoom.png`,
    clip: { x: 80, y: 0, width: 320, height: 95 },
  });

  // Check Footer avatar too
  const footerAvatar = page.locator('footer img[src="/avatar.png"]');
  await footerAvatar.scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  const avatarBoxFooter = await footerAvatar.boundingBox();

  // Switch back to top and dark mode
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(200);
  await page.locator('button[title="Switch to Dark Theme"]').first().click();
  await page.waitForTimeout(350);
  await page.screenshot({
    path: `${artifactDir}/avatar_fix_dark_zoom.png`,
    clip: { x: 80, y: 0, width: 320, height: 95 },
  });

  // Mobile 375px check
  const mCtx = await browser.newContext({ viewport: { width: 375, height: 812 } });
  await mCtx.addInitScript(() => localStorage.setItem('theme', 'light'));
  const mp = await mCtx.newPage();
  await mp.goto(baseUrl, { waitUntil: 'load', timeout: 60000 });
  const mBrand = mp.getByRole('link', { name: 'Vineet Vardhan - Home' });
  await mBrand.waitFor({ state: 'visible', timeout: 25000 });
  await mp.waitForTimeout(400);
  const avatarBoxMobile = await mBrand.locator('div').first().boundingBox();
  const mobileOverflow = await mp.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
  await mp.screenshot({
    path: `${artifactDir}/avatar_fix_mobile_375.png`,
    clip: { x: 0, y: 0, width: 375, height: 130 },
  });

  await browser.close();

  console.log(JSON.stringify({
    navPillHeightDesktop: navBox?.height,
    avatarBoxDesktop,
    avatarBoxFooter,
    avatarBoxMobile,
    desktopOverflow,
    mobileOverflow,
    consoleErrors,
  }, null, 2));
})();
