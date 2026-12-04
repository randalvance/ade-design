import { entityColors } from "@ui/lib/icons"

/** Mock data shared by stories. Mirrors the prototype's seed data. */
export const agents = {
  triage: { name: "Triage", color: entityColors.blue, description: "Picks the workspace, agent and model for each request." },
  planner: { name: "Planner", color: entityColors.purple, description: "Writes the implementation plan." },
  coder: { name: "Coder", color: entityColors.emerald, description: "Implements changes in a worktree." },
  reviewer: { name: "Reviewer", color: entityColors.orange, description: "Checks the diff before it merges." },
  tester: { name: "Tester", color: entityColors.pink, description: "Runs and writes tests." },
  researcher: { name: "Researcher", color: entityColors.cyan, description: "Reads code, docs and traces to answer questions." },
}

export const workspaces = [
  { name: "Orders API", icon: "server", color: entityColors.blue },
  { name: "Storefront", icon: "cart", color: entityColors.orange },
  { name: "Mobile app", icon: "smartphone", color: entityColors.purple },
  { name: "Design system", icon: "palette", color: entityColors.pink },
] as const

export const threads = [
  { title: "Fix the flaky checkout e2e test", workspace: "Storefront", status: "running", updated: "2m" },
  { title: "Add pagination to the orders endpoint", workspace: "Orders API", status: "needs-input", updated: "14m" },
  { title: "Review the session token refactor", workspace: "Orders API", status: "done", updated: "1h" },
  { title: "Upgrade React Native to 0.82", workspace: "Mobile app", status: "error", updated: "3h" },
  { title: "Audit color contrast in Nord", workspace: "Design system", status: "idle", updated: "2d" },
] as const

export const sampleCode = `import { test, expect } from "@playwright/test"

test("checkout completes with a saved card", async ({ page }) => {
  await page.goto("/cart")
  await page.getByRole("button", { name: "Checkout" }).click()
  // Wait for the payment iframe instead of a fixed timeout.
  await expect(page.frameLocator("#payment").getByText("Visa •••• 4242")).toBeVisible()
  await page.getByRole("button", { name: "Pay now" }).click()
  await expect(page).toHaveURL(/\\/orders\\/\\d+/)
})`
