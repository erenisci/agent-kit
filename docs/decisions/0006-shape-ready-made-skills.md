---
summary: Take the best ready-made skill and shape it; write our own text only for the gap that is left.
status: accepted
date: 2026-12-26
---
# Shape ready-made skills, do not write them anew

## Decision

Look for the best existing skill, agent or tool first, take it with its licence, and fit it to our needs. Write our own text only for the gap that is left. Stars are a lead, the text decides.

## Why

The user, 25 December 2026, translated: "Let us not reinvent the wheel, let us shape the wheel." They want the best quality without wasted work. The plan of 26 December repeats that only the best skills will do.

## Consequences

- Most library skills are unchanged copies, so that `kit.mjs` can update them. The shaping happens in our agents.
- The few skills we did change are listed at the end of `library/SOURCES.md` and have no entry in `sources.json`, because an update would undo our changes.
- More skills are not better. The user finds too many a burden: adding one means asking which one can go.
