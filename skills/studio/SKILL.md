---
name: studio
description: Shows or changes how the agents run - one after another, side by side, slowly, with or without stops and checks. Use when the user types /studio or wants another way of working from now on.
argument-hint: "[sırayla | aynı anda | yavaş] [adım adım | serbest] [denetimsiz]"
---
# Settings of the studio

For the start of a project there is `/kickoff`, which asks everything. Three settings, one value each, in a file that is loaded at the start of every session:

- this project: `.claude/rules/studio.md`
- all projects: `~/.claude/rules/studio.md`. The project's file wins.

| Setting | Value | The user says | Meaning |
| - | - | - | - |
| pace | `queue` | sırayla | One agent after another. |
| | `parallel` | aynı anda, hepsini birden | What does not depend on each other runs side by side. |
| | `slow` | yavaş yavaş, tokenim bitmesin | One after another, pauses when much of the plan is used. |
| stops | `milestones` | normal | Stops for the plan and for the result. |
| | `step` | adım adım, her adımı göreyim | Stops after every agent. |
| | `free` | sen hallet, yapar zaten | Goes on to the end after the plan. |
| checks | `full` | her şeyi denetle | Every result goes to its reviewer. |
| | `final` | sonunda denetle | One review of the finished whole. |
| | `off` | denetimsiz | No reviewer. |

1. Read both files and say in the language they write what holds now.
2. If they already said what they want, set it. Otherwise ask with the question tool, one question for each setting, the present value first.
3. Ask whether it is for this job, this project or all projects, unless they said it. "This job" is not written down.
4. Write the file in the same form as the existing one, all lines that are there. In a project the title is `# How my agents run in this project (wins over the settings for all projects)`. For `slow` add `- slow limits: 5h 50, 7d 80` with their numbers if they gave any.
5. Follow the new values from now on, and confirm in one sentence.
