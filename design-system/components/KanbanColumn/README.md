# KanbanColumn

One stage of a factory board: Todo, Plan, Implement, Review, Test or Merge.

- 288px wide (`kanban-column`), bordered, `radius-xl`, on 40% `muted`. The header has a 16px stage icon, a 14px semibold title and a `secondary` count badge.
- Cards stack with 8px gaps. An empty column shows a dashed "No cards" slot.
- While a card is dragged over it, the column gets a 60% `primary` border and a 5% `primary` fill, and a 2px `primary` bar marks the drop point.
- The footer is a ghost sm "Add card" button in `muted-foreground`.

Hand-written from `src/pages/factories-page.tsx`.
