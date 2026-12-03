# Checkbox

A 16px checkbox with a 4px corner, for multi-select lists such as the skills and MCP servers linked to an agent.

- Checked: `primary` fill and border, with a `primary-foreground` check (14px, 3px stroke).
- Wrap it in a `label.pp-label` with the item name. The label is the hit target, and the app extends it 12px left and right and 8px up and down.
- Use a Switch for settings that take effect immediately.

Hand-written from `src/components/ui/checkbox.tsx`.
