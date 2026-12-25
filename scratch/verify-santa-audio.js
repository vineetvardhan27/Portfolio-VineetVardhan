const { chromium } = require('C:/Users/VINEET VARDHAN/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright');

(async () => {
  const browser = await chromium.launch({ channel: 'msedge', headless: true });

  // Instrument AudioContext creation before page scripts run so we can strictly verify autoplay & cleanup
  const initAudioSpy = () => {
    window.__audioEvents = [];
    const OrigAudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!OrigAudioCtx) return;
    window.AudioContext = class SpyAudioContext extends OrigAudioCtx {
      constructor(...args) {
        super(...args);
        window.__audioEvents.push('created');
        const origClose = this.close.bind(this);
        this.close = (...cArgs) => {
          window.__audioEvents.push('closed');
          return origClose(...cArgs);
        };
        const origSuspend = this.suspend.bind(this);
        this.suspend = (...sArgs) => {
          window.__audioEvents.push('suspended');
          return origSuspend(...sArgs);
        };
      }
    };
  };

  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  await ctx.addInitScript(initAudioSpy);
  const page = await ctx.newPage();

  const consoleErrors = [];
  page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text()); });
  page.on('pageerror', (e) => consoleErrors.push(e.message));

  await page.goto('http://localhost:3000', { waitUntil: 'load', timeout: 60000 });
  const holidayBtn = page.getByRole('button', { name: /Disable Christmas and snow effect/i });
  await holidayBtn.waitFor({ state: 'visible', timeout: 25000 });

  // 1. Autoplay check: zero AudioContext created on initial load
  const audioEventsOnLoad = await page.evaluate(() => window.__audioEvents);

  // Wait for Santa initial fly-by (starts at ~1.4s, takes 9.2s -> ~4.8s is right across mid-sky!)
  await page.waitForTimeout(4800);
  await page.screenshot({ path: 'C:/Users/VINEET VARDHAN/.gemini/antigravity/brain/3d41223e-6406-4b36-9beb-61a2227e279d/santa_light_flight.png' });

  // 2. Switch to Dark Mode, trigger Replay sleigh, and unmute Christmas audio
  await page.locator('button[title="Switch to Dark Theme"]').first().click();
  await page.waitForTimeout(400);

  const audioBtn = page.getByRole('button', { name: /Unmute and play Christmas music/i });
  await audioBtn.click();
  await page.waitForTimeout(300);
  const audioPressedAfterUnmute = await page.getByRole('button', { name: /Mute Christmas music/i }).getAttribute('aria-pressed');

  // Test volume slider update (0.2 -> 0.35)
  const slider = page.getByLabel('Christmas music volume');
  const initialVol = await slider.inputValue();
  await slider.fill('0.35');
  await page.waitForTimeout(200);
  const updatedVolLabel = await page.locator('text=35%').count();

  // Trigger manual Replay sleigh and capture Santa mid-flight in Dark Mode
  await page.getByRole('button', { name: /Replay Santa sleigh animation/i }).click();
  await page.waitForTimeout(4200);
  await page.screenshot({ path: 'C:/Users/VINEET VARDHAN/.gemini/antigravity/brain/3d41223e-6406-4b36-9beb-61a2227e279d/santa_dark_flight.png' });

  const desktopOverflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);

  // 3. Toggle Holiday Mode OFF -> verify complete cleanup (canvas count = 0, AudioContext closed)
  await holidayBtn.click();
  await page.waitForTimeout(700);
  const canvasCountOff = await page.locator('canvas').count();
  const audioEventsAfterOff = await page.evaluate(() => window.__audioEvents);
  const subcontrolsOff = await page.getByRole('button', { name: /Replay Santa sleigh animation/i }).count();

  // Toggle Holiday Mode back ON -> verify AudioContext re-created & flight starts immediately
  await page.getByRole('button', { name: /Enable Christmas and snow effect/i }).click();
  await page.waitForTimeout(500);
  const audioPressedAfterReEnable = await page.getByRole('button', { name: /Mute Christmas music/i }).getAttribute('aria-pressed');
  const canvasCountReOn = await page.locator('canvas').count();

  // 4. Reduced Motion fallback check
  const rmCtx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const rmPage = await rmCtx.newPage();
  await rmPage.goto('http://localhost:3000', { waitUntil: 'load', timeout: 60000 });
  await rmPage.getByRole('button', { name: /Disable Christmas and snow effect/i }).waitFor({ state: 'visible', timeout: 25000 });
  await rmPage.waitForTimeout(600);
  const staticBadgeVisible = await rmPage.locator('text=Festive static').isVisible();
  const rmCanvasCount = await rmPage.locator('canvas').count();

  // 5. Mobile 375px dark mode mid-flight check
  const mCtx = await browser.newContext({ viewport: { width: 375, height: 812 } });
  await mCtx.addInitScript(() => localStorage.setItem('theme', 'dark'));
  const mp = await mCtx.newPage();
  await mp.goto('http://localhost:3000', { waitUntil: 'load', timeout: 60000 });
  await mp.getByRole('button', { name: /Disable Christmas and snow effect/i }).waitFor({ state: 'visible', timeout: 25000 });
  await mp.getByRole('button', { name: /Replay Santa sleigh animation/i }).click();
  await mp.waitForTimeout(4200);
  const mobileOverflow = await mp.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
  await mp.screenshot({ path: 'C:/Users/VINEET VARDHAN/.gemini/antigravity/brain/3d41223e-6406-4b36-9beb-61a2227e279d/santa_mobile_375.png' });

  await browser.close();

  console.log(JSON.stringify({
    audioEventsOnLoad,
    initialVol,
    updatedVolLabel,
    audioPressedAfterUnmute,
    audioEventsAfterOff,
    canvasCountOff,
    subcontrolsOff,
    audioPressedAfterReEnable,
    canvasCountReOn,
    staticBadgeVisible,
    rmCanvasCount,
    desktopOverflow,
    mobileOverflow,
    consoleErrors,
  }, null, 2));
})();
