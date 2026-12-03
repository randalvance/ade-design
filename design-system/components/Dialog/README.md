# Dialog

A modal for confirmations and short forms, centered over a 10% black backdrop with a 4px blur.

- Panel: `popover`, `radius-xl`, 16px padding, 384px max width, a 10% hairline ring and a ghost icon-sm close button top right.
- The title is a question ("Delete “Reviewer”?"). The description says what else is affected and whether it can be undone.
- The footer strip (50% `muted`, top border) holds the actions, right-aligned: Cancel (`outline`) and then the action. Use `destructive` for deletes.
- This preview renders the dialog inline. Pass `inline={false}` to fix it over the viewport.

Hand-written from `src/components/ui/dialog.tsx, src/components/manage/confirm-delete.tsx`.
