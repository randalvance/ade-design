# KanbanCard

A work item on a factory board: title, labels, ticket, last update and the agent working on it.

- `card` fill, `radius-lg`, 12px padding, `shadow-xs`. Hover turns the border to 50% `ring`. It is draggable (grab cursor; 40% opacity while dragging).
- An active card (an agent is working on it) gets a 2px `info` left rule and a pulsing `info` dot on the agent avatar.
- Labels are outline Badges at 11px. The ticket (#1436, PAW-84) is 11px mono. The time is relative and tabular (12m, 2d).
- Cards in Merge show a `success` check labelled "Ready".

From `libs/ui/src/components/primepaw/kanban.tsx` in `@primepaw/ui`: `KanbanCard`.
