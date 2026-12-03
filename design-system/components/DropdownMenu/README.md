# DropdownMenu

A menu of actions on a thing, opened from a ghost icon button (thread actions, agent actions).

- Panel: `popover`, `radius-lg`, 4px padding, `shadow-md` plus a 10% hairline ring, at least 128px wide.
- Items are 14px with 4px × 6px padding and a 16px leading icon. Hover is `accent` and `accent-foreground`. Shortcuts sit right in `muted-foreground`.
- Put a destructive item last, after a separator. It is `destructive` text and turns to a destructive tint on hover.
- This preview renders the menu open in place. In the app it is a Radix portal aligned to the trigger.

Hand-written from `src/components/ui/dropdown-menu.tsx`.
