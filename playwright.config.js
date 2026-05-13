// @ts-check
import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({

  testDir: './tests',
  timeout: 40 * 1000, //aplicable to everystep
  expect: {
    timeout: 5000 //aplicable to expect function assertions
  },

  reporter: 'html',

  use: {
    browserName: 'chromium',
    headless: false

  },

});