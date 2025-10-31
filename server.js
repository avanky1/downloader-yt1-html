// // yt1s-downloader.js
// const { chromium } = require('playwright');

// (async () => {
//   const browser = await chromium.launch({
//     headless: true,
//     args: [
//       '--disable-gpu',
//       '--no-sandbox',
//       '--disable-setuid-sandbox',
//       '--disable-web-security',
//       '--disable-features=IsolateOrigins,site-per-process'
//     ]
//   });

//   const page = await browser.newPage();

//   console.log('➡️ Opening yt1s.com.co...');
//   await page.goto('https://yt1s.com.co/en135/', { waitUntil: 'networkidle' });

//   const YT_URL = 'https://youtu.be/LYe1my0KkPo?si=XkfX_0yO9iSCL8I0';
//   await page.fill('input[placeholder="Search or paste Youtube link here"]', YT_URL);
//   console.log('✅ URL inserted');

//   await page.click('button[type="submit"]');
//   console.log('🖱️ Clicked “Convert”');

//   // Wait for MP4 tab to appear
//   console.log('⏳ Waiting for conversion results...');
//   await page.waitForSelector('#mp4-tab', { timeout: 30000 });

//   // Click MP4 tab
//   await page.click('#mp4-tab');
//   console.log('✅ Switched to MP4 tab');

//   // Wait for download button
//   await page.waitForSelector('button.download-btn', { timeout: 20000 });

//   // Intercept the /video API call to get direct URL
//   let downloadLink = null;
//   page.on('response', async (response) => {
//     if (response.url().includes('/video')) {
//       try {
//         const json = await response.json();
//         if (json?.status === 'tunnel' && json?.url) {
//           downloadLink = json.url;
//           console.log('\n🎉 Direct Download Link:\n' + downloadLink + '\n');
//         }
//       } catch (err) {
//         // Silent fail on parse error
//       }
//     }
//   });

//   console.log('🖱️ Clicking Download button...');
//   await page.click('button.download-btn');

//   // Wait for API response
//   await page.waitForTimeout(6000);

//   if (!downloadLink) {
//     console.log('❌ Failed to capture download link. The site may have changed.');
//   }

//   // Keep browser open for inspection
//   // await browser.close();
// })();













const express = require("express");
const convert = require("./yt1s-downloader"); // your Playwright script
const app = express();

app.use(express.json());
app.use(express.static(".")); // serve index.html

app.post("/run", async (req, res) => {
  const YT_URL = req.body.url;
  if (!YT_URL) return res.json({ link: null });

  try {
    const link = await convert(YT_URL);
    res.json({ link });
  } catch (err) {
    console.error(err);
    res.json({ link: null });
  }
});

app.listen(3000, () => console.log(" Open http://localhost:3000"));
