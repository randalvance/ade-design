# BlockerCard

Something failed and the agent can't continue without you. Used in Inbox and in the thread.

- A request card with the kind "Blocker" and a `destructive` octagon. The body says what stopped in a sentence, then the error itself in 12px mono on 10% `destructive`, wrapped, never truncated.
- One failure that stops several things is one blocker. It lists them under "Blocking 4" as outline chips that link to each card or thread.
- Actions: "Stop task" (ghost, left), a link to where the fix lives ("Open Sentry server", outline with an arrow) and Retry (primary). A blocker that belongs to no single task, like a failing server, has no "Stop task".
- Retry is an attempt, not a decision, so it has no Undo. While it runs the button is disabled and the card says "Retrying, attempt 4…". A failed retry keeps the card open with the count and the latest error: "Tried 4 times. The last attempt failed just now."
- It closes as "Retry worked on attempt 2", "Fixed" (repaired from the linked page) or "You stopped this task".

From `libs/ui/src/components/primepaw/blocker-card.tsx` in `@primepaw/ui`: `BlockerCard`.
