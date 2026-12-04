import type { Meta, StoryObj } from "@storybook/react-vite"
import { EyeIcon, PencilIcon } from "lucide-react"
import { expect } from "storybook/test"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@ui/components/ui/tabs"

const meta = {
  title: "Primitives/Tabs",
  component: Tabs,
} satisfies Meta<typeof Tabs>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => (
    <Tabs defaultValue="edit" className="w-96" {...args}>
      <TabsList>
        <TabsTrigger value="edit">
          <PencilIcon /> Edit
        </TabsTrigger>
        <TabsTrigger value="preview">
          <EyeIcon /> Preview
        </TabsTrigger>
      </TabsList>
      <TabsContent value="edit" className="text-sm text-muted-foreground">
        Edit the SKILL.md instructions.
      </TabsContent>
      <TabsContent value="preview" className="text-sm text-muted-foreground">
        Rendered markdown preview.
      </TabsContent>
    </Tabs>
  ),
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByText("Edit the SKILL.md instructions.")).toBeVisible()
    await userEvent.click(canvas.getByRole("tab", { name: "Preview" }))
    await expect(canvas.getByRole("tab", { name: "Preview" })).toHaveAttribute("aria-selected", "true")
    await expect(canvas.getByText("Rendered markdown preview.")).toBeVisible()
  },
}

export const Line: Story = {
  render: (args) => (
    <Tabs defaultValue="general" className="w-96" {...args}>
      <TabsList variant="line">
        <TabsTrigger value="general">General</TabsTrigger>
        <TabsTrigger value="skills">Skills</TabsTrigger>
        <TabsTrigger value="mcp">MCP servers</TabsTrigger>
        <TabsTrigger value="memory">Memory</TabsTrigger>
      </TabsList>
      {["general", "skills", "mcp", "memory"].map((v) => (
        <TabsContent key={v} value={v} className="pt-2 text-sm text-muted-foreground">
          {v === "general" ? "Name, icon and instructions." : `The ${v} settings.`}
        </TabsContent>
      ))}
    </Tabs>
  ),
}
