# CodeBlock

A bordered code panel with a language header, a copy button and syntax colors taken from the `syntax-*` tokens, so it recolors with the theme.

- The header is 12px `muted-foreground` on 80% `muted`, with the language or filename in mono. The body is 14px JetBrains Mono on `syntax-background`, with 16px padding.
- Line numbers are optional: 32px wide, right-aligned, at 50% `muted-foreground`.
- The app uses Shiki with a CSS-variables theme. This bundle's highlighter is a small approximation that covers keywords, strings, comments, numbers and calls.

Hand-written from `src/components/ai-elements/code-block.tsx, src/lib/syntax-theme.ts`.
