const { chromium } = require('C:/Users/VINEET VARDHAN/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright');

(async () => {
  const browser = await chromium.launch({ channel: 'msedge', headless: true });
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 960 } });
  const page = await ctx.newPage();

  const consoleErrors = [];
  page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text()); });
  page.on('pageerror', (e) => consoleErrors.push(e.message));

  await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  await page.waitForTimeout(800);

  const fontAudit = await page.evaluate(() => {
    const els = Array.from(document.querySelectorAll('body, body *'));
    const offenders = [];
    const seen = new Set();
    for (const el of els) {
      const style = getComputedStyle(el);
      const ff = style.fontFamily;
      if (!seen.has(ff)) seen.add(ff);
      if (ff && !ff.toLowerCase().includes('googlesansflex') && !ff.toLowerCase().includes('inherit')) {
        // Skip hidden sr-only/svg internal/non-text elements if needed, still log any real text nodes
        if (el.innerText && el.innerText.trim().length > 0 && style.display !== 'none') {
          offenders.push({ tag: el.tagName, className: String(el.className).slice(0, 60), fontFamily: ff });
        }
      }
    }
    return {
      uniqueFonts: Array.from(seen),
      nonGoogleSansCount: offenders.length,
      sampleOffenders: offenders.slice(0, 10),
    };
  });

  console.log('Font Audit:', JSON.stringify(fontAudit, null, 2));

  // Capture Light Mode Services & Hero to visually verify Google Sans typography everywhere
  const services = page.locator('#services');
  await services.scrollIntoViewIfNeeded();
  await page.waitForTimeout(900);
  await services.screenshot({ path: 'C:/Users/VINEET VARDHAN/.gemini/antigravity/brain/3d41223e-6406-4b36-9beb-61a2227e279d/google_sans_services_light.png' });

  const whyMe = page.locator('#why-me');
  await whyMe.scrollIntoViewIfNeeded();
  await page.waitForTimeout(700);
  await whyMe.screenshot({ path: 'C:/Users/VINEET VARDHAN/.gemini/antigravity/brain/3d41223e-6406-4b36-9beb-61a2227e279d/google_sans_whyme_light.png' });

  // Switch to Dark mode and capture Services
  const darkBtn = page.locator('button[title="Switch to Dark Theme"]').first();
  await darkBtn.click();
  await page.waitForTimeout(500);
  await services.scrollIntoViewIfNeeded();
  await page.waitForTimeout(800);
  await services.screenshot({ path: 'C:/Users/VINEET VARDHAN/.gemini/antigravity/brain/3d41223e-6406-4b36-9beb-61a2227e279d/google_sans_services_dark.png' });

  await browser.close();
  console.log('Console errors:', consoleErrors.length);
})();
