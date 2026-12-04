import type { Meta, StoryObj } from "@storybook/react-vite"
import { fn } from "storybook/test"

import { Suggestion, Suggestions } from "@ui/components/ai-elements/suggestion"

const meta = {
  title: "AI Elements/Suggestion",
  component: Suggestion,
  args: { suggestion: "Review the session token refactor", onClick: fn() },
} satisfies Meta<typeof Suggestion>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Row: Story = {
  render: (args) => (
    <div className="w-[36rem]">
      <Suggestions>
        {["Fix the flaky checkout e2e test", "Add pagination to the orders endpoint", "Review the session token refactor", "Upgrade React Native"].map((s) => (
          <Suggestion key={s} {...args} suggestion={s} />
        ))}
      </Suggestions>
    </div>
  ),
}
