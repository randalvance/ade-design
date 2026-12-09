import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, fn, within } from "storybook/test"

import { questions } from "@ui/stories/fixtures"
import { QuestionCard, type RequestQuestion } from "@ui/components/primepaw/question-card"

const single = [questions.index] as unknown as RequestQuestion[]
const several = [questions.index, questions.endpoints, questions.pageSize] as unknown as RequestQuestion[]
const answered = {
  owner: { optionIds: ["coder"], text: "" },
  endpoints: { optionIds: ["orders", "refunds"], text: "Leave items for the mobile release." },
  "page-size": { optionIds: [], text: "50, max 200" },
}

const meta = {
  title: "Primepaw/QuestionCard",
  component: QuestionCard,
  args: {
    title: "Who should restore the dropped index on orders?",
    questions: single,
    onSubmit: fn(),
    onStop: fn(),
    onUndo: fn(),
    onRetrySend: fn(),
    onEdit: fn(),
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
          "An agent's question, or several, that it needs answered to continue. The same card is used in Inbox and inside a thread. Options are pick-one or pick-several; every choice question has one text field that is extra context when something is picked and the answer itself when nothing is. Picking never sends: Send (or ⌘↵) does, once every question has an answer.",
      },
    },
  },
} satisfies Meta<typeof QuestionCard>

export default meta
type Story = StoryObj<typeof meta>

export const PickOne: Story = {
  play: async ({ canvas, userEvent, args }) => {
    const send = canvas.getByRole("button", { name: "Send" })
    await expect(send).toBeDisabled()
    // Picking an option doesn't send.
    await userEvent.click(canvas.getByRole("radio", { name: /Send it to Coder now/ }))
    await expect(args.onSubmit).not.toHaveBeenCalled()
    await expect(send).toBeEnabled()
    // Picking it again clears it, so you can answer in your own words instead.
    await userEvent.click(canvas.getByRole("radio", { name: /Send it to Coder now/ }))
    await expect(send).toBeDisabled()
    await userEvent.type(canvas.getByRole("textbox"), "Neither. Revert the migration.")
    await userEvent.click(send)
    await expect(args.onSubmit).toHaveBeenCalledWith({ owner: { optionIds: [], text: "Neither. Revert the migration." } })
  },
}

export const PickSeveral: Story = {
  args: { title: "Which endpoints should move to cursors?", questions: [questions.endpoints] as unknown as RequestQuestion[] },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("checkbox", { name: /^GET \/orders The slow one/ }))
    await userEvent.click(canvas.getByRole("checkbox", { name: /GET \/refunds/ }))
    await userEvent.type(canvas.getByRole("textbox"), "Items can wait")
    await userEvent.click(canvas.getByRole("button", { name: "Send" }))
    await expect(args.onSubmit).toHaveBeenCalledWith({ endpoints: { optionIds: ["orders", "refunds"], text: "Items can wait" } })
  },
}

export const FreeText: Story = {
  args: { title: "What should the default page size be?", questions: [questions.pageSize] as unknown as RequestQuestion[] },
}

export const SeveralQuestions: Story = {
  args: { title: "Three decisions before I paginate /orders", questions: several },
  play: async ({ canvas, userEvent }) => {
    const send = canvas.getByRole("button", { name: "Send" })
    await expect(canvas.getByText("0 of 3 answered")).toBeVisible()
    await userEvent.click(canvas.getByRole("radio", { name: /Fold it into the fulfillment work/ }))
    await userEvent.click(canvas.getByRole("checkbox", { name: /^GET \/orders The slow one/ }))
    await expect(canvas.getByText("2 of 3 answered")).toBeVisible()
    // Send stays off until every question has an answer.
    await expect(send).toBeDisabled()
    const fields = canvas.getAllByRole("textbox")
    await userEvent.type(fields[fields.length - 1], "50")
    await expect(send).toBeEnabled()
  },
}

/** There is no cap: the card stacks however many questions arrive. */
export const LongRequest: Story = {
  args: {
    title: "Six decisions before I write the rate limiting design",
    questions: [
      { id: "algo", prompt: "Which algorithm?", type: "single", options: [{ id: "bucket", label: "Token bucket", description: "Allows short bursts." }, { id: "window", label: "Sliding window", description: "Stricter, simpler to explain." }] },
      { id: "keys", prompt: "What do we limit by?", type: "multi", options: [{ id: "key", label: "API key" }, { id: "ip", label: "IP address" }, { id: "org", label: "Organization" }] },
      { id: "limits", prompt: "What are the limits per plan?", type: "text" },
      { id: "over", prompt: "What happens over the limit?", type: "single", options: [{ id: "429", label: "429 with Retry-After" }, { id: "queue", label: "Queue for up to 2 seconds" }] },
      { id: "exempt", prompt: "Who is exempt?", type: "multi", options: [{ id: "internal", label: "Internal services" }, { id: "partners", label: "Launch partners" }, { id: "none", label: "Nobody" }] },
      { id: "rollout", prompt: "How should it roll out?", type: "single", options: [{ id: "shadow", label: "Shadow mode for a week", description: "Log what would be limited, block nothing." }, { id: "now", label: "Enforce from day one" }] },
    ],
  },
}

export const Undo: Story = { args: { state: "undo", questions: several, title: "Three decisions before I paginate /orders", answers: answered } }
export const Sending: Story = { args: { ...Undo.args, state: "sending" } }
export const Failed: Story = {
  args: { ...Undo.args, state: "failed", sendError: "The agent's session timed out." },
  play: async ({ canvas, userEvent, args }) => {
    // The answers are kept, and can be sent again or changed.
    await expect(canvas.getByText(/50, max 200/)).toBeVisible()
    await userEvent.click(canvas.getByRole("button", { name: "Try again" }))
    await expect(args.onRetrySend).toHaveBeenCalled()
  },
}
export const Answered: Story = { args: { ...Undo.args, state: "answered", decidedAt: "2m ago" } }
export const RepliedInThread: Story = {
  args: { state: "answered", decidedAt: "just now", reply: "Send it to Coder, but keep the old index name so the dashboards still work." },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Show the question" }))
    await expect(within(canvas.getByRole("list")).getByText("Who should restore the dropped index?")).toBeVisible()
  },
}
export const Stopped: Story = { args: { state: "answered", outcome: "stopped", decidedAt: "1h ago" } }
export const Withdrawn: Story = { args: { state: "withdrawn", withdrawnReason: "The thread was deleted." } }
