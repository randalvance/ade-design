# ade-design

UI prototype for **Primepaw**, an Agentic Development Environment. It runs entirely on mock data; this repo is for working out the UI.

## Stack

- **[Nx](https://nx.dev)** monorepo: the app at the root (`ade-design`) and the component library in `libs/ui` (`ui`)
- **Vite + React 19 + TypeScript**
- **Tailwind CSS v4**
- **[shadcn/ui](https://ui.shadcn.com)** (Radix base, Nova preset) and **[AI Elements](https://ai-sdk.dev/elements)** (shadcn-registry chat components), both in the `@primepaw/ui` library (`libs/ui`). The app imports its primitives, the themes and the stylesheet from `@primepaw/ui`, and composes them into its own domain components under `src/components/`. Like other shadcn components, they're copied into the repo, so you own and can edit them.

Development runs in a dev container (see `AGENTS.md`). You need Docker (or OrbStack) and the [Dev Containers CLI](https://github.com/devcontainers/cli) on the host.

```bash
devcontainer up --workspace-folder .                         # build/start; installs deps inside
devcontainer exec --workspace-folder . pnpm dev:container    # → http://localhost:5180
```

The container publishes its port 5173 on the host at `127.0.0.1:5180`, and Storybook's port 6006 at `127.0.0.1:6006`. `node_modules` lives in a container volume, separate from the host.

```bash
devcontainer exec --workspace-folder . pnpm storybook                          # libs/ui Storybook → http://localhost:6006
devcontainer exec --workspace-folder . pnpm test                                # every Storybook story, and every app page (e2e/), in all five themes with axe checks
devcontainer exec --workspace-folder . pnpm exec nx run-many -t build typecheck oxlint test
devcontainer exec --workspace-folder . pnpm exec nx show projects
```

## Layout

| Path | What |
| --- | --- |
| `src/App.tsx` | Shell and route switch (home, thread, inbox, workspaces, agents, factories), and the toast region |
| `src/lib/router.ts` | Hash router: `#/`, `#/t/:id`, `#/inbox[/:tab[/:id]]`, `#/factories/:id[/:cardId]`, and settings at `#/settings[/workspaces|agents|skills|mcp/:id]` |
| `src/components/app-sidebar.tsx` | Main mode: new thread, Inbox (with its count), factories, threads. Settings mode: General, Workspaces, Agents, Skills, MCP servers |
| `src/components/chat/` | Triage home, composer (prompt + mic + send only), message list |
| `src/components/thread/` | The thread screen: the tab strip (Conversation plus open files), the sidebar with its Files view (tree, filter, Changed) and its Git view (worktree, pull requests, changes, commits), a file tab, a diff tab, the file actions and the path and pull request links in a conversation |
| `src/components/inbox/` | The request cards (`RequestCard`, `QuestionCard`, `ApprovalCard`, `BlockerCard`), `MergeSummary`, `ToolApproval` and `InboxRow`, and `RequestView`, which renders one request as its card and wires it to the store. Inbox and the message list both use it |
| `src/components/manage/` | App editors: agent photo editor, skills/MCP checklists, memory, list+editor layout, used-by, confirm delete |
| `src/pages/` | Inbox, Factories (Kanban) and the settings pages: General (appearance, default editor, shortcuts), Workspaces, Agents, Skills, MCP servers |
| `src/data/mock.ts` | Seed workspaces, agents, factories, threads; skill/MCP/model catalogs; canned Triage replies |
| `src/data/inbox.ts` | Seed Inbox items of every kind, the items that arrive on timers, and what agents say after you decide |
| `src/data/files.ts`, `files-content.ts` | Mock folders on disk for each workspace and worktree, with the calls a real one would need (list a folder, read a file, search, what changed, watch), their latency and scripted failures, and an agent that keeps writing in one thread |
| `src/data/files-store.tsx` | What each thread remembers about its tabs and tree, the sidebar's width and view, the default editor, and the folders and files loaded so far, refreshed as agents write |
| `src/data/git.ts` | A mock Git and GitHub over the same folders: a repo's status and commits, one file's diff, and the pull requests raised from a branch, with latency, scripted failures, a repo GitHub isn't connected for, a folder that isn't a repo, and a pull request whose checks and review arrive while you watch |
| `src/data/git-store.tsx` | The Git status, pull requests and diffs loaded so far, refreshed as agents write and as GitHub reports, the diff layout and folded sections shared by every thread, and which threads have pull request news |
| `src/data/store.tsx` | In-memory store (CRUD per collection), simulated streaming, and the Inbox lifecycle: decide, undo, send, retry, withdraw |
| `libs/ui/` | `@primepaw/ui`: the component library (shadcn primitives, AI Elements, Primepaw atoms, themes; atomic parts only) with a Storybook. A pnpm workspace package with its own `components.json`: `pnpm exec shadcn add <name> --cwd libs/ui`. See `libs/ui/README.md` |
| `design-system/` | The design system: brand book (`README.md`), `tokens.json`, fonts, Lucide icons, and `@primepaw/ui` built as one script (`window.Primepaw`) with a preview per component. The bundle, types and theme tokens are generated with `pnpm design-system`. Published at [claude.ai/artifact/5H2XcnffC5FCoSaVbk7TEF](https://claude.ai/artifact/5H2XcnffC5FCoSaVbk7TEF) |

## CI

`.github/workflows/ci.yml` runs on every push to `main` (and on pull requests), inside the dev container:

1. `nx affected -t build typecheck oxlint test`, against the last commit with a green run.
2. `pnpm design-system`, then fails if that leaves any change: the committed `design-system/` files must match what `libs/ui` builds. If it fails, run `devcontainer exec --workspace-folder . pnpm design-system`, commit the output and republish the artifact.

## Accessibility tests

Both run in all five themes, as one project per theme, because contrast depends on the theme's colors:

- **Components**: every Storybook story in `libs/ui` (Vitest). See `libs/ui/README.md`.
- **App components**: `e2e/inbox.spec.ts` (Playwright) uses the request cards and the Inbox row on the mock items: answering, requesting changes, undo, a failed send, retry.
- **Pages**: `e2e/pages.a11y.spec.ts` (Playwright) opens each page of the app's production build and runs axe on it, which adds the page-level rules (one `h1`, landmarks, heading order, unique ids). Add a page to its list when you add a route. `nx run ade-design:test` builds first; run one theme with `pnpm exec playwright test --project nord`. A failing test attaches the full axe results.

Fix what fails rather than switching rules off.

## Concepts

- **Triage**: the home composer is just a prompt. Triage picks the workspace, agent and model.
- **Thread files**: a thread shows its worktree if an agent made one, and otherwise the folders of its workspace. They are read-only. The sidebar button at the end of the thread header opens the sidebar on the right (a sheet below 1024px, which closes when you open something from it); it stays disabled until Triage has picked a workspace. A row of icons at its top switches between **Files** and **Git**, and the view, the width and whether it is open carry across threads. The tab strip under the header is always there: Conversation is its first tab and can't be closed, and each file you open is another. A click in the tree previews a file in one reusable tab (italic) and a double-click keeps it. A path in a message or a tool call opens a kept tab. Changed files are marked A or M, and **Changed** narrows the tree to them, deleted ones included. The tree and an open file update as agents write. A tab shows a dot when it changed while you were elsewhere, and Conversation shows "Needs you" while a request is open. Each thread remembers its tabs, their order and its open folders until you reload. A link from Inbox always lands on Conversation.
- **Thread Git view**: the second view of the sidebar shows what Git and GitHub say about the thread's work. It never commits, pushes or merges. Its sections fold, and stay folded in every thread: **Worktree** (path, branch, base, ahead and behind, with Copy and Open in your editor or on GitHub), **Pull requests** (only those raised from the thread's branch, each with its state, review, checks and size), **Changes** (uncommitted, then committed on the branch) and **Commits** (the latest few, each unfolding to its files). A workspace with several folders gets one group per folder, and a folder that isn't a repo says so. Pull requests can fail to load (Retry) or be out of reach because GitHub isn't connected (a link to Settings). The view updates as agents write and as checks and reviews arrive; the Git icon and the sidebar button show a dot when a pull request was opened, finished its checks or got a review while you weren't looking. "PR #1452" in a message or under a tool call opens the Git view at that pull request when it belongs to the thread.
- **Diff tabs**: a changed file or a file in a commit opens its diff in a tab of its own, apart from the file's tab: a click previews, a double-click keeps. The header names what is compared ("Working tree vs HEAD", "fix/flaky-checkout vs main", "Commit 71f3ac8"). Unified or split is one choice for every diff tab. Added, deleted, renamed, picture, binary and large files ("Load anyway") each have their own state, as do loading and failing (Retry). An open diff of uncommitted work updates in place and its tab gets the "Changed since you looked" dot. **View Changes** on a changed file (its row menu, its tab menu, the file's header) opens its diff; **View File** on a diff goes back.
- **Inbox** (`⌘I`): the one place to see what agents need from you and what they finished. "Needs you" lists questions, approvals and blockers, longest wait first. "Updates" lists outcomes (finished, merged, recovered, paused), one row per source. "Done" is the record of what you decided. An Inbox item and the card in its thread are the same request: deciding in either place settles both. Every decision can be undone for five seconds before it reaches the agent. Factory cards show "Needs you" or "Stopped" and link to the item.
- **Settings** (`⌘,`, `Esc` to leave): General (theme, default editor and shortcuts) plus Workspaces, Agents, Skills and MCP servers.
- **Workspaces**: icon, folders, instructions, linked tracker (GitHub Issues, Jira, Linear), skills, MCP servers and memory.
- **Agents**: photo, name, description, default model, system prompt, skills, MCP servers and memory. These use the same editor components as workspaces.
- **Skills**: name, description and SKILL.md instructions (edit and preview). Built-in skills are read-only; duplicate one to customize it.
- **MCP servers**: stdio command and args or an HTTP URL, env vars or headers (with secrets masked), on/off switch, connection status, discovered tools and the equivalent `mcp.json`. Deleting a skill or server unlinks it from every workspace and agent.
- **Factories**: a Kanban board (Todo → Plan → Implement → Review → Test → Merge) tied to a workspace, with an icon, a name and an on/off switch.

## Themes

Themes are plain CSS files that set shadcn's tokens, plus a few extras:

- `--success`, `--warning`, `--info` for status colors (`bg-success`, `text-warning`, …)
- `--success-foreground`, `--warning-foreground` for those two colors as text (`text-success-foreground`). They meet 4.5:1 on the background and the sidebar in every theme, which `--success` and `--warning` don't
- `--syntax-*` for code highlighting. Shiki uses a CSS-variables theme (`libs/ui/src/lib/syntax-theme.ts`), so code blocks re-color with the app theme.
- `--radius`, so each theme can set its own corner shape

Included themes: VS Code Dark Modern, VS Code Light Modern, Darcula, One Dark Pro, Nord.

### Adding a theme

Themes live in the library (`libs/ui/src/themes`), so the app and Storybook share them.

1. Copy `libs/ui/src/themes/nord.css` to `libs/ui/src/themes/<id>.css` and change the selector to `[data-theme="<id>"]` and the values.
2. Import it in `libs/ui/src/themes/index.css`.
3. Add an entry to `libs/ui/src/themes/registry.ts` (label, family, `appearance`, swatch).
4. If it's a **light** theme, add its id to the `light` list in the pre-paint script in `index.html`.

The active theme is stored in `localStorage` (`primepaw.theme`) and applied as `data-theme` / `data-appearance` on `<html>`. Tailwind's `dark:` variant follows `data-appearance`.
