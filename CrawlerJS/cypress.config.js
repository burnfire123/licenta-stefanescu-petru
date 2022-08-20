import { defineConfig } from 'cypress';

export default defineConfig({
  e2e: {
    baseUrl: 'http://google.ro/',
    supportFile: false,
    video: false,
    screenshotOnRunFailure: false
  }
})