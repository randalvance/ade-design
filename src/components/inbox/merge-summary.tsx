import { CheckCircle2Icon, GitBranchIcon, MinusCircleIcon, XCircleIcon } from "lucide-react"
import type * as React from "react"
import { cn, Spinner } from "@primepaw/ui"

import type { CheckStatus, MergeInfo } from "@/data/types"

const checkIcons: Record<CheckStatus, React.ReactNode> = {
  passed: <CheckCircle2Icon aria-hidden className="size-3.5 shrink-0 text-success" />,
  failed: <XCircleIcon aria-hidden className="size-3.5 shrink-0 text-destructive" />,
  running: <Spinner aria-hidden aria-label={undefined} role={undefined} className="size-3.5 shrink-0 text-info" />,
  skipped: <MinusCircleIcon aria-hidden className="size-3.5 shrink-0 text-muted-foreground" />,
}

const checkWords: Record<CheckStatus, string> = { passed: "Passed", failed: "Failed", running: "Running", skipped: "Skipped" }

/** What a merge would land: the branch, the size of the diff, the checks and the biggest files. */
export function MergeSummary({ branch, base = "main", commits, files, additions, deletions, checks = [], changes = [], className }: MergeInfo & { className?: string }) {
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
