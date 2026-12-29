---
summary: The check for keys and personal things is a program in system/guard.mjs that can be put into any project as a pre-commit hook, not an agent.
status: accepted
date: 2026-12-29
---
# A guard for every project

## Decision

`system/guard.mjs` holds the check that so far only watched the kit. With the user's yes it goes into a project as a git hook, in one of two strengths: `public` looks for keys, private words and home folders, `private` only for keys. `tests/private.mjs` uses the same program.

## Why

What was pushed once stays in copies, so it has to be stopped before the commit. A program does this the same way every time, in seconds and without tokens; an agent would be slow and could miss a word. Finding what needs judgement stays with `security`, cleaning up with `github-manager`.

It reads what is staged, not the file on the disk: the two can differ.

## Consequences

- The hook, the strength and the allowed words live in `.git` of the project: they are not published and are missing in a new clone.
- `git commit --no-verify` goes around it. Agents may not use that.
- A project with a hook folder of its own (`core.hooksPath`) is not changed; the program says which line to add.
