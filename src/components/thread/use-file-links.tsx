import { useCallback, useMemo } from "react"

import { resolveFileRef, type FileRef } from "@/data/files"
import { useFiles } from "@/data/files-store"
import type { Thread } from "@/data/types"

import { FileLink } from "./file-link"
import { useThreadFiles } from "./use-file-actions"

export interface FileLinks {
  /** For `MessageResponse`: an inline code span that names one of the thread's files becomes a link to it. */
  inlineCode: (text: string) => React.ReactNode
  /** The files a tool call's input names, each once, as they were written. */
  refsIn: (input: unknown) => { text: string; ref: FileRef }[]
  open: (ref: FileRef) => void
}

/** Turns file paths in a thread's conversation into links that open the file in a tab that stays. */
export function useFileLinks(thread: Pick<Thread, "id" | "workspaceId" | "worktree"> | null): FileLinks {
  const { roots } = useThreadFiles(thread)
  const { openFile } = useFiles()
  const threadId = thread?.id

  const open = useCallback(
    (ref: FileRef) => {
      if (threadId) openFile(threadId, ref, "keep")
    },
    [threadId, openFile],
  )

  const inlineCode = useCallback(
    (text: string) => {
      const ref = resolveFileRef(roots, text)
      return ref ? (
        <FileLink title={`Open ${ref.path}`} onClick={() => open(ref)}>
          {text}
        </FileLink>
      ) : undefined
    },
    [roots, open],
  )

  const refsIn = useCallback(
    (input: unknown) => {
      const found = new Map<string, { text: string; ref: FileRef }>()
      const look = (value: unknown) => {
        if (typeof value === "string") {
          const ref = resolveFileRef(roots, value)
          if (ref) found.set(`${ref.rootId}:${ref.path}`, { text: value, ref })
        } else if (Array.isArray(value)) value.forEach(look)
        else if (value && typeof value === "object") Object.values(value).forEach(look)
      }
      look(input)
      return [...found.values()]
    },
    [roots],
  )

  return useMemo(() => ({ inlineCode, refsIn, open }), [inlineCode, refsIn, open])
}
