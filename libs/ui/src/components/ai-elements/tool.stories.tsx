import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, fn } from "storybook/test"

import { Tool, ToolApproval, ToolContent, ToolHeader, ToolInput, ToolOutput } from "@ui/components/ai-elements/tool"

const states = ["input-streaming", "input-available", "approval-requested", "output-available", "output-error", "output-denied"] as const

const meta = {
  title: "AI Elements/Tool",
  component: Tool,
  decorators: [
    (Story) => (
      <div className="w-[36rem]">
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: { description: { component: "A collapsible tool call. The header badge shows its state; Parameters and Result sit inside in mono." } },
  },
} satisfies Meta<typeof Tool>

export default meta
type Story = StoryObj<typeof meta>

const input = { workflow: "e2e", test: "checkout.spec.ts", status: "failed", limit: 20 }

export const Completed: Story = {
  args: { defaultOpen: true },
  render: (args) => (
    <Tool {...args}>
      <ToolHeader type="dynamic-tool" toolName="search_ci_runs" title="Search CI runs" state="output-available" />
      <ToolContent>
        <ToolInput input={input} />
        <ToolOutput output={{ failures: 6, runs: 20, lastFailure: "2h ago" }} errorText={undefined} />
      </ToolContent>
    </Tool>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Completed")).toBeVisible()
    await expect(canvas.getByText(/checkout\.spec\.ts/)).toBeVisible()
  },
}

export const Error: Story = {
  args: { defaultOpen: true },
  render: (args) => (
    <Tool {...args}>
      <ToolHeader type="dynamic-tool" toolName="query_traces" title="Query traces" state="output-error" />
      <ToolContent>
        <ToolInput input={{ service: "checkout", window: "24h" }} />
        <ToolOutput output={undefined} errorText="Datadog returned 403: the API key lacks the traces_read scope." />
      </ToolContent>
    </Tool>
  ),
}

const onAllow = fn()
const onDeny = fn()

/** A call that needs permission. Allow and Deny sit outside the collapsible, and cover this call only. */
export const Approval: Story = {
  args: { defaultOpen: true },
  render: (args) => (
    <Tool {...args}>
      <ToolHeader type="dynamic-tool" toolName="run_ci_workflow" title="Run CI workflow" state="approval-requested" />
      <ToolContent>
        <ToolInput input={{ workflow: "e2e.yml", ref: "fix/flaky-checkout", runs: 20 }} />
      </ToolContent>
      <ToolApproval onAllow={onAllow} onDeny={onDeny}>
        Tester wants to run the e2e workflow 20 times to confirm the fix.
      </ToolApproval>
    </Tool>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Deny" }))
    await expect(onDeny).toHaveBeenCalled()
  },
}

export const ApprovalStates: Story = {
  render: () => (
    <div className="grid gap-2">
      {(["undo", "sending", "failed", "answered"] as const).map((state) => (
        <Tool key={state} className="mb-0">
          <ToolHeader
            type="dynamic-tool"
            toolName="run_ci_workflow"
            title="Run CI workflow"
            state={state === "answered" ? "output-available" : "approval-responded"}
          />
          <ToolApproval state={state} outcome="allowed" decidedAt="2m ago" onUndo={fn()} onRetrySend={fn()} />
        </Tool>
      ))}
    </div>
  ),
}

export const AllStates: Story = {
  render: () => (
    <div className="grid gap-2">
      {states.map((s) => (
        <Tool key={s} className="mb-0">
          <ToolHeader type="dynamic-tool" toolName="fetch_pull_request" title={`Fetch pull request · ${s}`} state={s} />
        </Tool>
      ))}
    </div>
  ),
}
