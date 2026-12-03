# Icon

Lucide line icons on a 24px grid with a 2px round stroke. They are the only icon set in Primepaw.

- The first 30 are the curated set a person can pick for a workspace or factory. The rest are UI glyphs the app uses (chevrons, mic, send arrow, status circles).
- Sizes: 16px by default; 14px inside sm buttons and code-block actions; 12px in badges and xs buttons.
- They inherit `currentColor`. Use `muted-foreground` for decorative icons beside text and `foreground` for actionable ones.
- Pass `label` when the icon carries meaning on its own (it renders `role="img"`); otherwise it is `aria-hidden`.

Hand-written from `src/lib/icons.ts (lucide-react 1.70)`.
