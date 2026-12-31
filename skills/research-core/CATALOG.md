# Catalogue of ready-made parts

Decisions of 25 December 2026. The files were read, not run, unless the note says so. What was chosen is copied into `~/.claude/library`: `sources.json` there names repository and commit, one file per shelf lists the skills. The library costs nothing until an agent opens it. Installing something else in addition needs a reason, because each installed skill costs context in every session.

| Field | Choice | Licence | Why, and what to change |
| - | - | - | - |
| Bugs in code | `/code-review`, built in | - | Finds bugs well. Does not know the request, so `reviewer` checks that part. |
| Security | `/security-review`, built in | - | Needs a git remote named origin. |
| Way of reviewing | obra/superpowers, idea adapted | MIT | "Declined to judge" list, evidence before "done". The complete package brings its own way of working and would compete with ours. |
| Design, making | pbakaus/impeccable | Apache 2.0 | Best design skill found: working commands, 63 measurable rules, "the brief wins". |
| Design, checking | `impeccable detect` | Apache 2.0 | Loads a finished program from its author: only with a fixed version and the user's yes. Run on our broken page: found the contrast fault, not the sideways scrolling and not the dead button. |
| Browser | microsoft/playwright-cli | Apache 2.0 | In use by `reviewer`. |
| Games, Godot | gamedev-skills/awesome-gamedev-agent-skills | Apache 2.0 | In the library. Concrete numbers and commands. Single skills, not all 83. |
| Games, co-op | ndragun92/gamedev-craft: `gamedev-craft-coop`, `gamedev-craft-encounters` | MIT | In the library. Numbers from released games. |
| Godot editor connection | hi-godot/godot-ai | MIT | Godot 4.7 or newer. Sends usage data by default: turn it off. |
| Games, playing and judging | PedroMCJ95/godot-studio-for-claude-code: `reviewing-game-fun`, `godot-playtest-qa` | Apache 2.0 | Ideas used. Very good measuring methods, but tied to the author's own project files and tools. Cannot be used as it is. |
| Translation | roshaw/claude-translation-agency | MIT | Ideas used. Word list first, then translation, then a hostile check. Four agents are too many for short texts. |
| Translation, stories | devguimaraesraphael/IA-translator | none found | Learn from it only. Do not copy. |
| Ads and texts | coreyhaines31/marketingskills: `ad-creative`, `copywriting`, `product-marketing` | MIT | Changes only what needs it, never invents numbers. |
| Video | remotion-dev/skills | none found in the repository | Made by the vendor. Check the terms of Remotion itself before commercial use. |
| Publishing on GitHub | qiaeru/skills-github: `committing`, `releasing`, `scaffolding-repos` | MIT | Ideas used. Commits straight to main by default and adds a Claude signature: follow the user's rules instead. |
| GitHub topics | kdeldycke/repomatic: `repomatic-topics` | GPL | Use as it is or learn from it. Do not mix its text into our files. |
| Large agent collections | VoltAgent, wshobson, agency-agents | - | Not used. Mostly roles and slogans. One reviewer there starts from "needs work" by default, which sends good work back. |
| Architecture | leomuf/ai-software-architect, idea adapted | MIT | "No pattern" as a real option, one recommendation, yes before a record. The package itself depends on its own hooks. |
| Memory of a project | erenisci/acta | MIT | In use by `doc-keeper`. |
| Writing skills and MCP servers | anthropics/skills: `skill-creator`, `mcp-builder` | Apache 2.0 | The lead uses them if installed. |
| 3D | Blender Lab's own MCP server; majidmanzarpour/blender-game-skills | GPL 3.0; MIT | Blender 5.1 or newer. It runs code inside Blender: work on copies. |
| 2D | jowinjohnchemban/kritapilot; aravindev/inkscape_mcp | MIT | |
| Video | Vincentwei1021/video-shotcraft | Apache 2.0 | |
| Java | glowienko/skills | MIT | |
| Embedded | alexex1993/mcu-skills; full-stack-skills/firmware-skills | MIT; Apache 2.0 | |
| Training models | huggingface/skills; Hanyuyuan6/remote-gpu-trainer | Apache 2.0; MIT | |
| Privacy law, Türkiye | efeketket/Turkish-Legal-Skills: `turkish-kvkk` | MIT | The only one of five that knew decision 2026/347. Prepares, a lawyer decides. |
| Security | agamm/claude-code-owasp; trailofbits/skills: `fp-check` | MIT; CC BY-SA 4.0 | |
| Steam | Vinyxsoftware/steam-release-skill | MIT | Sizes and waiting times matched Valve's pages on 25 December 2026. |
| Nothing ready found | some kinds of game design, natural Turkish, training audio models | - | Research first, then write our own. |
