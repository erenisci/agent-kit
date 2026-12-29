---
summary: github-manager looks after GitHub for every project and belongs to the core; Steam and other stores belong to the studio.
status: accepted
date: 2026-12-26
---
# GitHub apart from stores

## Decision

`github-manager` belongs to the core and looks after everything on GitHub: README and the other files GitHub knows, About, topics, releases. Steam, itch.io and other stores belong to `game-publisher` in the game studio.

## Why

The user wanted a GitHub agent of its own that belongs to no studio and knows the whole set of repository files, not only the README. Why stores are kept apart is not written down.

## Consequences

It takes the facts about a project from the documents of `doc-keeper`, through the lead. It writes only the files a project needs; `docs/research/github-manager.md` says when that is.
