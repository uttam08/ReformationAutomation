// @ts-check
const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: 1,
  reporter: 'html',
  timeout: 1200000, // 20 minutes per test
  expect : {timeout : 5000},
  //grep:/@sanity/,
  //grepInvert: /@reg/,
  use: {
    baseURL: 'https://www.thereformation.com',
    trace: 'on-first-retry',
    launchOptions: {
      args: ['--start-maximized'],
      //slowMo: 50,
    },
  },

  projects: [
    {
      name: 'ChromeBrowser',
      use: { 
        browserName:"chromium",
        screenshot: "on",
        video: "retain-on-failure",
        headless: false,
        trace: "retain-on-failure",
        ignoreHTTPSErrors: true,
        permissions: ['geolocation']
       },
    },

    {
      name: 'FirefoxBrowser',
      use: {
          browserName: 'firefox'
      }
    },

    {
      name: 'iPhone 11',
      use: { 
        ...devices['iPhone 11'],
        viewport:{width:720, height:720},
        fullyParallel: true
      
      },
    },

    {
      name: 'WebkitBrowser',
      use: { ...devices['Desktop Safari'] },
    }
  ],
});

