# @primepaw/ui

Primepaw's component library, built from the design system in `design-system/` and the prototype's components. It holds the real source, not the hand-written recreations in `design-system/components/bundle.js`.

| Folder | What |
| --- | --- |
| `src/components/ui` | shadcn primitives (Radix, `radix-nova` style): button, input, select, tabs, dialog, menus, sidebar, … |
| `src/components/ai-elements` | AI Elements: message, conversation, prompt input, reasoning, tool, code block, shimmer, suggestion |
| `src/components/primepaw` | Product components: `Icon`, `EntityIcon`/`IconPicker`, `AgentAvatar`, `StatusDot`, `Section`, `PageHeader`, `AppMark`, `KanbanCard`/`KanbanColumn`/`KanbanAddCard`, `ThemeProvider` |
| `src/themes` | The five themes (CSS) and the theme registry |
| `src/styles.css` | Tailwind v4 + tokens + themes + fonts. The one stylesheet to import |
| `src/stories` | Foundations (colors, type, shape, icons), patterns and story fixtures |

Every component has a `*.stories.tsx` next to it.

## Commands

Run these inside the dev container (see `AGENTS.md`):

```bash
devcontainer exec --workspace-folder . pnpm storybook          # nx run ui:storybook → http://localhost:6006
devcontainer exec --workspace-folder . pnpm build-storybook    # static build → dist/storybook/ui
devcontainer exec --workspace-folder . pnpm build:ui           # library → dist/libs/ui
devcontainer exec --workspace-folder . pnpm exec nx run ui:typecheck
```

`build` writes `dist/libs/ui/index.js` (ESM, all dependencies external), `dist/libs/ui/styles.css` (precompiled, with the fonts inlined) and type declarations in `dist/libs/ui/types`.

## Using it

With Tailwind v4, import the source stylesheet once, in place of your own `@import "tailwindcss"`. It scans the library's sources for class names:

```css
@import "../libs/ui/src/styles.css";
```

Without Tailwind, use the precompiled `dist/libs/ui/styles.css`.

Set the theme with `ThemeProvider`, or set `data-theme` and `data-appearance` on `<html>` yourself. Without a `data-theme`, Dark Modern applies.

```tsx
import { Button, ThemeProvider, TooltipProvider } from "@primepaw/ui"

<ThemeProvider>
  <TooltipProvider>
    <Button>Create factory</Button>
  </TooltipProvider>
</ThemeProvider>
```

## Notes

- Imports inside the library are relative, not `@/…`, so the library doesn't depend on the app's alias.
- Dependencies come from the root `package.json` (single-version policy).
- The repo compiles with TypeScript 7 (`@typescript/native`, which provides `tsc`). The `typescript` package is TypeScript 6, because Storybook's props tables and Nx plugins need the TypeScript JS API, which TS 7 doesn't have.
- Nx targets are in `project.json` (`nx:run-commands`). `@nx/vite` isn't used because its project inference fails without the TS JS API.
