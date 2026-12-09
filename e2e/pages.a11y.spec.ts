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
  "Thread with a question": "#/t/t-orders-latency",
  "Thread with a tool approval": "#/t/t-preview-cleanup",
  "Thread with a blocker": "#/t/t-sentry-triage",
  "Inbox: needs you": "#/inbox",
  "Inbox: question": "#/inbox/needs/in-orders-index",
  "Inbox: six questions": "#/inbox/needs/in-rate-limit",
  "Inbox: plan approval": "#/inbox/needs/in-gift-card-plan",
  "Inbox: merge approval": "#/inbox/needs/in-react-merge",
  "Inbox: tool approval": "#/inbox/needs/in-preview-stacks",
  "Inbox: blocker": "#/inbox/needs/in-currency-tests",
  "Inbox: updates": "#/inbox/updates",
  "Inbox: done": "#/inbox/done",
  "Inbox: missing item": "#/inbox/needs/does-not-exist",
  Factories: "#/factories",
  "Factory board": "#/factories/fac-storefront",
  "Factory board, pointing at a card": "#/factories/fac-storefront/card-react-19",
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
    // Inbox loads its list on first open.
    await expect(page.locator('[aria-busy="true"]')).toHaveCount(0)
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
