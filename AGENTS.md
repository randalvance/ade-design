# AGENTS.md

## This is a design-only project: mock every piece of data

This repo is for designing the Primepaw UI, not for building the real product. Don't connect it to real services, APIs, models or databases. When a screen needs data, mock it.

- Put mock data in `src/data/`. Make it realistic: plausible names, lengths, counts, timestamps, errors and empty states, so the design holds up against what real data will look like.
- A backend is allowed when a design needs one, for example to exercise real network requests, latency or server-sent events. It must only serve mock data.
- Simulate integration patterns faithfully, with mocked content. Stream mocked tokens at a realistic pace, return mocked tool calls, and add latency, loading, partial, retry, cancel and error states where the real integration would have them.
- Prioritize interactivity. Every control should behave the way it will once real data is connected: state updates, optimistic updates, pagination, filtering, streaming and failure handling. A static mock that only looks right isn't enough.

## Run commands inside the dev container, never on the host

Run every project command inside the dev container (`.devcontainer/devcontainer.json`), not on the host machine. That includes `pnpm install`, `pnpm add`, `pnpm dev`, `pnpm build`, `pnpm lint`, `tsc`, `npx`/`pnpm dlx` (including the shadcn CLI) and any scripts.

The container keeps `node_modules` in its own Linux volume. A host install would put the wrong native binaries (Rolldown, Tailwind Oxide, oxlint) into the project and can break the container's build.

```bash
# Start (or reuse) the container. Run from the repo root on the host.
devcontainer up --workspace-folder .

# Run any project command inside it
devcontainer exec --workspace-folder . pnpm <command>

# Dev server, published on the host at http://localhost:5180
devcontainer exec --workspace-folder . pnpm dev:container

# Storybook for libs/ui, published on the host at http://localhost:6006
devcontainer exec --workspace-folder . pnpm storybook

# Nx tasks (projects: ade-design at the root, ui in libs/ui)
devcontainer exec --workspace-folder . pnpm exec nx run-many -t build typecheck oxlint
```

Only these run on the host:

- `devcontainer` and `docker` commands that manage the container itself
- `git`, which needs the host's credentials and the shared `.git` directory of worktrees

If the container isn't running, start it with `devcontainer up`. Don't fall back to running the command on the host.

## Git: always push to `main`

In this repo, commit and push directly to `main`. Don't open feature branches or pull requests. When working in a worktree or on another branch, push the commits straight to `main` (`git push origin HEAD:main`) instead of pushing the branch.

Before pushing, run `git fetch origin` and rebase onto `origin/main` if it has moved. Never force-push `main`.

## Project notes

- See `README.md` for the stack, layout and how to add a theme.
- The app gets its primitives (shadcn, AI Elements, Primepaw atoms), the themes and the stylesheet from `@primepaw/ui` (`libs/ui`). Import them as `import { Button } from "@primepaw/ui"`. The app has no `components.json`.
- The library holds atomic parts only. A library component takes plain values and callbacks, knows no Primepaw domain concept (thread, agent, inbox, request, pull request, worktree), and could be used on a screen that doesn't exist yet. Size isn't the test: `FileTree` and `TabStrip` are large and generic, so they belong there.
- Anything that composes atoms around a domain concept lives in the app, under `src/components/<area>/` (for example the request cards and `InboxRow` in `src/components/inbox/`). Build a new one in the app from primitives first. Move a piece into the library later, as its own change, once it has settled and a second screen needs it.
- App components have no stories. Test what they do with Playwright in `e2e/` (see `e2e/inbox.spec.ts`), which runs in every theme.
- The shadcn registry now imports `cn` from the `cn` package. Change it to `@ui/lib/utils` to keep one helper.
- All data is mock data (`src/data/`). See the design-only section at the top.
- `design-system/` mirrors the published Design System artifact. Don't edit its `components/bundle.js`, `bundle.css`, `index.d.ts`, `lib/` or the theme colors and radii in `tokens.json` by hand. They're generated from `libs/ui` by `devcontainer exec --workspace-folder . pnpm design-system`, which also renders every preview as a check. After changing a component or theme, run it, commit the output and publish it with the `design-sync` skill (`.claude/skills/design-sync/`). The canvas is read-only. CI fails when the committed files don't match a fresh build. See `libs/ui/README.md`.
- `libs/ui` is the component library (`@primepaw/ui`, a pnpm workspace package and the Nx project `ui`). Add shadcn components to it with `devcontainer exec --workspace-folder . pnpm exec shadcn add <name> --cwd libs/ui` (always pass `--cwd libs/ui`). Inside the library, import with the `@ui/*` alias, not `@/` and not relative paths. Export new library components from `libs/ui/src/index.ts` and give each one a `*.stories.tsx` next to it, with a `play` function if it's interactive. Every story runs as a test with axe accessibility checks, once per theme, and so does every app page listed in `e2e/pages.a11y.spec.ts` (add new routes there): `devcontainer exec --workspace-folder . pnpm test`. Fix violations rather than switching rules off. See `libs/ui/README.md`.
- `tsc` is TypeScript 7 (`@typescript/native`). The `typescript` package is TypeScript 6 on purpose, because Storybook and Nx need its JS API. Don't collapse them into one entry.
