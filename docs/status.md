---
summary: What is being worked on in the kit, what comes next, what is blocked and which questions are open. Read it at the start of a session.
updated: 2027-01-02
---
# Status

## Now

Nine groups of agents are written, installed and examined: core and eight departments, 173 agents. An exam is one or two short tasks with a hidden trap, not a proof for every kind of work.

| Group | Examined | Not tried |
| - | - | - |
| Core (17), game (20) | from 26 December 2026, all passed | examples to look at for sound, models and game design |
| Web (22) | 30 and 31 December 2026, all passed | a real payment account, a real language model, building a content panel |
| Mobile (20) | 31 December 2026, all passed. The trial app opened on a real Android phone and a real iPhone | numbers on an iPhone, because that needs a Mac |
| Desktop (20) | 31 December 2026, all passed, two on the second round, on Windows 11 | running the installer, a signed or Store build, macOS, Linux, a screen reader |
| Academic (23) | 31 December 2026, all passed | a long text such as a thesis chapter, the guide of a real institute |
| Embedded (16) | 1 January 2027, all passed | a real board |
| Data (20) | 1 January 2027, all passed | training on Kaggle or Colab |
| Print (15) | 1 January 2027: five everyday wishes, done by three of the agents, all passed and sliced | a real print, the other 12 agents |

On 1 January 2027 the texts of all agents were read once more, licences, guides and a clean installation were checked.

Public since 1 January 2027: [github.com/erenisci/agent-kit](https://github.com/erenisci/agent-kit). No release and no version number yet. On GitHub the installation passed on Ubuntu, Windows and macOS. No agent has worked on Linux or macOS yet.

Software without a department (command line tools, libraries, algorithms, several servers, cloud) has the shelf `software` since 1 January 2027, and the lead has an order for it. It has no agents of its own. The READMEs no longer list what was not tried; that stands only here.

## Next

- Real work with the three newest departments.
- A first release, with a CHANGELOG, once strangers use the kit or before a change that breaks an older installation.

## Known faults

- `game-ai-engineer` needed 18 minutes for a job of 10.
- `defender` tends to do more than asked. Its text now says "stay small"; that change has not been examined.

## Open questions

- None.
