import { defineConfig } from "@playwright/test";
const baseURL = "http://127.0.0.1:3131";
export default defineConfig({
  testDir: "tests/e2e",
  use: { baseURL, channel: process.env.PLAYWRIGHT_CHANNEL || "chrome" },
  webServer: {
    command: "npm start -- --hostname 127.0.0.1 --port 3131",
    url: baseURL,
    reuseExistingServer: true,
  },
});
