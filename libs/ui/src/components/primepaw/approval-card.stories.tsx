import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, fn } from "storybook/test"

import { mergeChecks, planMarkdown } from "@ui/stories/fixtures"
import { MessageResponse } from "@ui/components/ai-elements/message"
import { ApprovalCard, MergeSummary, type MergeCheck } from "@ui/components/primepaw/approval-card"

const plan = <MessageResponse>{planMarkdown}</MessageResponse>
const merge = (
  <MergeSummary
    branch="chore/react-19-3"
    commits={3}
    files={14}
    additions={212}
    deletions={187}
    checks={mergeChecks as unknown as MergeCheck[]}
    changes={[
      { path: "package.json", additions: 6, deletions: 6 },
      { path: "src/app/checkout/payment-form.tsx", additions: 48, deletions: 61 },
      { path: "src/lib/use-optimistic-cart.ts", additions: 37, deletions: 12 },
    ]}
  />
)

const meta = {
  title: "Primepaw/ApprovalCard",
  component: ApprovalCard,
  args: {
    title: "Approve the plan for the gift card balance check?",
    approveLabel: "Approve plan",
    recapLabel: "Show the plan",
    children: plan,
    onApprove: fn(),
    onRequestChanges: fn(),
    onStop: fn(),
    onUndo: fn(),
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
          "A gated step: the plan before the agent implements, the merge before it lands. Approve, request changes (a note is required, and the agent revises and asks again) or stop the task. There is no “always allow”: standing permissions are settings.",
      },
    },
  },
} satisfies Meta<typeof ApprovalCard>

export default meta
type Story = StoryObj<typeof meta>

export const Plan: Story = {
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Request changes" }))
    const send = canvas.getByRole("button", { name: "Send request" })
    // A note is required, so the agent has something to go on.
    await expect(send).toBeDisabled()
    await userEvent.type(canvas.getByRole("textbox"), "Cache for 5 seconds, not 30.")
    await userEvent.click(send)
    await expect(args.onRequestChanges).toHaveBeenCalledWith("Cache for 5 seconds, not 30.")
  },
}

export const Merge: Story = {
  args: { title: "Merge the React 19.3 upgrade?", approveLabel: "Merge", recapLabel: "Show the merge", children: merge },
  play: async ({ canvas, userEvent, args }) => {
    await expect(canvas.getByText("Checks · 5 of 5 passed")).toBeVisible()
    await userEvent.click(canvas.getByRole("button", { name: "Merge" }))
    await expect(args.onApprove).toHaveBeenCalled()
  },
}

export const Undo: Story = { args: { state: "undo" } }
export const Approved: Story = { args: { state: "answered", decidedAt: "12m ago" } }
export const ChangesRequested: Story = {
  args: { state: "answered", outcome: "changes-requested", changesNote: "Cache for 5 seconds, not 30. Balances change at checkout.", decidedAt: "1h ago" },
  play: async ({ canvas, userEvent }) => {
    // The plan is folded away on the record, and can still be read.
    await userEvent.click(canvas.getByRole("button", { name: "Show the plan" }))
    await expect(canvas.getByText(/Rate-limit lookups/)).toBeVisible()
  },
}
export const Stopped: Story = { args: { state: "answered", outcome: "stopped", decidedAt: "yesterday" } }
