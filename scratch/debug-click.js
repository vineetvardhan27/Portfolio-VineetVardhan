const { chromium } = require('C:/Users/VINEET VARDHAN/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright');
(async () => {
  const browser = await chromium.launch({ channel: 'msedge', headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 960 } });
  await page.goto('http://localhost:3000/#services', { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);
  const s = page.locator('#services');
  await s.getByRole('button', { name: 'Valley Villa' }).click();
  await page.waitForTimeout(300);
  await s.getByRole('button', { name: /Custom PMS/i }).click();
  await page.waitForTimeout(800);
  const leftRail = await page.evaluate(() => {
    const btns = Array.from(document.querySelectorAll('#services button')).slice(0, 4);
    return btns.map(b => ({
      text: b.innerText.replace(/\s+/g, ' ').slice(0, 30),
      childCount: b.children.length,
      htmlSnippet: b.innerHTML.includes('w-[3px]')
    }));
  });
  console.log('Left rail after Villa + PMS:', leftRail);
  console.log('Right panel H3:', await s.locator('h3').allInnerTexts());
  await browser.close();
})();
