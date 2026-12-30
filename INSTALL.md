# Install

In a terminal inside this folder:

    node install.mjs

It writes to `~/.claude` only: 122 agents, 5 skills, the library of ready-made skills, a block of rules in `CLAUDE.md`, `rules/studio.md` with your way of working, `rules/me.md` for what the agents should know about you and your computer (fill it in; it is never overwritten and never part of the kit), and three settings (the lead can wait for an agent, agents may read the library and `~/.claude/agent-kit` without asking, and a status line that shows how much of your plan is used, if you have none yet). It does not install programs, it only tells you which are missing. An older `agent-packs` folder of ours can be deleted.

Close Claude Code completely, open it again, and type `/agents`. All 122 must be listed. Connections to Blender, Godot, Krita, Inkscape, Chrome and web services: `MCP.md`. For `web-tester` also `playwright-cli install-browser webkit` and `playwright-cli install-browser firefox`: without them it can only check in Chrome.

## Newer versions

- **A new zip of this kit**: run `node install.mjs` again. What you or an agent changed in the meantime stays. If both sides changed the same file, yours stays and ours is put into `~/.claude/agent-kit/new`. The `upgrader` merges them.
- **Ready-made skills, MCP servers, or the versions inside a project**: say "are we up to date?". The `upgrader` proposes, you say yes.
- **One project should stay on the old state**: say so. It then gets its own copy, which wins in that folder.

## Start a project

Open a terminal in the folder of the project, type `claude`, and tell your idea. The team works from the first message, nothing has to be switched on. To be asked for speed, stops, checks and language first: `/kickoff`.

## Way of working

`/studio` shows and changes it. For one job just say it: "at the same time", "one after another", "show me each step", "you handle it", "slowly", "without checks", in any language.

## Guard for your projects

A small program that looks at every commit before it is made and stops it when a key, a password file, one of your private words or a folder of your computer is in it. In the folder of a project:

```
node ~/.claude/agent-kit/guard.mjs check          all files as they are now
node ~/.claude/agent-kit/guard.mjs history        everything ever committed: it goes along when you push
node ~/.claude/agent-kit/guard.mjs add public     anybody may see the project
node ~/.claude/agent-kit/guard.mjs add private    only you see it: looks for keys only
node ~/.claude/agent-kit/guard.mjs allow "Name"   may stand in this project, also file:<path>
node ~/.claude/agent-kit/guard.mjs remove
```

Write your private words (name, addresses, names of secret projects), one a line, into `~/.claude/agent-kit/private-words.txt`. The guard works on this computer only: after a new clone put it in again. It cannot read pictures and does not know a word that is not in the list.

## Test

`node tests/check.mjs` finds what no longer fits together: names, shelves, origins, installed versions. It changes nothing. Results of exams stay on the computer where they ran (`tests/core/`).

## Remove

Delete our files in `~/.claude/agents` (names as in `agents/`), the folders `~/.claude/library` and `~/.claude/agent-kit`, `~/.claude/rules/studio.md`, the folders `research-core`, `review-core`, `work-core`, `kickoff` and `studio` in `~/.claude/skills`, the block between `agents:start` and `agents:end` in `~/.claude/CLAUDE.md`, and in `settings.json` `CLAUDE_CODE_FORK_SUBAGENT`, the two `Read(~/.claude/...)` rules and the `statusLine` with `usage.mjs`.
