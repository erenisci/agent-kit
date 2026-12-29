---
summary: What is being worked on in the kit, what comes next, what is blocked and which questions are open. Read it at the start of a session.
updated: 2026-12-29
---
# Status

## Now

- Core (17 agents) and game studio (20) are written, installed and examined, each with one or two short tasks.
- Web studio (22 agents, 56 new skills, 28 connections for single projects) is written and installed (decision 0011). It has **not been examined**; the technical checks passed on 29 December 2026.
- Mobile studio (8 agents, 17 new skills) for iPhone and Android apps (decision 0012). Not examined. No phone or emulator has been connected yet.
- The kit is being made ready for its first public commit. Everything personal was moved out (decision 0010).
- Examples to look at are part of every new piece of work (decision 0009). Examined for `research-practice` and `game-artist-2d`, not yet for sound, models and game design.

## Next

- Exams of the web studio, after the user's yes.
- README, About and topics, `security`, then the first push, with the user's yes.

## Known faults

- `game-npc-ai` needed 18 minutes for a job of 10.
- `defender` tends to do more than asked. Its text now says "stay small"; that change has not been examined.

- `web-tester` has only Chrome until the engines of Safari and Firefox are installed (`INSTALL.md`).

## Open questions

- Some shelves are used by no agent, among them `embedded`. `node tests/check.mjs` names them.
