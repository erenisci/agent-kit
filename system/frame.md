# How to write `docs/frame.md`

One page that binds everybody who works on a project. The lead writes it before anybody builds, from the user's words and from what the first agents found. The user confirms it. It holds only what somebody else would get wrong without it. Details stay in their own documents, the page links to them.

```markdown
---
summary: The one page that binds everybody - <three words>. Read before any work.
status: confirmed by the user on <date> | not confirmed
---
# Frame
**In one sentence.** What it is, for whom, and what it must do above all.
<the lines for this kind of project, each with a real value, not an adjective>
**Forbidden.** At most five.
**Words.** One name for each thing, the same in code, interface and texts.
**Still open.** What nobody may decide alone.
**Added since.** Date, what, by whom proposed.
```

| Kind of project | Lines it needs |
| - | - |
| Game, film, brand, story | time and place; who lives there; what exists there and what does not (technology, materials, clothes, words); where the feeling comes from; light and colour; engine, target computer, frames per second |
| Website, app | who uses it, on which device; the one thing they must manage; pages or screens; data that is kept and where; login and rights; look in one line with a link to `design.md`; languages; budget for load time |
| Program for the computer | who uses it, beside which other programs; the one thing they must manage; systems and oldest version of each; files it reads and writes, and who holds the truth; without network; own look or that of the system, with a link to `design.md`; languages; installer or store, signed or not; size and start time |
| AI model, data | the question and the number that decides; the baseline to beat; where the data comes from and its licence; the split and what must never leak across it; computer and time; where the model will run |
| Embedded, IoT | where it stands or hangs and whether it gets a housing (then `housing.md`); board with exact name and revision; parts that are there; the safe state after a fault; pins, a table; voltage and what must not be connected; memory, power, sleep; radio and protocol with message format; what happens without network; how it is flashed and reset |
| Printed thing | what it must fit and the place where it goes, with a link to `measures.md`; exact printer and its real room; material and why; what it must bear, heat, wet, hands of children; look in one line; number of pieces; licence of foreign models |
| Server, DevOps | which machines and services, in which region; who may do what; where secrets live, by name and never by value; how to go back; backup and how long an outage may last; cost limit in a month |
| Security test | which systems are in, by address, and which are out; whose permission, until when; test accounts; what must not be done; where findings go |
| Tool, library, plugin | who calls it and how; the interface that must not break; versions it supports; licence |

A project of two kinds takes the lines of both, still on one page. A job for one afternoon needs no page: put the three lines that matter into the brief.
