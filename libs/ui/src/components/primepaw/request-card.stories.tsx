import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, fn } from "storybook/test"

import { Tool, ToolApproval, ToolContent, ToolHeader, ToolInput } from "@ui/components/ai-elements/tool"
import { InboxKindIcon, RequestBody, RequestCard, RequestOutcome, type RequestState } from "@ui/components/primepaw/request-card"

const meta = {
  title: "Primepaw/RequestCard",
  component: RequestCard,
  args: { kind: "approval", title: "Allow deleting 12 preview stacks in staging?" },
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
          "The shell every request shares: its kind, the ask in one line, then the body. `QuestionCard`, `ApprovalCard` and `BlockerCard` are built on it. Use it directly for a tool call that needs permission: a `Tool` with `ToolApproval` inside.",
      },
    },
  },
} satisfies Meta<typeof RequestCard>

export default meta
type Story = StoryObj<typeof meta>

const input = { region: "us-east-1", stacks: ["preview-pr-1398", "preview-pr-1401", "preview-pr-1407"], olderThanDays: 14, count: 12 }

/** A tool call that needs permission: allow or deny this one call. */
export const ToolCall: StoryObj<{ onAllow: () => void; onDeny: () => void }> = {
  args: { onAllow: fn(), onDeny: fn() },
  render: ({ onAllow, onDeny }) => (
    <RequestCard kind="approval" title="Allow deleting 12 preview stacks in staging?">
      <RequestBody>
        <Tool defaultOpen className="mb-0">
          <ToolHeader type="dynamic-tool" toolName="aws_delete_stacks" title="Delete CloudFormation stacks" state="approval-requested" />
          <ToolContent>
            <ToolInput input={input} />
          </ToolContent>
          <ToolApproval onAllow={onAllow} onDeny={onDeny}>
            Coder wants to delete 12 preview stacks older than 14 days.
          </ToolApproval>
        </Tool>
      </RequestBody>
    </RequestCard>
  ),
  play: async ({ canvas, userEvent, args }) => {
    await expect(canvas.getByText("Awaiting Approval")).toBeVisible()
    await userEvent.click(canvas.getByRole("button", { name: "Allow" }))
    await expect(args.onAllow).toHaveBeenCalled()
  },
}

export const ToolCallDenied: Story = {
  render: () => (
    <RequestCard kind="approval" title="Allow deleting 12 preview stacks in staging?" state="answered">
      <RequestBody>
        <Tool className="mb-0">
          <ToolHeader type="dynamic-tool" toolName="aws_delete_stacks" title="Delete CloudFormation stacks" state="output-denied" />
          <ToolContent>
            <ToolInput input={input} />
          </ToolContent>
          <ToolApproval state="answered" outcome="denied" decidedAt="4m ago" />
        </Tool>
      </RequestBody>
    </RequestCard>
  ),
}

const states: RequestState[] = ["undo", "sending", "failed", "answered", "withdrawn"]

/** What a request shows once you have decided, in each state after `open`. */
export const Outcomes: Story = {
  render: () => (
    <div className="grid gap-3">
      {states.map((state) => (
        <div key={state} className="rounded-lg border bg-card p-3">
          <RequestOutcome
            state={state}
            summary="You approved this"
            decidedAt="2m ago"
            onUndo={fn()}
            onRetrySend={fn()}
            onEdit={fn()}
            sendError="The agent's session timed out."
            withdrawnReason="The factory was deleted."
          />
        </div>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Undo" })).toBeVisible()
    await expect(canvas.getByRole("alert")).toHaveTextContent("Your decision is kept")
  },
}

export const Kinds: Story = {
  render: () => (
    <ul className="grid gap-2 text-sm">
      {(["question", "approval", "blocker", "update"] as const).map((kind) => (
        <li key={kind} className="flex items-center gap-2 capitalize">
          <InboxKindIcon kind={kind} /> {kind}
        </li>
      ))}
    </ul>
  ),
}
