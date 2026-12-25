const { defineConfig, devices } = require("@playwright/test");

module.exports = defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  reporter: [["list"], ["html", { outputFolder: "playwright-report", open: "never" }]],
  use: { baseURL: "http://127.0.0.1:5173", trace: "retain-on-failure", screenshot: "only-on-failure" },
  projects: [
    { name: "chromium-desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1366, height: 768 } } },
    { name: "chromium-tablet", use: { ...devices["iPad (gen 7)"], defaultBrowserType: "chromium" } },
    { name: "chromium-mobile", use: { ...devices["iPhone 13"], defaultBrowserType: "chromium" } },
    { name: "firefox-desktop", use: { ...devices["Desktop Firefox"], viewport: { width: 1366, height: 768 } } },
    { name: "firefox-tablet", use: { ...devices["iPad (gen 7)"], defaultBrowserType: "firefox" } },
    { name: "firefox-mobile", use: { ...devices["iPhone 13"], defaultBrowserType: "firefox" } },
    { name: "webkit-desktop", use: { ...devices["Desktop Safari"], viewport: { width: 1366, height: 768 } } },
    { name: "webkit-tablet", use: { ...devices["iPad (gen 7)"], defaultBrowserType: "webkit" } },
    { name: "webkit-mobile", use: { ...devices["iPhone 13"], defaultBrowserType: "webkit" } }
  ],
  webServer: { command: "npm run start", url: "http://127.0.0.1:5173", reuseExistingServer: !process.env.CI }
});