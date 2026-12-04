# @primepaw/ui

Primepaw's component library, built from the design system in `design-system/` and the prototype's components. It holds the real source, not the hand-written recreations in `design-system/components/bundle.js`.

It's a pnpm workspace package (`@primepaw/ui`) and an Nx project (`ui`).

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
devcontainer exec --workspace-folder . pnpm build-storybook    # static build → libs/ui/storybook-static
devcontainer exec --workspace-folder . pnpm build:ui           # library → libs/ui/dist
devcontainer exec --workspace-folder . pnpm exec nx run ui:typecheck
```

`build` writes `dist/index.js` (ESM, all dependencies external), `dist/styles.css` (precompiled, with the fonts inlined) and type declarations in `dist/types`. Outputs stay inside `libs/ui`, because the app builds into the root `dist/` and empties it first.

## Adding shadcn components

`libs/ui/components.json` points the shadcn CLI at this library. Pass `--cwd libs/ui`:

```bash
devcontainer exec --workspace-folder . pnpm exec shadcn add progress --cwd libs/ui
devcontainer exec --workspace-folder . pnpm exec shadcn add @ai-elements/sources --cwd libs/ui
devcontainer exec --workspace-folder . pnpm exec shadcn add button --cwd libs/ui --diff src/components/ui/button.tsx   # compare with upstream
```

Always pass `--cwd libs/ui`. The app has no `components.json` of its own: it imports everything from `@primepaw/ui`.

- Files land in `src/components/ui` (or `src/components/ai-elements`). New npm dependencies are added to `libs/ui/package.json`.
- Then export the component from `src/index.ts` and write a `*.stories.tsx` next to it.
- The current registry imports `cn` from the [`cn`](https://www.npmjs.com/package/cn) package, not from `@ui/lib/utils`. Components added now will do that and pull in `cn`. Both merge Tailwind classes the same way. Switch the import to `@ui/lib/utils` if you want one helper.
- Some items add CSS variables to `src/styles.css`. Check that diff: a variable set on `:root` there overrides the theme files, which set every token per theme.

## Imports and the `@ui/*` alias

Inside the library, import with `@ui/*` (→ `src/*`), for example `import { cn } from "@ui/lib/utils"`. That's the alias in `components.json`, so CLI output matches the code around it. It resolves through `tsconfig.json` `paths` and the `resolve.alias` in `vite.config.ts`, which Storybook also loads. After `tsc` emits declarations, `scripts/rewrite-dts-aliases.mjs` turns `@ui/` into relative paths so `dist/types` works standalone.

The app's alias is `@/` (→ the root `src/`). The two don't overlap.

## Using it

The app at the repo root depends on it (`"@primepaw/ui": "workspace:*"`) and imports everything from `@primepaw/ui`. The package exports its source (`"."` → `src/index.ts`, `"./styles.css"`). With Tailwind v4, import the stylesheet once, in place of your own `@import "tailwindcss"`. It scans the library's sources for class names:

```css
@import "@primepaw/ui/styles.css";
```

Without Tailwind, use the precompiled `libs/ui/dist/styles.css`.

A Vite app that consumes the source also needs the `@ui/` alias (`{ find: /^@ui\//, replacement: "<repo>/libs/ui/src/" }`).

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

- Dependency versions match the root `package.json`, so pnpm resolves the app and the library to the same copies. Keep them in step when you upgrade.
- `libs/ui/node_modules` holds pnpm's symlinks. The dev container keeps it in its own volume, like the root `node_modules`.
- The repo compiles with TypeScript 7 (`@typescript/native`, which provides `tsc`). The `typescript` package is TypeScript 6, because Storybook's props tables and Nx plugins need the TypeScript JS API, which TS 7 doesn't have.
- Nx targets are in `project.json` (`nx:run-commands`). `@nx/vite` isn't used because its project inference fails without the TS JS API.
