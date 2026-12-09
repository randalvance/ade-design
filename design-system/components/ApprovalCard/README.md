# ApprovalCard

An agent has reached a gate and waits for a yes. Used for a plan before work starts and for a merge at the end, in Inbox and in the thread.

- A request card with the kind "Approval" and a `warning` shield. The body is what you are approving: the plan as Markdown, or a `MergeSummary` (branch into base, commits, files, +/− counts, the checks and the largest changes).
- Three actions. "Stop task" (ghost, left) ends the task. "Request changes" (outline) swaps the footer for a required note, "What should change? The agent revises and asks again." The revision comes back as a new request. The primary button approves; name it for what happens ("Approve plan", "Merge").
- ⌘↵ presses the primary button from anywhere in the card.
- Nothing asks "are you sure". Every decision waits five seconds with Undo before it reaches the agent, then the card becomes a record: "You approved this", "You requested changes" with your note, or "You stopped this task". The record keeps the plan behind "Show the plan".
- For a single tool call, use `Tool` with `ToolApproval` inside a `RequestCard` instead: Allow or Deny, for that call only.

From `libs/ui/src/components/primepaw/approval-card.tsx` in `@primepaw/ui`: `ApprovalCard`, `MergeSummary`.
