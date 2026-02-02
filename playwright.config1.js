import { chromium, defineConfig, devices, expect } from '@playwright/test';
import { trace } from 'console';
import { permission } from 'process';

const config = ({
  testDir: './tests',
  // test will be retry to re-run 1 more time
  retries: 1,
  timeout: 40 * 1000,

  // test files will be trigger parallel
  // individual tests in the file will run in sequence

  // if i set workers to 1 - itmeans that all feature files will be run in 1 thread
  // by default it is 5
  workers: 1,

// if I need to run tests in 1 file in parallel mode - add test.desribe.configure({mode: 'parallel'})
//in example.spec.js file 

  expect: {
    timeout: 5000,
  },
  reporter: 'html',
  projects: [
    {
      name: 'safari execution',
      use: {
        screenshot: 'only-on-failure',
        trace: 'retain-on-failure',
        browserName: 'webkit',
        headless: true,
        // browser wil be opened in iphone resolution
        ...devices['iPhone 11'],
      }
    },
    {
      name: 'chrome execution',
      use: {
        screenshot: 'on',
        trace: 'on',
        browserName: 'chromium',
        headless: false,
        viewport: { width: 720, height: 720 },
        // if i need to ignore ssl error - like it require to click on advanced/allow 
        ignoreHttpsErrors: true,
        permissions: ['geolocation'],

        // video recording
        video: 'retain-on-failure'
      }
    },
  ]
});



module.exports = config;
