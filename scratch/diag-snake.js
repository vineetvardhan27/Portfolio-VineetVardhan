const { chromium } = require('C:/Users/VINEET VARDHAN/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright');

(async () => {
  const browser = await chromium.launch({ channel: 'msedge', headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://localhost:3000', { waitUntil: 'load', timeout: 60000 });
  const snakeCard = page.getByLabel(/Interactive snake simulation/i);
  await snakeCard.scrollIntoViewIfNeeded();

  // Sample exact pixel in cell (6,3) (initial head) and (7,3) over 1.5s
  const sample = async () => page.evaluate(() => {
    const c = document.querySelector('footer canvas');
    const ctx = c.getContext('2d');
    const px = (gx, gy) => {
      const x = Math.round(((gx + 0.5) / 22) * c.width);
      const y = Math.round(((gy + 0.5) / 7) * c.height);
      const d = ctx.getImageData(x, y, 1, 1).data;
      return `${d[0]},${d[1]},${d[2]},${d[3]}`;
    };
    const dotText = document.querySelector('span[title="Dots eaten"]')?.textContent?.trim();
    const pauseLabel = document.querySelector('[aria-label*="snake simulation"]')?.getAttribute('aria-label');
    return { c63: px(6, 3), c73: px(7, 3), c83: px(8, 3), dotText, pauseLabel, innerH: window.innerHeight };
  });

  const s0 = await sample();
  await page.waitForTimeout(1000);
  const s1 = await sample();
  await page.waitForTimeout(1500);
  const s2 = await sample();

  await browser.close();
  console.log(JSON.stringify({ s0, s1, s2 }, null, 2));
})();
