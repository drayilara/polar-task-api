const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({
    viewport: { width: 1920, height: 1080 }
  });

  try {
    // Navigate to the page
    console.log('Navigating to http://localhost:3002...');
    await page.goto('http://localhost:3002', { waitUntil: 'networkidle' });

    // Wait for the page to fully render
    await page.waitForTimeout(2000);

    // Take full hero section screenshot
    console.log('Taking full hero section screenshot...');
    const heroSection = await page.locator('main').first();
    await heroSection.screenshot({ path: 'hero-full-screenshot.png' });

    // Take close-up of browser mockup (looking for elements with browser-like styling)
    console.log('Taking browser mockup close-up...');
    // Try to find the browser mockup - it's likely an image or a div with specific styling
    const browserMockup = await page.locator('img').first();
    if (await browserMockup.count() > 0) {
      await browserMockup.screenshot({ path: 'browser-mockup-closeup.png' });
    }

    // Also take a full page screenshot for context
    console.log('Taking full page screenshot...');
    await page.screenshot({ path: 'full-page-screenshot.png', fullPage: true });

    console.log('Screenshots saved successfully!');
  } catch (error) {
    console.error('Error:', error);
  } finally {
    await browser.close();
  }
})();
