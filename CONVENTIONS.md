# Conventions

These are rules. No lint rule, hook or CI check enforces them, so nothing will
stop a change that breaks one: following them is up to whoever makes the change,
person or agent. Don't bypass a rule because nothing catches it. If a change
can't follow one, say so before going ahead rather than working around it.

## Pull requests

- **Keep each PR under 300 lines**, not counting tests and generated files
  (lockfiles, build output). Split a larger change into a native GitHub stack.
- **Keep churn in a stack to a minimum, and keep `main` green**: every PR in a
  stack merges on its own with the tests and checks passing.
- **Test every change thoroughly.**

## Code

- **Prefer pure functions over immutable plain data.** No metaprogramming.
- **Lazy-load code as much as possible**, and split it by route.
- **Render as much as possible statically, at build time.**
- **Don't use `localStorage` or `sessionStorage`.**

## Audits

- **Write and audit all Svelte code with the Claude Svelte plugin**
  (`svelte@svelte`, from `sveltejs/ai-tools`).
- **Audit all code with Modern Web Guidance**
  (`modern-web-guidance@googlechrome`).

Both plugins are enabled for this repository in `.claude/settings.json`.
