# AGENTS.md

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
- The app gets every UI component (shadcn, AI Elements, Primepaw components), the themes and the stylesheet from `@primepaw/ui` (`libs/ui`). Import them as `import { Button } from "@primepaw/ui"`. Don't add UI components under the app's `src/`; put reusable ones in the library. The app has no `components.json`.
- The shadcn registry now imports `cn` from the `cn` package. Change it to `@ui/lib/utils` to keep one helper.
- All data is mock data (`src/data/`). There is no backend.
- `design-system/` mirrors the published Design System artifact. Don't edit its `components/bundle.js`, `bundle.css`, `index.d.ts`, `lib/` or the theme colors and radii in `tokens.json` by hand. They're generated from `libs/ui` by `devcontainer exec --workspace-folder . pnpm design-system`, which also renders every preview as a check. After changing a component or theme, run it, commit the output and publish it with the `design-sync` skill (`.claude/skills/design-sync/`). The canvas is read-only. CI fails when the committed files don't match a fresh build. See `libs/ui/README.md`.
- `libs/ui` is the component library (`@primepaw/ui`, a pnpm workspace package and the Nx project `ui`). Add shadcn components to it with `devcontainer exec --workspace-folder . pnpm exec shadcn add <name> --cwd libs/ui` (always pass `--cwd libs/ui`). Inside the library, import with the `@ui/*` alias, not `@/` and not relative paths. Export new components from `libs/ui/src/index.ts` and give each one a `*.stories.tsx` next to it, with a `play` function if it's interactive. Every story runs as a test with axe accessibility checks, once per theme, and so does every app page listed in `e2e/pages.a11y.spec.ts` (add new routes there): `devcontainer exec --workspace-folder . pnpm test`. Fix violations rather than switching rules off. See `libs/ui/README.md`.
- `tsc` is TypeScript 7 (`@typescript/native`). The `typescript` package is TypeScript 6 on purpose, because Storybook and Nx need its JS API. Don't collapse them into one entry.
