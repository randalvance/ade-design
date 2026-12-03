# Message

One turn in a thread. The user's turn is a `secondary` bubble on the right; the assistant's is plain text on the left under an author line.

- The user bubble has `radius-lg` and 12px × 16px padding. Assistant text is 14px `foreground` with no bubble.
- The author line is an AgentAvatar (sm) and the agent's name, 12px medium `muted-foreground`.
- Actions (copy, retry, thumbs up, thumbs down) are 28px ghost icon buttons with 14px glyphs. In the app they appear on hover.
- Turns stack with 24px gaps in a column at most 768px wide (`content-thread`).
- Agents write plainly and specifically: name the workspace, the file and the number ("checkout.spec.ts failing 6 times"), then say what happens next.

Hand-written from `src/components/ai-elements/message.tsx, src/components/chat/message-list.tsx`.
