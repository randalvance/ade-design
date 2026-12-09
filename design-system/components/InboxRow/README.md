# InboxRow

One row in the Inbox list: what kind of item it is, the ask or the outcome in one line, where it came from, and how long it has waited.

- A link with `radius-lg` and 10px by 8px padding. Hover is 60% `accent`. The selected row is solid `accent` with `accent-foreground` text, and sets `aria-current`.
- The kind is an icon with a name, never color alone: Question (`info`), Approval (`warning`), Blocker (`destructive`), Update (`muted-foreground`).
- The title is the ask ("Merge the React 19.3 upgrade?"), not the thread's name. It wraps to two lines. Requests are medium weight; an Update is medium only while unread, with an `info` dot beside the time.
- The source line is 12px `muted-foreground` and truncates. A third line holds a short note ("Blocking 4", "3 updates", "Approved") and "Not sent" in `destructive-foreground` when a decision failed to reach the agent.
- In "Needs you" the time is how long the agent has been stopped, so the longest wait sorts first.

From `libs/ui/src/components/primepaw/inbox-row.tsx` in `@primepaw/ui`: `InboxRow`.
