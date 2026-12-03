# Select

A dropdown trigger that picks one value from a short list: model, workspace, tracker.

- Trigger: 32px (28px at `sm`), 10px left and 8px right padding, a 16px `muted-foreground` chevron. Placeholder text is `muted-foreground`.
- The list is a `popover` menu with a `shadow-md` and a 10% hairline ring. Items are 14px with 6px padding, and the chosen item shows a trailing check.
- The consumer provides `options` ({value, label, icon?}) and `value`. Set `open` to render the list statically, as in documentation.
- In headers, the app strips the border until hover (`border-transparent`) so the trigger reads as text.

Hand-written from `src/components/ui/select.tsx`.
