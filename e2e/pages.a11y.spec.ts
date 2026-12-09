import AxeBuilder from "@axe-core/playwright"
import { expect, test, type Page, type TestInfo } from "@playwright/test"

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

/** Runs axe on the page as it stands and fails with one line per violation. */
async function expectNoViolations(page: Page, testInfo: TestInfo, where: string) {
  // Let entrances and code highlighting settle.
  await page.waitForLoadState("networkidle")
  // Inbox loads its list on first open; a thread's files load as they are shown.
  await expect(page.locator('[aria-busy="true"]')).toHaveCount(0)
  await page.waitForTimeout(300)

  const { violations } = await new AxeBuilder({ page }).analyze()
  if (violations.length) {
    await testInfo.attach("axe-violations", { body: JSON.stringify(violations, null, 2), contentType: "application/json" })
  }
  const report = violations.flatMap((v) =>
    v.nodes.map((n) => `${v.id}: ${n.target.join(" ")}\n    ${n.failureSummary?.split("\n").slice(1).join(" ").trim()}`),
  )
  expect(report, `axe violations on ${where}`).toEqual([])
}

for (const [name, hash] of Object.entries(pages)) {
  test(name, async ({ page }, testInfo) => {
    await page.goto(`/${hash}`)
    await expect(page.locator("html")).toHaveAttribute("data-theme", testInfo.project.metadata.theme as string)
    await expect(page.getByRole("heading").first()).toBeVisible()
    await expectNoViolations(page, testInfo, hash)
  })
}

// A thread's files only show once you ask for them, so these get there by hand.
test.describe("Thread files", () => {
  test("Files panel with a changed file open", async ({ page }, testInfo) => {
    await page.goto("/#/t/t-flaky-checkout")
    await page.getByRole("button", { name: "Files" }).click()
    await page.getByRole("row", { name: /^e2e/ }).click()
    await page.getByRole("row", { name: /checkout\.spec\.ts/ }).dblclick()
    await expect(page.getByRole("tab", { name: /checkout\.spec\.ts/ })).toHaveAttribute("aria-selected", "true")
    await expect(page.getByRole("heading", { name: /checkout\.spec\.ts/ })).toBeVisible()
    await expectNoViolations(page, testInfo, "a thread with a file open")
  })

  test("Only changed files, and a folder that can't be read", async ({ page }, testInfo) => {
    await page.goto("/#/t/t-flaky-checkout")
    await page.getByRole("button", { name: "Files" }).click()
    await page.getByRole("row", { name: /^shared-ui/ }).click()
    await expect(page.getByText("This folder couldn't be read")).toBeVisible()
    await expectNoViolations(page, testInfo, "a thread with a folder that failed")

    await page.getByRole("button", { name: /^Changed/ }).click()
    await expect(page.getByRole("treegrid", { name: "Changed files" })).toBeVisible()
    await expectNoViolations(page, testInfo, "a thread showing only changed files")
  })

  test("Markdown file, in a thread with one folder", async ({ page }, testInfo) => {
    await page.goto("/#/t/t-orders-latency")
    await page.getByRole("button", { name: "Files" }).click()
    await page.getByRole("row", { name: /README\.md/ }).click()
    await expect(page.getByRole("heading", { name: "Orders API" })).toBeVisible()
    await expectNoViolations(page, testInfo, "a thread with a Markdown file open")
  })

  test("Files as a sheet on a narrow screen", async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 800, height: 800 })
    await page.goto("/#/t/t-flaky-checkout")
    await page.getByRole("button", { name: "Files" }).click()
    await expect(page.getByRole("dialog", { name: "Files" })).toBeVisible()
    await expect(page.getByRole("row", { name: /package\.json/ })).toBeVisible()
    await expectNoViolations(page, testInfo, "a thread with the Files sheet open")
  })
})
