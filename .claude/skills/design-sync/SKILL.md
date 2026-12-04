---
name: design-sync
description: Rebuild the Primepaw design system from libs/ui and publish it to its Design System artifact (claude.ai/artifact/5H2XcnffC5FCoSaVbk7TEF). Use after a component, theme, token, preview or brand-book change, when someone asks to sync or republish the design system, or when they run /design-sync because the read-only canvas told them to.
---

# Sync the design system to its canvas

The repo is the source of truth. `design-system/` mirrors the artifact's `project/` folder file for file, and the artifact's index has `"editing": "code"`, so its page is read-only and never writes a file. Every change reaches the canvas through these steps, in this order.

## 1. Build

```bash
devcontainer exec --workspace-folder . pnpm design-system
```

This writes `components/bundle.js`, `bundle.css`, `lib/`, `index.d.ts`, `tokens.json` (colors, radii, fonts, `meta`) and `tokens.css`, then renders every preview in headless Chromium and fails on an error. Follow `AGENTS.md` for the container. If Playwright's browser is missing:

```bash
devcontainer exec --workspace-folder . bash -lc 'cd libs/ui && pnpm exec playwright install --with-deps chromium'
```

Read the output. A token the CSS added gets an empty `usage` in `design-system/tokens.json`: write one. A token the CSS dropped is reported: ask before removing it. Check other themes with `node design-system/check.mjs --theme <id>` from `libs/ui`.

Previews, component READMEs, the brand book (`design-system/README.md`), token usage notes, the type scale, spacing, shadows, sizes and `assets/` are written by hand. Edit them in `design-system/`.

## 2. Commit and push

Commit to `main` and push as `AGENTS.md` says. Note the short SHA: the publish names it.

## 3. Publish

Use the claude-artifacts tools on slug `5H2XcnffC5FCoSaVbk7TEF`. Each `design-system/<path>` is `project/<path>` in the artifact.

1. `list_files`. Compare each `project/` file's `sha256` with `shasum -a 256 design-system/<path>`. Send only what differs or is new. Never send `project/design-system.json` here, nor files the page generates (`api/`, `manifest.json`).
2. Icons and other pictures under `design-system/assets/` are uploads, not files. For a new or changed one, `upload_asset` it and keep its `/_blob/<id>`, size and media type for step 4.
3. `publish_files` with `base_version` from step 1, `mode: "patch"`, and one entry per file (`as: "project/<path>"`, `path`: its absolute path). A file deleted from `design-system/` goes in `remove`.
4. Last, the index. `read_file` `project/design-system.json` again right before writing it, and change only:
   - `"editing": "code"` (keep it: it is what makes the page read-only)
   - `libraries[].version`: the React version the bundle was built with (`node -p "require('./libs/ui/node_modules/react/package.json').version"` in the container)
   - `assetGroups` records for any upload from step 2, and `order` if icons were added or removed
   - `lastChange`: `by` the git user's name, `at` now (ISO-8601), `via` `"Claude Code · ade-design@<short sha>"`, `note` one line on what changed

   Keep every other key as read. Publish it alone with `publish_files` and the version step 3 returned. On a conflict, list and read again, then redo the change once.

Tell the user the link and the commit it now shows.

## Editing on the canvas instead

Only if the user says they no longer want to sync from code: read the index, publish it without `editing`, and say that a later sync would replace what they change on the page.
