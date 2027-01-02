---
summary: The same job has the same ending in every department; eight game agents were renamed on 2 January 2027, with a table of old and new names.
status: accepted
date: 2027-01-02
---
# The same job, the same ending

## Decision

The ending of an agent's name says its job, and it is the same in every department: `-developer`, `-platform-engineer`, `-ai-engineer`, `-artist-2d`, `-artist-3d`, `-motion`, `-writer`, `-video`, `-tester`, `-publisher`. The game department came first and had names of its own. Eight were changed, their work did not change:

| Old | New |
| - | - |
| game-trailer | `game-video` |
| game-storyteller | `game-writer` |
| game-modeler-3d | `game-artist-3d` |
| game-animator | `game-motion` |
| game-programmer | `game-developer` |
| game-engine-programmer | `game-platform-engineer` |
| game-network-programmer | `game-network-developer` |
| game-npc-ai | `game-ai-engineer` |

An agent without a counterpart elsewhere keeps its name, `game-level-designer` or `game-technical-artist` for example.

## Why

The user met `-trailer` in one department and `-video` in three others for the same job. Who knows one department should know the next.

## Consequences

- The installer takes the old files out of `~/.claude/agents`. What an old agent had saved in `~/.claude/agent-memory/<old name>` is not moved by it: rename the folder by hand.
- Notes in a project such as `docs/research/game-programmer.md` are not found under the new name until they are renamed.
- `tests/check.mjs` reports the old names.
