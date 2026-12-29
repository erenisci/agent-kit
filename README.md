# agent-kit

*Türkçe: [README.tr.md](README.tr.md)*

A small studio of Claude Code agents. You give an idea in one sentence. The team finds out what the idea needs, shows you, builds it in steps you can see or play, and checks it. You say yes, no, or what you dislike.

**37 agents, 193 ready-made skills on 31 shelves, 5 skills of our own.** Installed once, it works in every project.

## Start

```
node install.mjs          # copy the kit to ~/.claude
node tests/check.mjs      # must say "Nothing broken."
```

Then open a terminal in any project, type `claude`, and tell your idea. No agent has to be named.

| Say | What happens |
| - | - |
| your idea, in your own words | the lead chooses who works on it |
| `/kickoff` | you are asked about speed, stops, checks and language first |
| `/studio` | shows or changes how the agents work |
| "are we up to date?" | `upgrader` looks for newer versions and proposes |

An open session does not see new agents: close Claude Code and open it again after an install.

## The team

```
YOU  (idea, yes, no)
└── LEAD  (the Claude session you talk to; its rules are brain.md)
    │
    ├── CORE, the same in every project (17)
    │   ├── Research   researcher ─ research-papers, research-practice, research-tools
    │   ├── Plan       architect, lawyer
    │   ├── Brand      market-strategist, naming-strategist, brand-maker
    │   ├── Quality    reviewer, debugger, security, defender
    │   └── Care       doc-keeper, github-manager, translator, upgrader
    │
    └── GAME STUDIO, only for games (20)
        ├── Design     game-designer, game-level-designer, game-balance-designer, game-storyteller
        ├── Art        game-art-director, game-artist-2d, game-modeler-3d, game-animator,
        │              game-technical-artist, game-ui-designer
        ├── Code       game-programmer, game-engine-programmer, game-npc-ai, game-network-programmer
        ├── Sound      game-sound-designer
        ├── Quality    game-tester, game-performance
        └── Release    game-publisher, game-community, game-trailer
```

### Core

| Agent | For |
| - | - |
| `researcher` | broad questions, leads the three below |
| `research-papers` | what was measured, in scientific papers |
| `research-practice` | how others do it, what users love and hate |
| `research-tools` | the best skill, program, library or service |
| `architect` | how it is built, before code is written |
| `lawyer` | data, licences, terms, children, worldwide. Drafts for a real lawyer |
| `market-strategist` | who it is for, and how to reach them |
| `naming-strategist` | names |
| `brand-maker` | logo, voice, look outside the product |
| `reviewer` | checks finished work of any kind |
| `debugger` | faults the first attempt did not solve |
| `security` | holes and leaks, scan of a site on this computer |
| `defender` | closes what `security` found, hardens, backups, the first hours after a break-in |
| `doc-keeper` | the documents of a project, with acta |
| `github-manager` | everything on GitHub |
| `translator` | translation by meaning |
| `upgrader` | versions of projects, skills, programs and models |

### Game studio

| Agent | For |
| - | - |
| `game-designer` | rules, what the player feels, what enemies want |
| `game-level-designer` | rooms, routes, what is seen first |
| `game-balance-designer` | numbers, with simulations |
| `game-storyteller` | world, creatures, texts |
| `game-art-director` | the look of everything |
| `game-artist-2d` | drawings, cards, icons (Krita, Inkscape) |
| `game-modeler-3d` | models (Blender) |
| `game-animator` | movement (Blender and engine) |
| `game-technical-artist` | light, fog, shaders, effects |
| `game-ui-designer` | screens inside the game |
| `game-programmer` | the game itself |
| `game-engine-programmer` | saving, loading, builds |
| `game-npc-ai` | characters that think |
| `game-network-programmer` | several players |
| `game-sound-designer` | effects, ambience, music |
| `game-tester` | plays it and finds faults |
| `game-performance` | speed and size |
| `game-publisher` | Steam, itch.io and other stores |
| `game-community` | posts and players |
| `game-trailer` | films of the game |

Without a studio for a field, a website for example, the lead works itself, with the core and the shelves.

## How a job runs

1. **Understand.** At most one question.
2. **Find out**, where nobody knows yet.
3. **Your first yes** to a short list: what, who, in which order.
4. **Work** in small steps you can see.
5. **Check** by somebody who did not make it.
6. **Your second yes**, or what you dislike.

Agents do not see each other or your conversation. The lead gives each one a brief. An agent may ask an earlier one a question, then the lead, and only the lead asks you.

**Never without your yes:** publish, send, spend, delete, install.

## Folders

| Folder or file | What is in it |
| - | - |
| `brain.md` | rules of the lead |
| `agents/core`, `agents/game` | one file per agent |
| `skills/` | our own five: `kickoff`, `studio`, and the shared rules of the agents |
| `library/` | ready-made skills of others. A shelf (`<field>.md`) lists what fits a field |
| `system/` | helpers: updates of skills, status line, web scan, opening Krita and Blender |
| `rules/studio.md` | speed, stops and checks |
| `docs/` | what the kit is, how it is built, decisions, present state |
| `tests/check.mjs` | tells whether the parts fit together |
| [INSTALL.md](INSTALL.md), [MCP.md](MCP.md) | guide, connections to programs |
| [CREDITS.md](CREDITS.md), `library/SOURCES.md` | whose work it is |

## How good is it?

State of 26 December 2026. Each agent had one or two short questions, once.

- All of them passed, `defender`, added on the same day, included.
- 15 agents of the core were compared with plain Claude: 5 were better (`architect`, `lawyer`, `market-strategist`, `naming-strategist`, `research-practice`), 10 equal, mostly at two to four times the cost. The game studio was not compared.
- So small, clear jobs are better done by the lead alone. Agents are for long work, special programs, and a second pair of eyes.

## Whose work

The agents are our own texts, written after reading the large open collections. Of the 193 skills 182 are unchanged copies and 11 were changed by us. Each folder belongs to its author and keeps its licence; the few without a licence file are named by the check and in `library/SOURCES.md`.
