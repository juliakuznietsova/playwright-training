import { chromium, defineConfig, devices, expect } from '@playwright/test';
import { trace } from 'console';

const config = ({
  testDir: './tests',
  timeout: 40 * 1000,
  expect: {
    timeout: 5000,
  },
  reporter: 'html',
  use: {
    // screenshot: 'on',
    screenshot: 'only-on-failure',

    // generate traces for all tests
    trace: 'on',

    // generate traces only for failed tests
    trace: 'retain-on-failure',

    browserName: 'chromium',
    // browserName: 'firefox',
    // safari
    // browserName: 'webkit',
    headless: false
  },

});

module.exports = config;
