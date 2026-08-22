# CLAUDE.md

## Project
Capstone drill — Profile Settings form, built twice to compare a vague prompt vs. a precise, verified prompt.

## Stack
- Framework: React (Vite)
- Language: TypeScript (strict mode)
- Package manager: npm
- Testing: Vitest + React Testing Library

## Commands
- `npm run dev` — start local dev server
- `npm run build` — production build
- `npm test` — run test suite

## Conventions
- Commits: Conventional Commits format only (`feat:`, `fix:`, `docs:`, `chore:`, `refactor:`, `test:`)
- Code style: functional components only, one component per file
- File naming: PascalCase for components, camelCase for utilities/hooks

## Working with Claude
- Prefer small, reviewable diffs over large rewrites
- Ask before adding new dependencies or changing project structure
- Run `npm test` before committing if logic changed

## Project rules learned (from round 1 vs round 2 comparison)
- Forms use `react-hook-form` + `zod` for validation; never hand-roll a check
  like `if (value === '')` as the only validation — it does not catch format
  errors (e.g. malformed email) or whitespace-only input.
- Every form field must have a real `<label htmlFor>`/`id` pair (not just a
  `placeholder`), plus `aria-invalid` and `aria-describedby` wired to its
  error message when invalid. A form without these fails review regardless of
  whether it "looks" done.
- Any submit handler that does async work must disable the trigger control
  and show a loading state (e.g. `disabled={isSubmitting}`) for the duration
  of the request, to prevent double-submits from rapid clicks.

See [WORKFLOW.md](WORKFLOW.md) for the full round 1 vs round 2 comparison
these rules came from.
