# Helping with agent-kit

One person looks after this kit, so nobody can promise you when an answer comes. Please open an issue before you write a pull request: then you do not work for nothing.

## What helps most

- **An agent did badly.** Send the sentence you typed, what came out and what you expected.
- **Results from where nobody has tried it**: an agent at work on macOS or Linux, a real board, a real print, an iPhone. "It worked" is a result too. What is still open stands in the README under [How good is it?](README.md#how-good-is-it)
- **A better ready-made skill** than one in the library, with its address and its licence.
- **Faults in the guides**, and in the Turkish of [README.tr.md](README.tr.md).

[Open an issue](https://github.com/erenisci/agent-kit/issues/new/choose) for each of them. A security hole goes into a [private report](.github/SECURITY.md), never into an issue.

## What is not wanted now

- New departments.
- New agents, or new texts for agents, that nobody has tried on a real task.
- Anything about a person, a computer or a project of theirs. This repository is public.

## Set up

You need git and [Node.js](https://nodejs.org) 18.20 or newer. There is nothing else to install.

`node install.mjs` writes to `~/.claude` and changes Claude Code for all your projects. To try a change without touching your own set-up, give a **new** terminal window a home folder that you can throw away. Close the window afterwards.

macOS, Linux, Git Bash:

```
export HOME="$(mktemp -d)"
export USERPROFILE="$HOME"
```

PowerShell, on Windows only:

```
$env:USERPROFILE = Join-Path $env:TEMP "agent-kit-try"
```

Then, in the folder of the kit:

```
node install.mjs          # copies the kit into that home folder
node tests/check.mjs      # must say "Nothing broken."
node tests/guard.mjs      # must say "The guard keeps its promises."
```

Run `install.mjs` again after every change, because `check.mjs` compares the installed agents with yours. To try an agent at work, install into your real home and open Claude Code again.

Before you commit, in a normal terminal:

```
node tests/private.mjs    # looks for keys, home folders, your login name and your mail address
```

It reads the whole kit. If your login name is an everyday word such as "dev", it also reports places in the library that have nothing to do with you. Then only the files you changed count.

## Rules for a change

- Change the files here, never in `~/.claude`.
- Texts of the kit are in English. [README.md](README.md) and [README.tr.md](README.tr.md) say the same, line by line. If you do not write Turkish, say so in the pull request.
- An agent is one file, `agents/<department>/<name>.md`, and its name begins with the department, except in the core. [brain.md](brain.md) has to name it. After a new name, also search the two READMEs, [MCP.md](MCP.md), [INSTALL.md](INSTALL.md) and the other agents.
- Rules that many agents share stand once, in `skills/work-core`, `skills/review-core` or `skills/research-core`.
- A skill of somebody else comes in through `library/` only: its folder with the licence, a line on a shelf, a line in [library/SOURCES.md](library/SOURCES.md), and an entry with the commit in `library/sources.json`. A skill that was changed gets no entry there, but a line at the end of `SOURCES.md` that says what was changed.

[CLAUDE.md](CLAUDE.md) has all the rules, [docs/index.md](docs/index.md) the decisions behind them.

## How a change gets in

1. An issue, and a yes to the idea.
2. A pull request with one change in it. For the text of an agent: the sentence you typed and what came out, before and after.
3. GitHub installs and checks the kit on Ubuntu, Windows and macOS.
4. The owner reads it and decides.
