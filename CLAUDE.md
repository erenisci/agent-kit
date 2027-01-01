# agent-kit

The user's kit of Claude Code agents: a core for every project and departments for one field each. This folder is the source; `install.mjs` copies it to `~/.claude`.

## Changing the kit

1. Edit here, never in `~/.claude`. An edit there blocks later updates of that file, and in the library it is lost.
2. Run `node install.mjs`. It changes `~/.claude` for all projects.
3. Run `node tests/check.mjs`. It must say "Nothing broken."
4. Close Claude Code completely. An open session does not see new agents.

## Rules

- An agent is one file, `agents/<department>/<name>.md`. The name must be unique across departments; agents of a department start with its name, `game-`, `web-`, `mobile-`, `desktop-`, `academic-`, `embedded-`, `data-` or `print-`.
- `brain.md` must name every agent in backticks, or the lead will not choose it. When you add, rename or remove one, also search `brain.md`, `README.md`, `README.tr.md`, `MCP.md`, `INSTALL.md` and the heads of other agents: the check does not read the guides and misses names without backticks.
- Rules shared by many agents stand once, in `skills/work-core`, `review-core` or `research-core`.
- Skills of others come only through `library/`: the folder with its licence, a line on a shelf, a line in `SOURCES.md`, and an entry with the commit in `sources.json`. A skill we changed gets no entry in `sources.json`, but a line at the end of `SOURCES.md` with what we did.
- Look for the best ready-made skill before you write one.
- Removing an own skill or a file of `system/` does not remove it from `~/.claude`. Say so to the user.
- Publish, send, delete or install programs only with the user's yes.
- Kit texts are in English. Talk to the user in the language they write.
- **This repository is public.** Nothing about a person, a computer or a project of theirs goes into it: that belongs into `~/.claude/rules/me.md`. Before every commit `node tests/private.mjs` must say "Nothing personal found." Agent texts say "the user".

<!-- acta:index:start -->
## Project memory

- `docs/index.md` lists every document in one line. Before you change something, read the index and open only the documents that match.
- Decisions in force are settled. Ask before you go against one, then record the new one.
- Where a document and the code disagree about how things are done, follow the code and name the difference in your answer. Do not rewrite working code to match a document.
- `work/` is the workshop: one folder per job, plus the agent log. Open it only when a job sends you there. An agent with a job writes its notes into that job's folder, and finished work where the project keeps such things.
- After a finished piece of work, run `/acta:sync`.
- Write documents in English.
<!-- acta:index:end -->
