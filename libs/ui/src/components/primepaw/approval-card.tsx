import { CheckCircle2Icon, GitBranchIcon, MinusCircleIcon, XCircleIcon } from "lucide-react"
import * as React from "react"

import { cn } from "@ui/lib/utils"
import { Button } from "@ui/components/ui/button"
import { Kbd, KbdGroup } from "@ui/components/ui/kbd"
import { Spinner } from "@ui/components/ui/spinner"
import { Textarea } from "@ui/components/ui/textarea"
import {
  RequestActions,
  RequestBody,
  RequestCard,
  RequestOutcome,
  RequestRecap,
  RequestStop,
  type RequestCardProps,
  type RequestLifecycleProps,
} from "@ui/components/primepaw/request-card"

export type ApprovalOutcome = "approved" | "changes-requested" | "stopped"

export interface ApprovalCardProps extends RequestLifecycleProps, Pick<RequestCardProps, "title" | "headingLevel" | "className"> {
  /** What is being approved: the plan, or a `MergeSummary`. */
  children: React.ReactNode
  /** The primary button: "Approve plan", "Merge". */
  approveLabel?: string
  /** What the folded-away request is called on the record: "Show the plan". */
  recapLabel?: string
  onApprove?: () => void
  /** Called with the note. The agent revises and asks again. */
  onRequestChanges?: (note: string) => void
  onStop?: () => void
  outcome?: ApprovalOutcome
  /** The note sent with "Request changes", shown on the record. */
  changesNote?: string
}

const summaries: Record<ApprovalOutcome, string> = {
  approved: "You approved this",
  "changes-requested": "You requested changes",
  stopped: "You stopped this task",
}

/**
 * A gated step the agent wants permission for: a plan before it implements, a
 * merge before it lands. Approve, send it back with a note, or stop the task.
 * For a single tool call, use `Tool` with `ToolApproval` inside a `RequestCard`.
 */
export function ApprovalCard({
  title,
  headingLevel,
  className,
  children,
  approveLabel = "Approve",
  recapLabel = "Show the request",
  onApprove,
  onRequestChanges,
  onStop,
  outcome = "approved",
  changesNote,
  state = "open",
  ...lifecycle
}: ApprovalCardProps) {
  const [requesting, setRequesting] = React.useState(false)
  const [note, setNote] = React.useState("")
  const noteRef = React.useRef<HTMLTextAreaElement>(null)

  React.useEffect(() => {
    if (requesting) noteRef.current?.focus()
  }, [requesting])

  if (state !== "open") {
    return (
      <RequestCard kind="approval" title={title} headingLevel={headingLevel} state={state} className={className}>
        <RequestBody>
          <RequestOutcome state={state} summary={summaries[outcome]} {...lifecycle}>
            {outcome === "changes-requested" && changesNote && <p className="text-pretty">“{changesNote}”</p>}
          </RequestOutcome>
          <RequestRecap label={recapLabel}>{children}</RequestRecap>
        </RequestBody>
      </RequestCard>
    )
  }

  return (
    <RequestCard kind="approval" title={title} headingLevel={headingLevel} className={className}>
      <RequestBody>{children}</RequestBody>
      {requesting ? (
        <form
          className="space-y-2 border-t px-4 py-3"
          onSubmit={(e) => {
            e.preventDefault()
            if (note.trim()) onRequestChanges?.(note.trim())
          }}
        >
          <label className="block space-y-1.5">
            <span className="text-xs font-medium text-muted-foreground">What should change? The agent revises and asks again.</span>
            <Textarea
              ref={noteRef}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              onKeyDown={(e) => e.key === "Escape" && setRequesting(false)}
              rows={2}
              placeholder="Keep the old endpoint until mobile ships 4.2…"
            />
          </label>
          <div className="flex flex-wrap justify-end gap-2">
            <Button type="button" variant="ghost" size="sm" onClick={() => setRequesting(false)}>
              Cancel
            </Button>
            <Button type="submit" size="sm" data-slot="request-primary" disabled={!note.trim()}>
              Send request
            </Button>
          </div>
        </form>
      ) : (
        <RequestActions>
          {onStop && <RequestStop onClick={onStop} />}
          <KbdGroup className={cn("hidden sm:inline-flex", !onStop && "mr-auto")} aria-hidden>
            <Kbd>⌘</Kbd>
            <Kbd>↵</Kbd>
          </KbdGroup>
          {onRequestChanges && (
            <Button type="button" variant="outline" size="sm" onClick={() => setRequesting(true)}>
              Request changes
            </Button>
          )}
          <Button type="button" size="sm" data-slot="request-primary" onClick={onApprove}>
            {approveLabel}
          </Button>
        </RequestActions>
      )}
    </RequestCard>
  )
}

