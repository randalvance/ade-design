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
- UI components come from shadcn (`src/components/ui`) and AI Elements (`src/components/ai-elements`). Add more with `devcontainer exec --workspace-folder . pnpm dlx shadcn@latest add <name>`. After adding, check that imports use `@/lib/utils` for `cn`.
- All data is mock data (`src/data/`). There is no backend.
- `libs/ui` is the component library (`@primepaw/ui`, Nx project `ui`). Give every new component a `*.stories.tsx` next to it. Inside the library, use relative imports, not `@/`. See `libs/ui/README.md`.
- `tsc` is TypeScript 7 (`@typescript/native`). The `typescript` package is TypeScript 6 on purpose, because Storybook and Nx need its JS API. Don't collapse them into one entry.
