const { chromium } = require('C:/Users/VINEET VARDHAN/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright');

(async () => {
  const browser = await chromium.launch({ channel: 'msedge', headless: true });
  const artifactDir = 'C:/Users/VINEET VARDHAN/.gemini/antigravity/brain/3d41223e-6406-4b36-9beb-61a2227e279d';
  const baseUrl = `http://localhost:${process.env.VERIFY_PORT || '3000'}`;

  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();

  const consoleErrors = [];
  page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text()); });
  page.on('pageerror', (e) => consoleErrors.push(e.message));

  await page.goto(baseUrl, { waitUntil: 'load', timeout: 60000 });
  const snakeCard = page.getByLabel(/Interactive snake simulation/i);
  await snakeCard.scrollIntoViewIfNeeded();
  await snakeCard.waitFor({ state: 'visible', timeout: 25000 });

  // Wait long enough for autonomous random snake to find & eat >= 1 dot (initial dot is ~9 steps * 145ms = 1.3s + random wander)
  let dotsAfterWait = 0;
  for (let i = 0; i < 16; i++) {
    await page.waitForTimeout(500);
    const val = parseInt((await snakeCard.locator('span[title="Dots eaten"]').innerText()).replace(/\D/g, ''), 10) || 0;
    if (val >= 1) {
      dotsAfterWait = val;
      break;
    }
  }

  await page.locator('footer').screenshot({ path: `${artifactDir}/footer_snake_light_desktop.png` });
  await snakeCard.screenshot({ path: `${artifactDir}/footer_snake_card_light.png` });

  // Test Pause / Resume / Reset & Dark Mode
  const pauseBtn = snakeCard.getByRole('button', { name: /Pause snake simulation/i });
  await pauseBtn.click();
  const pausedLabelVisible = await snakeCard.getByRole('button', { name: /Resume snake simulation/i }).count();

  const resetBtn = snakeCard.getByRole('button', { name: /Reset snake simulation/i });
  await resetBtn.click();
  await page.waitForTimeout(150);
  const dotsAfterReset = parseInt((await snakeCard.locator('span[title="Dots eaten"]').innerText()).replace(/\D/g, ''), 10) || 0;

  // Test clicking canvas drops dot and lets snake move cleanly
  const canvasBox = await snakeCard.locator('canvas').boundingBox();
  if (canvasBox) {
    await page.mouse.click(canvasBox.x + canvasBox.width * 0.65, canvasBox.y + canvasBox.height * 0.5);
  }
  await page.waitForTimeout(400);

  // Switch to Dark Mode and capture screenshot
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(200);
  await page.locator('button[title="Switch to Dark Theme"]').first().click();
  await page.waitForTimeout(300);
  await snakeCard.scrollIntoViewIfNeeded();
  await page.waitForTimeout(700);
  await page.locator('footer').screenshot({ path: `${artifactDir}/footer_snake_dark_desktop.png` });
  await snakeCard.screenshot({ path: `${artifactDir}/footer_snake_card_dark.png` });

  const desktopOverflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);

  // Mobile 375x812 check
  const mCtx = await browser.newContext({ viewport: { width: 375, height: 812 } });
  await mCtx.addInitScript(() => localStorage.setItem('theme', 'dark'));
  const mp = await mCtx.newPage();
  await mp.goto(baseUrl, { waitUntil: 'load', timeout: 60000 });
  const mSnake = mp.getByLabel(/Interactive snake simulation/i);
  await mSnake.waitFor({ state: 'visible', timeout: 25000 });
  await mSnake.scrollIntoViewIfNeeded();
  await mp.waitForTimeout(700);
  const mobileOverflow = await mp.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
  await mSnake.screenshot({ path: `${artifactDir}/footer_snake_mobile_375.png` });

  // Reduced motion check: Pause button hidden & static render works without errors
  const rmCtx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const rmp = await rmCtx.newPage();
  await rmp.goto(baseUrl, { waitUntil: 'load', timeout: 60000 });
  const rmSnake = rmp.getByLabel(/Interactive snake simulation/i);
  await rmSnake.waitFor({ state: 'visible', timeout: 25000 });
  await rmSnake.scrollIntoViewIfNeeded();
  await rmp.waitForTimeout(400);
  const rmPauseBtnCount = await rmSnake.getByRole('button', { name: /Pause snake simulation/i }).count();

  await browser.close();

  console.log(JSON.stringify({
    dotsAfterWait,
    pausedLabelVisible,
    dotsAfterReset,
    desktopOverflow,
    mobileOverflow,
    rmPauseBtnCount,
    consoleErrors,
  }, null, 2));
})();
