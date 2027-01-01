---
summary: What is being worked on in the kit, what comes next, what is blocked and which questions are open. Read it at the start of a session.
updated: 2027-01-01
---
# Status

## Now

- Core (17 agents) and game department (20) are written, installed and examined, each with one or two short tasks.
- Web department (22 agents, 60 new skills, 32 connections for single projects) is written and installed (decision 0011). Examined on 30 and 31 December 2026, all 22 passed: nine with a part of a real site, thirteen with one short question. Its trial site opened on a real Android phone. Never tried: an iPhone, a real payment account, a real language model, building a content panel.
- Mobile department (20 agents, 24 new skills) for iPhone and Android apps (decision 0012), and desktop department (20 agents, 20 new skills) for programs on Windows, macOS and Linux (decision 0014). Mobile examined on 31 December 2026, all 20 passed, in the browser and with tests only. Desktop examined on 31 December 2026, all 20 passed, two of them on the second round, on one Windows 11 computer; not tried: running the installer, a signed or Store build, macOS, Linux, a screen reader. On the same day the trial app, a list of 1,200 rows and the trial site ran on a real Android phone; one fault of a swipe was found there and repaired. The app then opened on a real iPhone too, without numbers, because that needs a Mac; the tools of the desktop tester were tried with a small Electron program.
- Academic (23 agents, 53 new skills, 2 connections) is written and installed (decision 0016). All 23 examined on 31 December 2026, all passed. Recordings go through `system/transcribe.py` (faster-whisper, model large-v3). Tried: the thesis centre, TR Dizin, DergiPark, the check of sources, the Turkish APA check. Not tried: a long text such as a thesis chapter, and the guide of a real institute.
- Embedded (16 agents), data (20) and print (15), with 85 new skills and 13 connections, are written and installed (decision 0018). Examined on 1 January 2027: embedded 16 of 16 and data 20 of 20 passed, one short question each; print with five everyday wishes, done by three of its 15 agents, all passed and the models sliced with OrcaSlicer. Not tried: a real board, a real print, training on Kaggle or Colab, the other 12 print agents.
- Skills that no agent used (training models, data analysis, desktop programs, tools for building skills) left the kit on 29 December 2026: 16 skills, four shelves.
- The kit is being made ready for its first public commit. Everything personal was moved out (decision 0010).
- Examples to look at are part of every new piece of work (decision 0009). Examined for `research-practice` and `game-artist-2d`, not yet for sound, models and game design.

## Next

- All exams, the choices of the user and the trials on a real Android phone and iPhone are done (31 December 2026). Texts of all agents read and repaired, clean installation tried.
- The three new departments are examined, their licences checked, the guides brought up to date, and the whole read by `reviewer` in three rounds (1 January 2027). Left: `security`, then the first push, with the user's yes. About and topics after it.

## Known faults

- `game-npc-ai` needed 18 minutes for a job of 10.
- `defender` tends to do more than asked. Its text now says "stay small"; that change has not been examined.

## Open questions

- None.
