---
name: kickoff
description: Starts a project with the studio - asks how the agents should run, explains every choice in the user's language, saves it for this project, then turns the idea into a plan. Use when the user types /kickoff or wants to start a project and be asked.
argument-hint: "[the idea in one sentence] [settings, if already known]"
---
# Start a project

Speak the language of the message that came with the command, or of the conversation before it. Nothing to go by: the language in `~/.claude/rules/me.md`, otherwise English. Translate everything below, the options too. Plain words, no names of files or agents.

1. **What is already said?** Take the idea and any settings from the arguments and the conversation. Never ask for something they have already answered. If this folder already has `.claude/rules/studio.md`, say in one line what holds and ask only whether it stays.
2. **Ask the rest in one go** with the question tool. Each option gets a description of what happens and what it costs. Put the value of `~/.claude/rules/studio.md` first and mark it as the usual one.

| Question | Options (value) and what to explain |
| - | - |
| How fast? | One after another (`queue`): easy to follow. Side by side (`parallel`): done sooner, up to four at once, the plan is used up faster. Slowly (`slow`): one at a time, pauses when much of the plan is used and goes on by itself, the session has to stay open. |
| When do I stop and show you? | At the plan and at the result (`milestones`). After every step (`step`): most control, most waiting. Only at the plan (`free`): I decide the rest and list my guesses. |
| Who checks? | Every result (`full`): best quality, most tokens. Once at the end (`final`): cheaper, faults show up late. Nobody (`off`): cheapest, for trials. |
| Language of the project? | English (the usual). English, and the user's language as the second. The user's language only. |

   Only if they chose slowly: ask at how much of the 5-hour and the weekly limit to pause, 50 and 80 percent first.
3. **Save** to `.claude/rules/studio.md` in this project, in the form of the file for all projects, title `# How my agents run in this project (wins over the settings for all projects)`, with the lines `- pace:`, `- stops:`, `- checks:`, `- language:`, and for slowly `- slow limits: 5h 50, 7d 80`. It holds from now on in this session too.
4. **The idea.** Not told yet: ask for it in one open sentence, no form. Then go on as in "From idea to result": understand, plan, first yes. If the folder has no documents of acta, set them up with `acta:start` once the plan is accepted, not before.
5. End the start with one line on what holds, and that `/studio` changes it at any time.
