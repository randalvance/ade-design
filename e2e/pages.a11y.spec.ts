import AxeBuilder from "@axe-core/playwright"
import { expect, test } from "@playwright/test"

import { THEME_STORAGE_KEY } from "../libs/ui/src/themes/registry.ts"

// Every page of the app, in the theme its Playwright project names, must pass
// axe: the same rules the Storybook stories run, plus the page-level ones
// stories can't check (landmarks, headings, duplicate ids).
const pages: Record<string, string> = {
  "New thread": "#/",
  "Thread with tools and code": "#/t/t-flaky-checkout",
  "Thread awaiting review": "#/t/t-auth-pr-review",
  "Missing thread": "#/t/does-not-exist",
  Factories: "#/factories",
  "Factory board": "#/factories/fac-storefront",
  "Settings: general": "#/settings",
  "Settings: workspaces": "#/settings/workspaces",
  "Settings: workspace": "#/settings/workspaces/ws-web",
  "Settings: agents": "#/settings/agents",
  "Settings: agent": "#/settings/agents/coder",
  "Settings: skills": "#/settings/skills",
  "Settings: skill": "#/settings/skills/sk-pr",
  "Settings: MCP servers": "#/settings/mcp",
  "Settings: MCP server": "#/settings/mcp/mcp-github",
}

test.beforeEach(async ({ page }, testInfo) => {
  const theme = testInfo.project.metadata.theme as string
  await page.addInitScript(([key, id]) => localStorage.setItem(key, id), [THEME_STORAGE_KEY, theme] as const)
})

for (const [name, hash] of Object.entries(pages)) {
  test(name, async ({ page }, testInfo) => {
    await page.goto(`/${hash}`)
    await expect(page.locator("html")).toHaveAttribute("data-theme", testInfo.project.metadata.theme as string)
    await expect(page.getByRole("heading").first()).toBeVisible()
    // Let entrances and code highlighting settle.
    await page.waitForLoadState("networkidle")
    await page.waitForTimeout(300)

    const { violations } = await new AxeBuilder({ page }).analyze()
    if (violations.length) {
      await testInfo.attach("axe-violations", { body: JSON.stringify(violations, null, 2), contentType: "application/json" })
    }
    const report = violations.flatMap((v) =>
      v.nodes.map((n) => `${v.id}: ${n.target.join(" ")}\n    ${n.failureSummary?.split("\n").slice(1).join(" ").trim()}`),
    )
    expect(report, `axe violations on ${hash}`).toEqual([])
  })
}
