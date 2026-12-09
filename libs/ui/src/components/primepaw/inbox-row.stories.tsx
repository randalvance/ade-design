import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect } from "storybook/test"

import { agents } from "@ui/stories/fixtures"
import { InboxRow } from "@ui/components/primepaw/inbox-row"

const meta = {
  title: "Primepaw/InboxRow",
  component: InboxRow,
  args: {
    kind: "question",
    title: "Who should restore the dropped index on orders?",
    source: "Orders API · /api/orders latency regression",
    time: "55m",
    agent: agents.researcher,
    href: "#",
  },
  decorators: [
    (Story) => (
      <div className="w-[22rem] max-w-full">
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component:
          "One row in the Inbox list. The title is the ask in one line, not the name of the thread it came from; the source goes underneath. In “Needs you” the time is how long the agent has been stopped.",
      },
    },
  },
} satisfies Meta<typeof InboxRow>

export default meta
type Story = StoryObj<typeof meta>

export const Question: Story = {
  play: async ({ canvas }) => {
    // The kind is an image with a name, so it isn't carried by color alone.
    await expect(canvas.getByRole("img", { name: "Question" })).toBeVisible()
  },
}
export const Approval: Story = { args: { kind: "approval", title: "Merge the React 19.3 upgrade?", source: "Storefront · #1419", time: "3h", agent: agents.reviewer } }
export const Blocker: Story = {
  args: { kind: "blocker", title: "The Sentry MCP server is failing", source: "Orders API · MCP server", time: "2d", agent: undefined, note: "Blocking 4" },
}
export const Update: Story = {
  args: { kind: "update", title: "Coder merged request IDs into error responses", source: "Orders API · PAW-79", time: "2h", agent: agents.coder, unread: true, note: "3 updates" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("img", { name: "Unread" })).toBeVisible()
  },
}
export const Selected: Story = {
  args: { selected: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link")).toHaveAttribute("aria-current", "true")
  },
}
export const NotSent: Story = { args: { failed: true } }

export const List: Story = {
  render: () => (
    <ul className="grid gap-0.5">
      <li>
        <InboxRow kind="blocker" title="The Sentry MCP server is failing" source="Orders API · MCP server" time="2d" note="Blocking 4" href="#" />
      </li>
      <li>
        <InboxRow kind="approval" title="Merge the React 19.3 upgrade?" source="Storefront · #1419" time="3h" agent={agents.reviewer} href="#" selected />
      </li>
      <li>
        <InboxRow kind="question" title="Three decisions before I paginate /orders" source="Orders API · PAW-84" time="1h" agent={agents.coder} href="#" failed />
      </li>
      <li>
        <InboxRow kind="question" title="Who should restore the dropped index on orders?" source="Orders API · /api/orders latency regression" time="55m" agent={agents.researcher} href="#" />
      </li>
    </ul>
  ),
}
