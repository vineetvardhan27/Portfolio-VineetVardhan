const { chromium } = require('C:/Users/VINEET VARDHAN/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright');

(async () => {
  const browser = await chromium.launch({ channel: 'msedge', headless: true });
  const artifactDir = 'C:/Users/VINEET VARDHAN/.gemini/antigravity/brain/3d41223e-6406-4b36-9beb-61a2227e279d';
  const baseUrl = `http://localhost:${process.env.VERIFY_PORT || '3099'}`;

  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();

  const consoleErrors = [];
  page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text()); });
  page.on('pageerror', (e) => consoleErrors.push(e.message));

  await page.goto(baseUrl, { waitUntil: 'load', timeout: 60000 });
  const footer = page.locator('footer');
  await footer.scrollIntoViewIfNeeded();
  await page.waitForTimeout(350);

  const builtWithCount = await footer.locator('text=/Built with/i').count();
  const nextjsCount = await footer.locator('text=/Next\\.js/i').count();
  const tailwindCount = await footer.locator('text=/Tailwind/i').count();
  const framerCount = await footer.locator('text=/Framer Motion/i').count();
  const footerBottomText = (await footer.locator('div.border-t').innerText()).trim();
  const desktopOverflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);

  await footer.screenshot({ path: `${artifactDir}/footer_clean_light_desktop.png` });

  // Mobile check
  const mCtx = await browser.newContext({ viewport: { width: 375, height: 812 } });
  await mCtx.addInitScript(() => localStorage.setItem('theme', 'dark'));
  const mp = await mCtx.newPage();
  await mp.goto(baseUrl, { waitUntil: 'load', timeout: 60000 });
  const mFooter = mp.locator('footer');
  await mFooter.scrollIntoViewIfNeeded();
  await mp.waitForTimeout(350);
  const mobileBuiltWithCount = await mFooter.locator('text=/Built with/i').count();
  const mobileOverflow = await mp.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
  await mFooter.screenshot({ path: `${artifactDir}/footer_clean_dark_mobile.png` });

  await browser.close();

  console.log(JSON.stringify({
    builtWithCount,
    nextjsCount,
    tailwindCount,
    framerCount,
    mobileBuiltWithCount,
    footerBottomText,
    desktopOverflow,
    mobileOverflow,
    consoleErrors,
  }, null, 2));
})();
