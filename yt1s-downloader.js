const { chromium } = require('playwright');

module.exports = async (YT_URL) => {
  const browser = await chromium.launch({
    headless: true,
    args: [
      '--disable-gpu',
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-web-security',
      '--disable-features=IsolateOrigins,site-per-process'
    ]
  });

  const page = await browser.newPage();
  await page.goto('https://yt1s.com.co/en135/', { waitUntil: 'networkidle' });
  await page.fill('input[placeholder="Search or paste Youtube link here"]', YT_URL);
  await page.click('button[type="submit"]');
  await page.waitForSelector('#mp4-tab');
  await page.click('#mp4-tab');
  await page.waitForSelector('button.download-btn');

  let downloadLink = null;
  page.on('response', async (response) => {
    if (response.url().includes('/video')) {
      try {
        const json = await response.json();
        if (json?.status === 'tunnel') downloadLink = json.url;
      } catch {}
    }
  });

  await page.click('button.download-btn');
  await page.waitForTimeout(6000);
  await browser.close();
  return downloadLink;
};
