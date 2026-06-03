const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const BASE_URL = 'http://localhost:3000/smart-building';
const OUTPUT_DIR = path.resolve(__dirname, 'public/slides-captures');

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 }
  });
  const page = await context.newPage();

  const views = [
    { view: 'dashboard', file: '01-dashboard.png' },
    { view: 'building', file: '02-building-view.png' },
    { view: 'signals', file: '03-signals.png' },
    { view: 'flow', file: '04-signal-flow.png' },
    { view: 'energy', file: '05-energy.png' }
  ];

  for (const item of views) {
    console.log(`Capturing: ${item.view}...`);
    await page.goto(`${BASE_URL}?view=${item.view}`, { waitUntil: 'networkidle', timeout: 60000 });
    await delay(3000);
    await page.screenshot({ path: path.join(OUTPUT_DIR, item.file), fullPage: true });
    console.log(`Saved: ${item.file}`);
  }

  await browser.close();
  console.log('All captures done! Files in:', OUTPUT_DIR);
})();
