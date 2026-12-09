# QuestionCard

An agent has stopped to ask. The same card is used wherever an agent asks: in Inbox and in the thread it came from. Answering in one place settles both.

- A request card: `card` fill, `radius-xl`, `shadow-xs`, with the kind ("Question", `info` icon) over the ask in 14px medium.
- It holds any number of questions, numbered when there are several. The card doesn't know a maximum: that belongs to the model's API. Each question is pick one (radio), pick several (checkbox, "Pick any that apply") or free text.
- An option is a full-width row with a label and an optional 12px description. Picking one tints the row with 10% `primary` and a `primary` border. Picking never sends.
- Every choice question has one text field under its options, "Add context, or answer in your own words". With options picked it is extra context; with none it is the answer. There is no separate "Other" option.
- The footer has "Stop task" on the left, then progress ("2 of 3 answered"), the ⌘↵ hint and Send. Send stays disabled until every question has a selection or text.
- After Send the card becomes a compact record: "You answered", the time, and each prompt with what you chose. For five seconds before that it shows "not sent yet" with Undo and a draining bar. If the answer fails to send, it says so and offers "Try again" and "Change it", with the answer kept.
- A reply typed into the thread's composer counts as the answer: pass it as `reply` and the record shows "You replied in the thread".

From `libs/ui/src/components/primepaw/question-card.tsx` in `@primepaw/ui`: `QuestionCard`. It is built on `RequestCard` (`request-card.tsx`), which you can use directly for anything else an agent waits on.
