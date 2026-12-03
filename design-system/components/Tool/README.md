# Tool

A collapsible record of one tool call: a wrench, the tool name, a status badge and a chevron.

- Bordered with `radius-md`; the header has 12px padding. The status badge is `secondary` and pill-shaped: Pending, Running (the clock pulses), Awaiting Approval (`warning`), Completed (`success`), Error (`destructive`), Denied (`warning`).
- Open, it shows "PARAMETERS" and "RESULT" overlines over 12px mono payloads on 50% `muted`. Errors use 10% `destructive` with `destructive` text.
- It is collapsed by default. Open it by default when the call failed, as the message list does.
- The consumer provides `name`, `state`, `input`, and `output` or `errorText`.

Hand-written from `src/components/ai-elements/tool.tsx`.
