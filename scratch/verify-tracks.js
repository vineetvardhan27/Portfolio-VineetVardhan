const { chromium } = require('C:/Users/VINEET VARDHAN/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright');

(async () => {
  const browser = await chromium.launch({ channel: 'msedge', headless: true });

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

  const artifactDir = 'C:/Users/VINEET VARDHAN/.gemini/antigravity/brain/3d41223e-6406-4b36-9beb-61a2227e279d';

  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  await ctx.addInitScript(initAudioSpy);
  const page = await ctx.newPage();

  const consoleErrors = [];
  page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text()); });
  page.on('pageerror', (e) => consoleErrors.push(e.message));

  await page.goto('http://localhost:3000', { waitUntil: 'load', timeout: 60000 });
  const holidayBtn = page.getByRole('button', { name: /Disable Christmas and snow effect/i });
  await holidayBtn.waitFor({ state: 'visible', timeout: 25000 });
  await page.waitForTimeout(400);

  // 1. Strict autoplay check
  const audioEventsOnLoad = await page.evaluate(() => window.__audioEvents);

  // 2. Verify default track label is "Winter Synth"
  const trackBtn = () => page.getByRole('button', { name: /Switch holiday song/i });
  const initialTrackLabel = (await trackBtn().innerText()).trim();

  // Capture desktop light mode (unmuted? first capture initial resting state, then active track)
  await page.screenshot({ path: `${artifactDir}/tracks_light_desktop.png` });

  // 3. Cycle through all 4 tracks directly via track switcher click
  const trackCycle = [];
  const savedTracks = [];
  for (let i = 0; i < 4; i++) {
    await trackBtn().click();
    await page.waitForTimeout(220);
    trackCycle.push((await trackBtn().innerText()).trim());
    savedTracks.push(await page.evaluate(() => localStorage.getItem('christmas-audio-track')));
  }

  // Clicking the track switcher must have started AudioContext & unmuted
  const audioPressedAfterTrackClick = await page.getByRole('button', { name: /Mute Christmas music/i }).getAttribute('aria-pressed');

  // Test volume slider -> 0 -> click track switcher -> restores volume to 20% and persists
  const slider = page.getByLabel('Christmas music volume');
  await slider.fill('0');
  await page.waitForTimeout(150);
  await trackBtn().click();
  await page.waitForTimeout(250);
  const restoredVolAfterZero = await slider.inputValue();
  const savedVolAfterZero = await page.evaluate(() => localStorage.getItem('christmas-audio-volume'));
  const trackAfterRestore = (await trackBtn().innerText()).trim();

  // Switch to dark mode and capture desktop dark mode with active audio & controls
  await page.locator('button[title="Switch to Dark Theme"]').first().click();
  await page.waitForTimeout(400);
  await page.screenshot({ path: `${artifactDir}/tracks_dark_desktop.png` });

  // Crop bottom-right controls closely (desktop dark)
  const subPillBox = await page.locator('.fixed.bottom-4.right-4').boundingBox();
  if (subPillBox) {
    const pad = 20;
    await page.screenshot({
      path: `${artifactDir}/tracks_controls_zoom_dark.png`,
      clip: {
        x: Math.max(0, subPillBox.x - pad),
        y: Math.max(0, subPillBox.y - pad),
        width: Math.min(1440 - Math.max(0, subPillBox.x - pad), subPillBox.width + pad * 2),
        height: Math.min(900 - Math.max(0, subPillBox.y - pad), subPillBox.height + pad * 2),
      },
    });
  }

  const desktopOverflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);

  // 4. Toggle Holiday Mode OFF -> verify complete cleanup
  await holidayBtn.click();
  await page.waitForTimeout(600);
  const canvasCountOff = await page.locator('canvas').count();
  const audioEventsAfterOff = await page.evaluate(() => window.__audioEvents);
  const subcontrolsOff = await page.getByRole('button', { name: /Switch holiday song/i }).count();

  // Toggle back ON -> verify AudioContext re-created and remembers saved track
  await page.getByRole('button', { name: /Enable Christmas and snow effect/i }).click();
  await page.waitForTimeout(400);
  const trackAfterReOn = (await trackBtn().innerText()).trim();
  const audioPressedAfterReOn = await page.getByRole('button', { name: /Mute Christmas music/i }).getAttribute('aria-pressed');

  // 5. Reduced motion fallback check
  const rmCtx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const rmPage = await rmCtx.newPage();
  await rmPage.goto('http://localhost:3000', { waitUntil: 'load', timeout: 60000 });
  await rmPage.getByRole('button', { name: /Disable Christmas and snow effect/i }).waitFor({ state: 'visible', timeout: 25000 });
  await rmPage.waitForTimeout(400);
  const staticBadgeVisible = await rmPage.locator('text=Festive static').isVisible();
  const rmCanvasCount = await rmPage.locator('canvas').count();
  await rmPage.getByRole('button', { name: /Switch holiday song/i }).click();
  await rmPage.waitForTimeout(250);
  const rmTrackAfterClick = (await rmPage.getByRole('button', { name: /Switch holiday song/i }).innerText()).trim();
  const rmAudioPressed = await rmPage.getByRole('button', { name: /Mute Christmas music/i }).getAttribute('aria-pressed');

  // 6. Mobile 375x812 dark mode check
  const mCtx = await browser.newContext({ viewport: { width: 375, height: 812 } });
  await mCtx.addInitScript(() => localStorage.setItem('theme', 'dark'));
  const mp = await mCtx.newPage();
  await mp.goto('http://localhost:3000', { waitUntil: 'load', timeout: 60000 });
  await mp.getByRole('button', { name: /Disable Christmas and snow effect/i }).waitFor({ state: 'visible', timeout: 25000 });
  await mp.waitForTimeout(400);
  const mobileOverflow = await mp.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
  await mp.screenshot({ path: `${artifactDir}/tracks_mobile_375_dark.png` });

  // Mobile 375x812 light mode check
  const mlCtx = await browser.newContext({ viewport: { width: 375, height: 812 } });
  await mlCtx.addInitScript(() => localStorage.setItem('theme', 'light'));
  const mlp = await mlCtx.newPage();
  await mlp.goto('http://localhost:3000', { waitUntil: 'load', timeout: 60000 });
  await mlp.getByRole('button', { name: /Disable Christmas and snow effect/i }).waitFor({ state: 'visible', timeout: 25000 });
  await mlp.waitForTimeout(400);
  await mlp.screenshot({ path: `${artifactDir}/tracks_mobile_375_light.png` });

  // Also capture mobile with longest track label ("Jingle Bells") to test wrapping worst-case
  await mlp.getByRole('button', { name: /Switch holiday song/i }).click();
  await mlp.waitForTimeout(150);
  await mlp.getByRole('button', { name: /Switch holiday song/i }).click();
  await mlp.waitForTimeout(150);
  await mlp.getByRole('button', { name: /Switch holiday song/i }).click();
  await mlp.waitForTimeout(250);
  const mobileLongestTrack = (await mlp.getByRole('button', { name: /Switch holiday song/i }).innerText()).trim();
  const mobileLongestOverflow = await mlp.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
  const mPillBox = await mlp.locator('.fixed.bottom-4.right-4').boundingBox();
  if (mPillBox) {
    await mlp.screenshot({
      path: `${artifactDir}/tracks_mobile_zoom_light.png`,
      clip: {
        x: 0,
        y: Math.max(0, mPillBox.y - 20),
        width: 375,
        height: Math.min(812 - Math.max(0, mPillBox.y - 20), mPillBox.height + 36),
      },
    });
  }

  await browser.close();

  console.log(JSON.stringify({
    audioEventsOnLoad,
    initialTrackLabel,
    trackCycle,
    savedTracks,
    audioPressedAfterTrackClick,
    restoredVolAfterZero,
    savedVolAfterZero,
    trackAfterRestore,
    desktopOverflow,
    canvasCountOff,
    audioEventsAfterOff,
    subcontrolsOff,
    trackAfterReOn,
    audioPressedAfterReOn,
    staticBadgeVisible,
    rmCanvasCount,
    rmTrackAfterClick,
    rmAudioPressed,
    mobileOverflow,
    mobileLongestTrack,
    mobileLongestOverflow,
    consoleErrors,
  }, null, 2));
})();
