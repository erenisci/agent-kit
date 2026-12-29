---
summary: The kit is public and general; everything about one person or one computer stays in ~/.claude/rules/me.md, and a check refuses it in the repository.
status: accepted
date: 2026-12-29
---
# A public kit, a private person

## Decision

The texts of the kit speak of "the user". Name, country, second language, hardware and habits stand in `~/.claude/rules/me.md`, which the installer creates empty and never overwrites. Job notes (`work/`), exam results (`tests/core/`) and `docs/private/` are ignored by git. `tests/private.mjs` runs before every commit.

## Why

The kit goes to GitHub, and what was made for one person must not go with it. Kept apart, the same kit also fits anybody else.

## Consequences

- A rule that is only true for one person never goes into an agent. Agents read it from `me.md`.
- This replaces the earlier wish to keep the folder without git.
