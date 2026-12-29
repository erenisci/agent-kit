---
summary: Why debugger, translator and upgrader are in the core: an agent belongs there if every kind of project needs it.
status: accepted
date: 2026-12-26
---
# What every project needs is core

## Decision

`debugger`, `translator` and `upgrader` belong to the core and not to a studio. There is no separate translator for games.

## Why

- `debugger`: hard faults come in every project with code, and the game studio has nobody for them.
- `translator`: every project is English first and Turkish second.
- `upgrader`: the user decided that it stays in the core. Their reason is not written down.

The places of `debugger` and `translator` were the lead's proposal. The user was told and can still say no.
