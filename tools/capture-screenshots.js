// Captures real screenshots of the two portfolio sites into assets/projects/.
// Run once on your PC (needs Node.js):
//   npm i -D playwright && npx playwright install chromium && node tools/capture-screenshots.js
const { chromium } = require('playwright');
const sites = [
  ['vital-clinic', 'https://vitalclinic-ks.com/'],
  ['rr-netzmontage', 'https://rr-netzmontage.de/']
];
(async () => {
  const browser = await chromium.launch();
  for (const [name, url] of sites) {
    const page = await browser.newPage({ viewport: { width: 1600, height: 1000 }, deviceScaleFactor: 1.5 });
    await page.goto(url, { waitUntil: 'networkidle' });
    await page.waitForTimeout(1500); // let hero animations settle
    await page.screenshot({ path: `assets/projects/${name}.jpg`, type: 'jpeg', quality: 88 });
    console.log('saved assets/projects/' + name + '.jpg');
  }
  await browser.close();
})();
