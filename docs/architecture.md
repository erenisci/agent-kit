---
summary: The parts of the kit, how the installer brings them to ~/.claude, how a request travels, who may call whom, commands, and what not to edit by hand.
updated: 2027-01-01
---
# Architecture

The kit is a folder of texts and a few Node scripts without dependencies. `install.mjs` copies it to `~/.claude`, where Claude Code loads it in every project. The kit is the source, `~/.claude` is the result.

## Parts

| In the kit | Its one job | Where it is installed |
| - | - | - |
| `brain.md` | Rules of the lead: who exists, how work runs, what needs a yes | The block between `agents:start` and `agents:end` in `~/.claude/CLAUDE.md` |
| `agents/<department>/` | One file for each agent. Departments today: `core`, `game`, `web`, `mobile`, `desktop`, `academic`, `embedded`, `data`, `print` | `~/.claude/agents/`, without the department folders |
| `skills/` | Five own skills. `work-core`, `review-core` and `research-core` are the shared rules of makers, reviewers and researchers, loaded by the agents. `/kickoff` and `/studio` are for the user | `~/.claude/skills/` |
| `library/` | Ready-made skills of others. A shelf, `<field>.md`, lists the ones for a field; an agent opens the one or two that fit | `~/.claude/library/` |
| `system/` | `frame.md`, `school.md`, `housing.md` and `github-files.md` are reference pages. `transcribe.py` types out recordings. `kit.mjs` updates, rolls back or pins library skills. `usage.mjs` is the status line and saves the used part of the plan. `webscan.mjs` scans localhost with ZAP. `examples.mjs` collects pictures, film frames, sounds and 3D for makers to look at (needs ffmpeg). `program.mjs` opens Krita or Blender for an agent and closes what it opened. `connect.mjs` connects one project to one program or service through MCP, with a fixed version. `guard.mjs` stops commits that carry a key or something personal, in any project where it was put in; own words: `~/.claude/agent-kit/private-words.txt` | `~/.claude/agent-kit/` |
| `rules/studio.md` | First values for pace, stops and checks | `~/.claude/rules/studio.md`, only if it is missing |
| `rules/me.example.md` | Empty form for what is true of one person and one computer | `~/.claude/rules/me.md`, only if it is missing |
| `tests/check.mjs` | Tells whether the parts fit together | not installed |
| `tests/guard.mjs` | Tries the guard with made-up keys and words | not installed |
| `tests/private.mjs` | Runs `guard.mjs` on the kit itself, with the files that never belong in it | not installed |

`README.md` and `README.tr.md` are the way in and hold numbers (agents, skills) that change with the kit. `INSTALL.md` is the guide for the user, `MCP.md` lists connections to programs, `CREDITS.md` and `library/SOURCES.md` say whose work it is. `library/NOTICES.md` and `library/licenses/` carry the notices the copied skills need. In `.github/`, `SECURITY.md` says how to report a hole and `workflows/check.yml` installs the kit on a fresh computer and runs `tests/check.mjs` after every push.

## How a request travels

```mermaid
flowchart TD
  User -->|idea, yes, no| Lead["Lead: the Claude session with brain.md"]
  Lead -->|brief| Maker["Maker: core or department"]
  Lead -->|broad question| Researcher[researcher]
  Researcher --> Specialists["research-papers, -practice, -tools"]
  Researcher -->|page in docs/research| Lead
  Maker -->|result and report| Lead
  Lead -->|request, brief, path, report| Checker["Checker: reviewer, or the tester or art director of the department"]
  Checker -->|PASS or SEND BACK| Lead
  Lead -->|result to see or try| User
```

- The lead is no agent file. It is the Claude session the user talks to.
- Agents do not see each other or the conversation. The brief is all they know.
- Only the lead starts agents, with one exception: `researcher` may start the three research specialists. The other agents have the `Agent` tool switched off in their head.
- An agent may ask an earlier one a question with `SendMessage` if the brief gives its ID. After that it asks the lead, and only the lead asks the user.
- `reviewer` checks work of any kind. In a department its tester (`game-tester`, `web-tester`) checks what runs and its art director what is seen. The lead repeats the findings of `security` itself.
- After two rounds of sending back, the user decides.
- `security` finds, `defender` repairs, `security` looks again.

## Where knowledge lives

| Knowledge | Place |
| - | - |
| How the team works | `brain.md` |
| How one kind of agent works | the matching shared skill in `skills/` |
| Method of one agent | its file in `agents/` |
| Method for one subject | `library/` |
| Facts of a project | `docs/` of that project, in the layout of acta |
| Notes of a job | `work/<job>/` of that project |
| What an agent learned for all projects | `~/.claude/agent-memory/<agent>/`, not part of the kit |

## Install and check

- `node install.mjs` installs or updates. Then close Claude Code completely: an open session does not see new agents.
- `node tests/check.mjs` changes nothing and ends with code 1 if something is broken. It checks names, shelves, connections, origins in `SOURCES.md`, and that installed agents equal the kit. It does not compare the installed `brain.md`, skills, `system/` or library, and it does not read `sources.json`, `INSTALL.md` or `MCP.md`.
- There is no automatic test of how well an agent works. That takes an exam: a task with a known answer.

## How the installer treats changes

It remembers a hash of every file it installed, in `~/.claude/agent-kit/installed.json`.

- **Agents, own skills, `system/` and the block of `brain.md`**: a file changed only in `~/.claude` stays. If both sides changed, the installed one stays and the new one goes to `~/.claude/agent-kit/new`. So an edit in `~/.claude` blocks later updates of that file until somebody merges them.
- **Library**: the whole folder is replaced. Edits by hand and skills added only there are lost. Versions chosen with `kit.mjs` are kept.
- **An agent removed from the kit** is moved to `~/.claude/agent-kit/old`. A removed own skill or `system/` file stays installed and has to be deleted by hand.
- **`settings.json`**: it sets `CLAUDE_CODE_FORK_SUBAGENT` to 0 so that the lead can wait for an agent, adds two read permissions, and adds the status line if there is none.

## Never by hand

- Anything the kit installed in `~/.claude`, except `rules/studio.md` and `rules/me.md`, which belong to the user.
- `installed.json`, and the commits in an installed `sources.json`: `kit.mjs` and the installer compare them.
- `docs/index.md` and the acta block in `CLAUDE.md`: acta writes them.
