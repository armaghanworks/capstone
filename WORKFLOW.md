# Workflow Comparison: Round 1 (Vague) vs Round 2 (Precise + Verified)

## The prompts

**Round 1:** "Build a settings form with validation." One sentence, no stack, no
constraints, no example behavior. First output accepted as-is.

**Round 2:** A prompt with the exact stack (React + TS + Vite), a field list
with concrete rules (name min length, email format), explicit UI requirements
(inline errors, disabled/loading state on submit, focus management), a list of
edge cases to handle, and a verification step: "write it, then write tests and
run them."

## Correctness

Round 1's `handleSubmit` only checks `name === '' || email === ''`. It never
checks email *format* — `a`, `x@`, or `asdf` all pass as "valid" and get
`alert('Saved!')`. It also never trims input, so a name of `"   "` (all
spaces) passes the empty-string check and submits successfully. This is the
specific mistake I caught: **round 1 has no real validation at all, just an
empty-string guard**, despite the prompt explicitly asking for "validation."

Round 2 uses a `zod` schema (`settingsSchema.ts`) with `.trim()` on both
fields, `min(2)` on name, and `.email()` on email — so whitespace-only names
and malformed emails are rejected before submit ever fires. This is backed by
six Vitest + Testing Library tests, all passing (`npm test`), covering: empty
submit, invalid email, whitespace-only name, aria-invalid state, successful
submit, and button-disable-during-submit.

## Accessibility

Diffing the two `SettingsForm.tsx` files directly: round 1 has no `<label>`
elements at all (just `placeholder` text, which screen readers don't reliably
announce as a persistent label), no `aria-invalid`, and no `aria-describedby`
linking an input to its error text — because there's no error text; failures
just trigger a generic `alert()`. Round 2 adds explicit `<label htmlFor>` /
`id` pairs, `aria-invalid` toggled per field, `aria-describedby` pointing at
`role="alert"` error paragraphs, and `setFocus()` moving keyboard focus to the
first invalid field on failed submit. None of this was in the round 2 prompt's
literal wording beyond "accessible" — the model filled in the standard pattern
once given the constraint, but it would not have appeared at all without that
one line in the prompt.

## Edge cases

Round 1 handles zero edge cases beyond "field is not an empty string." It has
no submitting/loading state, so rapid double-clicking `Save` fires
`console.log` and `alert()` multiple times with no debounce or disable — a
real double-submit bug in anything wired to a real API. Round 2 explicitly
disables the button and swaps its label to "Saving…" while `isSubmitting` is
true, which is asserted directly in the "disables the save button while
submitting" test.

## Review effort

Round 1 took under a minute to produce and looked fine at a glance — that's
exactly the trap. Reading it closely (and specifically checking it against
the word "validation" in my own prompt) took another few minutes and turned
up the missing email-format check and the whitespace bug. Round 2 took
noticeably longer to prompt (I had to actually think through fields, edge
cases, and what "accessible" should mean concretely) and longer to generate,
since it included a schema file, the component, and a full test file. But
total time — prompt + reading + fixing — was shorter for round 2: I read the
diff, ran `npm test`, saw six green checks, and moved on. Round 1's total time
was the one-minute prompt plus an open-ended amount of manual review I'd have
to redo myself to catch what the tests would have caught automatically.

## Takeaway

The lesson isn't "round 2 is better code" — it's that round 2 converts my
review time into machine-verified checks I don't have to re-derive by eye
every time. Round 1 shifts all the verification burden onto me, silently.
