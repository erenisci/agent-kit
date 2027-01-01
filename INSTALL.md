# Install

You need [Claude Code](https://code.claude.com/docs), [Node.js](https://nodejs.org) 18.20 or newer (tried with 18, 20, 22 and 24) and git.

```
git clone https://github.com/erenisci/agent-kit.git
cd agent-kit
node install.mjs
node tests/check.mjs
```

It must say "Nothing broken."; a few hints below that are harmless. Then close Claude Code completely, open it again in any folder and ask: "Can you start the agent game-designer?" The answer must be yes.

The agents keep the documents and job notes of a project with [acta](https://github.com/erenisci/acta), a separate plugin. Without it `doc-keeper` stops, and the lead cannot open a job folder with `/acta:job`. In Claude Code:

```
/plugin marketplace add erenisci/acta
/plugin install acta@acta
```

## What it writes

Only to `~/.claude`, about 109 MB, and it downloads nothing:

- `agents/`: 173 agents. `skills/`: 5 skills. `library/`: the ready-made skills. `agent-kit/`: small programs, and a list of what was installed.
- `CLAUDE.md`: a block of rules between `agents:start` and `agents:end`. Your own text around it stays.
- `rules/studio.md`: your way of working. `rules/me.md`: what the agents should know about you and your computer. Fill it in; it is never overwritten and never part of the kit.
- `settings.json`, three settings: the lead can wait for an agent (`CLAUDE_CODE_FORK_SUBAGENT`), agents may read the library and `~/.claude/agent-kit` without asking, and a status line that shows how much of your plan is used, if you have none yet.

If you already had an agent with the same name, a `CLAUDE.md` or a `settings.json`, the old one is kept beside it as a `.bak` file. If `~/.claude/library` exists and is not ours, nothing is changed at all.

It does not install programs. It looks for five that several agents use (git, uv, `playwright-cli`, `gh`, `ffmpeg`) and tells you which are missing. What only one field needs, such as Blender, OrcaSlicer, PlatformIO or Arduino CLI, the agent proposes when a job needs it.

## Optional connections

Blender, Godot, Krita, Inkscape, Chrome, boards, notebooks, 3D printers and web services: [MCP.md](MCP.md). For `web-tester` also `playwright-cli install-browser webkit` and `playwright-cli install-browser firefox`: without them it can only check in Chrome.

## Newer versions

- **This kit**: `git pull`, then `node install.mjs` again. What you or an agent changed in `~/.claude` in the meantime stays. If both sides changed the same file, yours stays and ours is put into `~/.claude/agent-kit/new`. The `upgrader` merges them. Only the library is replaced as a whole.
- **Ready-made skills, MCP servers, or the versions inside a project**: say "are we up to date?". The `upgrader` proposes, you say yes.
- **One project should stay on the old state**: say so. It then gets its own copy, which wins in that folder.

## Start a project

Open a terminal in the folder of the project, type `claude`, and tell your idea. The team works from the first message, nothing has to be switched on. To be asked for speed, stops, checks and language first: `/kickoff`.

## Way of working

`/studio` shows and changes it. For one job just say it: "at the same time", "one after another", "show me each step", "you handle it", "slowly", "without checks", in any language.

## Guard for your projects

A small program that looks at every commit before it is made and stops it when a key, a password file, one of your private words or a folder of your computer is in it. In the folder of a project, in PowerShell or a Unix shell (the old Command Prompt does not know `$HOME`):

```
node "$HOME/.claude/agent-kit/guard.mjs" check          all files as they are now
node "$HOME/.claude/agent-kit/guard.mjs" history        everything ever committed: it goes along when you push
node "$HOME/.claude/agent-kit/guard.mjs" add public     anybody may see the project
node "$HOME/.claude/agent-kit/guard.mjs" add private    only you see it: looks for keys only
node "$HOME/.claude/agent-kit/guard.mjs" allow "Name"   may stand in this project, also file:<path>
node "$HOME/.claude/agent-kit/guard.mjs" remove
```

Write your private words (name, addresses, names of secret projects), one a line, into `~/.claude/agent-kit/private-words.txt`. The guard works on this computer only: after a new clone put it in again. It looks at files when you commit; messages, tags and author addresses only with `history`, so run that before the first push. It cannot read pictures and does not know a word that is not in the list.

## Test

`node tests/check.mjs` finds what no longer fits together: names, shelves, origins, installed versions. It changes nothing.

## Remove

There is no program for it. In `~/.claude`:

1. Take the guard out of each project first: `node "$HOME/.claude/agent-kit/guard.mjs" remove`. Without `agent-kit` it would stop every commit there.
2. Delete our files in `agents/` (names as in the folders of `agents/` here).
3. Delete the folders `library` and `agent-kit`, and in `skills/` the folders `research-core`, `review-core`, `work-core`, `kickoff` and `studio`. `private-words.txt` lies in `agent-kit`: keep a copy if you want it.
4. Delete `rules/studio.md`, and `rules/me.md` if you do not need it.
5. In `CLAUDE.md` delete the block from `agents:start` to `agents:end`.
6. In `settings.json` delete `CLAUDE_CODE_FORK_SUBAGENT`, the two `Read(~/.claude/...)` rules and the `statusLine` with `usage.mjs`.

The `.bak` files hold the state from before. What the agents learned for themselves lies in `agent-memory/`.
