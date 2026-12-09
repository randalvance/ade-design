import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, fn } from "storybook/test"

import { BlockerCard } from "@ui/components/primepaw/blocker-card"

const meta = {
  title: "Primepaw/BlockerCard",
  component: BlockerCard,
  args: {
    title: "Tests still fail for the currency switcher",
    children: <p>Tester fixed the rounding and the unit tests pass, but one e2e test still fails on the JPY path. It has tried three fixes.</p>,
    error: "FAIL e2e/currency.spec.ts > switches to JPY\n  expected '¥4,200' but received '¥4,200.00'",
    attempts: 3,
    lastAttempt: "6m ago",
    onRetry: fn(),
    onStop: fn(),
  },
  decorators: [
    (Story) => (
      <div className="w-[36rem] max-w-full">
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component:
          "Something failed and the agent can't continue without you. Retry, follow the link to where the fix lives, or stop the task. One failure that stops several things is one blocker that lists what it is blocking.",
      },
    },
  },
} satisfies Meta<typeof BlockerCard>

export default meta
type Story = StoryObj<typeof meta>

export const Open: Story = {
  play: async ({ canvas, userEvent, args }) => {
    await expect(canvas.getByText(/Tried 3 times/)).toBeVisible()
    await userEvent.click(canvas.getByRole("button", { name: "Retry" }))
    await expect(args.onRetry).toHaveBeenCalled()
  },
}

export const Retrying: Story = {
  args: { retrying: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Retry" })).toBeDisabled()
    await expect(canvas.getByText(/Retrying, attempt 4/)).toBeVisible()
  },
}

/** One failure, several victims: one blocker, with the fix on another page and no "Stop task". */
export const System: Story = {
  args: {
    title: "The Sentry MCP server is failing",
    children: <p>Agents in Orders API can't read errors or traces until it reconnects.</p>,
    error: "401 Unauthorized: the auth token expired on Dec 7.",
    attempts: 1,
    lastAttempt: undefined,
    blocking: [
      { label: "PAW-88 · Restore orders index", href: "#" },
      { label: "PAW-93 · Alert on checkout 5xx spikes", href: "#" },
      { label: "PAW-80 · Session token refactor", href: "#" },
      { label: "Thread · Triage this week's Sentry issues", href: "#" },
    ],
    fix: { label: "Open Sentry server", href: "#" },
    onStop: undefined,
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Blocking 4")).toBeVisible()
    await expect(canvas.queryByRole("button", { name: "Stop task" })).toBeNull()
    await expect(canvas.getByRole("link", { name: "Open Sentry server" })).toBeVisible()
  },
}

export const RetryWorked: Story = { args: { state: "answered", outcome: "retried", attempts: 4, decidedAt: "3m ago" } }
export const Fixed: Story = { args: { ...System.args, state: "answered", outcome: "fixed", decidedAt: "just now" } }
export const Stopped: Story = { args: { state: "undo", outcome: "stopped", onUndo: fn() } }
