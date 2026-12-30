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
  await page.locator('h1').waitFor({ state: 'visible', timeout: 25000 });
  await page.waitForTimeout(600);

  // Check for any remaining 01 · / 02 · / ... / 07 · section markers or standalone 01..04 badges on homepage
  const eyebrowMatches = await page.evaluate(() => {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const hits = [];
    let node;
    while ((node = walker.nextNode())) {
      const txt = (node.nodeValue || '').trim();
      if (/^0[1-9]\s*·/.test(txt) || /^Stage\s+0[1-9]$/.test(txt) || /^Phase\s+0[1-9]\s*·/.test(txt) || /^0[1-9]$/.test(txt)) {
        hits.push(txt);
      }
    }
    return hits;
  });

  await page.screenshot({ path: `${artifactDir}/no_numbers_hero_light.png` });

  // Scroll to Services section and screenshot
  await page.locator('#services h2').scrollIntoViewIfNeeded();
  await page.waitForTimeout(450);
  await page.screenshot({ path: `${artifactDir}/no_numbers_services_light.png` });

  // Scroll to Why Work With Me section and screenshot
  await page.locator('#why-me h2').scrollIntoViewIfNeeded();
  await page.waitForTimeout(450);
  await page.screenshot({ path: `${artifactDir}/no_numbers_whyme_light.png` });

  // Scroll to Pricing header and screenshot
  await page.locator('#pricing h2').scrollIntoViewIfNeeded();
  await page.waitForTimeout(450);
  await page.screenshot({ path: `${artifactDir}/no_numbers_pricing_light.png` });

  const desktopOverflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);

  // Also verify case study page
  await page.goto(`${baseUrl}/work/hotel-greenery-view`, { waitUntil: 'load', timeout: 60000 });
  await page.locator('h1').waitFor({ state: 'visible', timeout: 25000 });
  await page.waitForTimeout(300);
  const caseStudyPhaseMatches = await page.locator('text=/Phase 0[1-9]/i').count();

  await browser.close();

  console.log(JSON.stringify({
    eyebrowMatches,
    caseStudyPhaseMatches,
    desktopOverflow,
    consoleErrors,
  }, null, 2));
})();
