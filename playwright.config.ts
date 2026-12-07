import { defineConfig, devices } from "@playwright/test"

import { themes } from "./libs/ui/src/themes/registry.ts"

// Accessibility checks on the app's pages (e2e/), once per theme: a project
// per theme, e.g. `pnpm exec playwright test --project nord`. They run
// against the production build, so build first (`nx run ade-design:test`
// does).
const port = 4173

export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: process.env.CI ? [["list"], ["github"]] : "list",
  use: {
    baseURL: `http://127.0.0.1:${port}`,
    reducedMotion: "reduce",
  },
  projects: themes.map((theme) => ({
    name: theme.id,
    use: { ...devices["Desktop Chrome"], viewport: { width: 1280, height: 800 } },
    metadata: { theme: theme.id },
  })),
  webServer: {
    command: `pnpm exec vite preview --host 127.0.0.1 --port ${port} --strictPort`,
    url: `http://127.0.0.1:${port}`,
    reuseExistingServer: !process.env.CI,
  },
})