export type CheckStatus = "passed" | "failed" | "running" | "skipped"

export interface MergeCheck {
  name: string
  status: CheckStatus
  /** Already formatted: "2m 14s". */
  duration?: string
}

export interface MergeSummaryProps {
  /** The branch being merged. */
  branch: string
  /** The branch it merges into. */
  base?: string
  commits?: number
  files: number
  additions: number
  deletions: number
  checks?: MergeCheck[]
  /** The files that changed most, largest first. */
  changes?: { path: string; additions: number; deletions: number }[]
  className?: string
}

const checkIcons: Record<CheckStatus, React.ReactNode> = {
  passed: <CheckCircle2Icon aria-hidden className="size-3.5 shrink-0 text-success" />,
  failed: <XCircleIcon aria-hidden className="size-3.5 shrink-0 text-destructive" />,
  running: <Spinner aria-hidden aria-label={undefined} role={undefined} className="size-3.5 shrink-0 text-info" />,
  skipped: <MinusCircleIcon aria-hidden className="size-3.5 shrink-0 text-muted-foreground" />,
}

const checkWords: Record<CheckStatus, string> = { passed: "Passed", failed: "Failed", running: "Running", skipped: "Skipped" }

/** What a merge would land: the branch, the size of the diff, the checks and the biggest files. */
export function MergeSummary({ branch, base = "main", commits, files, additions, deletions, checks = [], changes = [], className }: MergeSummaryProps) {
  const passed = checks.filter((c) => c.status === "passed").length
  return (
    <div data-slot="merge-summary" className={cn("space-y-3 text-sm", className)}>
      <p className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
        <GitBranchIcon aria-hidden className="size-4 text-muted-foreground" />
        <code className="rounded bg-muted px-1.5 py-0.5 text-xs">{branch}</code>
        <span className="text-muted-foreground">into</span>
        <code className="rounded bg-muted px-1.5 py-0.5 text-xs">{base}</code>
      </p>
      <p className="text-muted-foreground tabular-nums">
        {commits !== undefined && (
          <>
            {commits} {commits === 1 ? "commit" : "commits"} ·{" "}
          </>
        )}
        {files} {files === 1 ? "file" : "files"} · <span className="text-foreground">+{additions}</span> <span className="text-foreground">−{deletions}</span>
      </p>
      {checks.length > 0 && (
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-muted-foreground">
            Checks · {passed} of {checks.length} passed
          </p>
          <ul className="divide-y rounded-lg border">
            {checks.map((c) => (
              <li key={c.name} className="flex items-center gap-2 px-3 py-1.5">
                {checkIcons[c.status]}
                <span className="min-w-0 flex-1 truncate">{c.name}</span>
                <span className="text-xs text-muted-foreground tabular-nums">
                  {checkWords[c.status]}
                  {c.duration && ` · ${c.duration}`}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
      {changes.length > 0 && (
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-muted-foreground">Largest changes</p>
          <ul className="space-y-1">
            {changes.map((f) => (
              <li key={f.path} className="flex items-center gap-2 text-xs">
                <code className="min-w-0 flex-1 truncate">{f.path}</code>
                <span className="text-muted-foreground tabular-nums">
                  +{f.additions} −{f.deletions}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
