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
  const h1 = page.locator('h1');
  await h1.waitFor({ state: 'visible', timeout: 25000 });
  await page.waitForTimeout(700); // Allow hero staggered entrance animations to complete

  const h1MetricsDesktop = await h1.evaluate((el) => {
    const spans = Array.from(el.querySelectorAll(':scope > span'));
    return {
      text: el.innerText,
      spanLineCounts: spans.map((s) => {
        const range = document.createRange();
        range.selectNodeContents(s);
        const rects = Array.from(range.getClientRects()).filter((r) => r.width > 0);
        const uniqueTops = new Set(rects.map((r) => Math.round(r.top)));
        return uniqueTops.size;
      }),
      fontSize: getComputedStyle(el).fontSize,
    };
  });

  const desktopOverflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
  await page.screenshot({ path: `${artifactDir}/hero_unslop_light_desktop.png` });

  // Switch to Dark Mode
  await page.locator('button[title="Switch to Dark Theme"]').first().click();
  await page.waitForTimeout(450);
  await page.screenshot({ path: `${artifactDir}/hero_unslop_dark_desktop.png` });

  // Mobile 375x812 Dark Mode
  const mCtx = await browser.newContext({ viewport: { width: 375, height: 812 } });
  await mCtx.addInitScript(() => localStorage.setItem('theme', 'dark'));
  const mp = await mCtx.newPage();
  await mp.goto(baseUrl, { waitUntil: 'load', timeout: 60000 });
  await mp.locator('h1').waitFor({ state: 'visible', timeout: 25000 });
  await mp.waitForTimeout(700);
  const mobileOverflow = await mp.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
  await mp.screenshot({ path: `${artifactDir}/hero_unslop_dark_mobile.png`, fullPage: false });

  // Reduced Motion check
  const rmCtx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const rmp = await rmCtx.newPage();
  await rmp.goto(baseUrl, { waitUntil: 'load', timeout: 60000 });
  await rmp.locator('h1').waitFor({ state: 'visible', timeout: 25000 });
  await rmp.waitForTimeout(100);
  const rmH1Opacity = await rmp.locator('h1 > span').first().evaluate((el) => getComputedStyle(el).opacity);

  await browser.close();

  console.log(JSON.stringify({
    h1MetricsDesktop,
    desktopOverflow,
    mobileOverflow,
    rmH1Opacity,
    consoleErrors,
  }, null, 2));
})();
