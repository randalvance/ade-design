import { useEffect } from "react"
import {
  AgentAvatar,
  EntityIcon,
  PageHeader,
  SidebarInset,
  SidebarProvider,
  StatusDot,
  statusLabel,
  ThemeProvider,
  Toaster,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@primepaw/ui"

import { AppSidebar } from "@/components/app-sidebar"
import { Composer } from "@/components/chat/composer"
import { Home } from "@/components/chat/home"
import { MessageList } from "@/components/chat/message-list"
import { requestFor } from "@/data/inbox"
import { StoreProvider, useStore } from "@/data/store"
import { getLastAppHash, href, isSettingsRoute, navigate, useRoute } from "@/lib/router"
import { AgentsPage } from "@/pages/agents-page"
import { FactoriesPage } from "@/pages/factories-page"
import { GeneralSettingsPage } from "@/pages/general-settings-page"
import { InboxPage } from "@/pages/inbox-page"
import { McpPage } from "@/pages/mcp-page"
import { SkillsPage } from "@/pages/skills-page"
import { WorkspacesPage } from "@/pages/workspaces-page"

function ThreadView() {
  const { activeThread, workspaces, agents, inbox } = useStore()
  if (!activeThread) {
    return (
      <div className="flex h-svh flex-col">
        <PageHeader>
          <h1 className="text-sm font-medium">Thread not found</h1>
        </PageHeader>
        <p className="p-6 text-sm text-muted-foreground">
          This thread doesn't exist anymore. <a className="underline" href={href({ name: "home" })}>Start a new one</a>.
        </p>
      </div>
    )
  }
  const ws = workspaces.items.find((w) => w.id === activeThread.workspaceId)
  const routed = activeThread.routedTo.flatMap((id) => agents.items.filter((a) => a.id === id))
  // While a question is open, whatever you type here is your answer to it.
  const waiting = requestFor(inbox, { type: "thread", threadId: activeThread.id })

  return (
    <div className="flex h-svh flex-col overflow-hidden">
      <PageHeader>
        <div className="flex min-w-0 flex-1 items-center gap-2">
          <StatusDot status={activeThread.status} />
          <h1 className="truncate text-sm font-medium">{activeThread.title}</h1>
          <span className="hidden shrink-0 text-xs text-muted-foreground sm:inline">
            {activeThread.stopped ? "Stopped by you" : statusLabel(activeThread.status)}
          </span>
          <div className="ml-auto hidden items-center gap-3 md:flex">
            {routed.length > 0 && (
              <div className="flex -space-x-1.5">
                {routed.map((a) => (
                  <Tooltip key={a.id}>
                    <TooltipTrigger asChild>
                      <a href={href({ name: "agents", id: a.id })} className="rounded-full ring-2 ring-background" aria-label={a.name}>
                        <AgentAvatar name={a.name} color={a.color} photo={a.photo} size="sm" />
                      </a>
                    </TooltipTrigger>
                    <TooltipContent>Routed to {a.name}</TooltipContent>
                  </Tooltip>
                ))}
              </div>
            )}
            {ws && (
              <a
                href={href({ name: "workspaces", id: ws.id })}
                className="flex items-center gap-1.5 rounded-md px-1.5 py-1 text-xs text-muted-foreground hover:bg-accent hover:text-foreground"
              >
                <EntityIcon icon={ws.icon} color={ws.color} size="sm" />
                {ws.name}
              </a>
            )}
          </div>
        </div>
      </PageHeader>
      <div className="flex min-h-0 flex-1 flex-col">
        <MessageList />
        <div className="mx-auto w-full max-w-3xl px-4 pb-4">
          <Composer
            key={activeThread.id}
            autoFocus={!waiting}
            placeholder={waiting?.kind === "question" ? "Answer in your own words, or pick above…" : "Reply to Triage…"}
          />
        </div>
      </div>
    </div>
  )
}

/** Toasts sit bottom right, except where the composer is: there they move to the top, clear of it. */
function Toasts() {
  const route = useRoute()
  const composing = route.name === "thread" || route.name === "home"
  return <Toaster position={composing ? "top-right" : "bottom-right"} offset={composing ? { top: 60, right: 16 } : 16} />
}

function Workspace() {
  const route = useRoute()

  const inSettings = isSettingsRoute(route)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const mod = e.metaKey || e.ctrlKey
      if (mod && e.key.toLowerCase() === "n") {
        e.preventDefault()
        navigate({ name: "home" })
      } else if (mod && !e.shiftKey && !e.altKey && e.key.toLowerCase() === "i") {
        e.preventDefault()
        navigate({ name: "inbox", tab: "needs" })
      } else if (mod && e.key === ",") {
        e.preventDefault()
        navigate({ name: "settings" })
      } else if (e.key === "Escape" && inSettings && !e.defaultPrevented) {
        // Leave settings — but not while typing, or when a dialog/menu/popover is open.
        const el = document.activeElement
        const typing = el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement || (el as HTMLElement)?.isContentEditable
        const overlayOpen = document.querySelector('[role="dialog"], [role="menu"], [role="listbox"], [data-radix-popper-content-wrapper]')
        if (!typing && !overlayOpen) location.hash = getLastAppHash()
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [inSettings])

  return (
    <SidebarInset className="h-svh overflow-hidden">
      {route.name === "home" && (
        <div className="flex h-svh flex-col">
          <PageHeader>
            <h2 className="text-sm font-medium">New thread</h2>
          </PageHeader>
          <Home />
        </div>
      )}
      {route.name === "thread" && <ThreadView />}
      {route.name === "workspaces" && <WorkspacesPage id={route.id} />}
      {route.name === "agents" && <AgentsPage id={route.id} />}
      {route.name === "inbox" && <InboxPage tab={route.tab} id={route.id} />}
      {route.name === "factories" && <FactoriesPage id={route.id} cardId={route.cardId} />}
      {route.name === "settings" && <GeneralSettingsPage />}
      {route.name === "skills" && <SkillsPage id={route.id} />}
      {route.name === "mcp" && <McpPage id={route.id} />}
    </SidebarInset>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <TooltipProvider delayDuration={300}>
        <StoreProvider>
          <SidebarProvider>
            <AppSidebar />
            <Workspace />
          </SidebarProvider>
          <Toasts />
        </StoreProvider>
      </TooltipProvider>
    </ThemeProvider>
  )
}
