# agent-kit

*Türkçe: [README.tr.md](README.tr.md)*

A team of 173 agents for [Claude Code](https://code.claude.com/docs), for people who work alone. Say in one sentence what you want: a game, a website, a phone app, a program, a paper, a device, an answer from data, a 3D print. The team finds out what it needs, shows you a plan, builds it in steps you can see or try, and has each step checked by somebody who did not make it. You say yes, no, or what you dislike.

An **agent** (Claude Code says subagent) is a Claude with a job of its own, such as drawing, testing or law. You never have to know their names: the Claude you talk to, the **lead**, chooses them.

## Start

You need Claude Code, [Node.js](https://nodejs.org) 18.20 or newer, and git. In a terminal:

```
git clone https://github.com/erenisci/agent-kit.git
cd agent-kit
node install.mjs          # copies the kit to ~/.claude
node tests/check.mjs      # must say "Nothing broken."
```

The agents keep the documents of a project with [acta](https://github.com/erenisci/acta), a plugin that is not part of this kit. In Claude Code:

```
/plugin marketplace add erenisci/acta
/plugin install acta@acta
```

Close Claude Code completely, because an open session does not see new agents. Then open a terminal in the folder of any project, type `claude`, and tell your idea in your own language.

| Say | What happens |
| - | - |
| your idea, in your own words | the lead chooses who works on it |
| `/kickoff` | you are asked about speed, stops, checks and language first |
| `/studio` | shows or changes how the agents work |
| "at the same time", "one after another", "slowly" | changes the speed for this job only |
| "show me each step", "you handle it", "without checks" | changes stops and checks for this job only |
| "are we up to date?" | `upgrader` looks for newer versions and proposes |

**Before you install:**

- It changes Claude Code for **all** your projects: it adds a block of rules to `~/.claude/CLAUDE.md`, the agents, a library of about 107 MB, and three settings. Files of yours that it changes are copied first. [INSTALL.md](INSTALL.md) lists everything and says how to remove it.
- Some jobs need more programs, such as Blender, OrcaSlicer or the tools for a board. The agents name them and install nothing without your yes.
- Agents use more of your plan: in our comparison mostly two to four times what plain Claude used. For small jobs they are not better: see [How good is it?](#how-good-is-it)
- It was made and tried on Windows 11. On Linux (Ubuntu) only the installation was tested, no agent has worked there yet. On macOS nothing was tested: GitHub had no machine free.

## How a job runs

1. **Understand.** At most one question.
2. **Find out**, where nobody knows yet.
3. **Your first yes** to a short list: what, who, in which order.
4. **Work** in small steps you can see.
5. **Check** by somebody who did not make it.
6. **Your second yes**, or what you dislike.

Agents do not see each other or your conversation. The lead gives each one a brief. An agent may ask an earlier one a question, then the lead, and only the lead asks you.

**Never without your yes:** publish, send, spend, delete, install. This is a rule in the texts, not a lock. The lock is Claude Code itself, which asks before it runs a command: leave that on.

**Before anything goes to GitHub** a guard can stand in the project: it stops every commit that carries a key or something personal. [INSTALL.md](INSTALL.md#guard-for-your-projects) says how.

## How good is it?

State of 1 January 2027. Except for 12 of the print agents, every agent was examined once, most of them with one or two short questions. All of these passed, two of them only in the second round. That is a first test, not a proof for long work.

| Department | How it was examined | Not tried yet |
| - | - | - |
| Core (17) | 26 December 2026, one or two questions each | two of them against plain Claude |
| Game (20) | 26 December 2026, one or two questions each | working from example sounds, models and games |
| Web (22) | 30 and 31 December 2026: nine built a part of a real site, thirteen had one question. The site opened on a real Android phone | an iPhone, a real payment account, a real language model |
| Mobile (20) | 31 December 2026, one question each, in the browser and with tests. The trial app ran on a real Android phone and an iPhone, in the test app Expo Go | a build of its own |
| Desktop (20) | 31 December 2026, one question each, two needed a second round. On one Windows 11 computer | running the installer they built, macOS, Linux |
| Academic (23) | 31 December 2026, one question each | a long text, such as a chapter of a thesis |
| Embedded (16) | 1 January 2027, one question each, with a hidden trap | a real board, compiling for one |
| Data (20) | 1 January 2027, one question each, with a hidden trap. Most numbers were calculated again by the lead | training on Kaggle or Colab |
| Print (15) | 1 January 2027, three agents with five everyday wishes. The four models were watertight and went through the real slicer | the other 12 agents, a real print |

**Against plain Claude:** only 15 agents of the core were compared. 5 were better (`architect`, `lawyer`, `market-strategist`, `naming-strategist`, `research-practice`), 10 equal, mostly at two to four times the cost.

So small, clear jobs are better done by the lead alone. Agents are for long work, special programs, and a second pair of eyes.

## The team

**173 agents, 427 ready-made skills on 41 shelves, 5 skills of our own.** A skill is a text that tells an agent how something is done well; a shelf is the list of skills for one field.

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
    ├── GAME, only for games (20)
    │   ├── Design     game-designer, game-level-designer, game-balance-designer, game-storyteller
    │   ├── Art        game-art-director, game-artist-2d, game-modeler-3d, game-animator,
    │   │              game-technical-artist, game-ui-designer
    │   ├── Code       game-programmer, game-engine-programmer, game-npc-ai, game-network-programmer
    │   ├── Sound      game-sound-designer
    │   ├── Quality    game-tester, game-performance
    │   └── Release    game-publisher, game-community, game-trailer
    │
    ├── WEB, for sites and web apps (22)
    │   ├── Design     web-art-director, web-ux-designer, web-ui-designer, web-writer,
    │   │              web-artist-2d, web-motion
    │   ├── 3D         web-artist-3d, web-3d-developer
    │   ├── Code       web-platform-engineer, web-frontend, web-backend, web-database,
    │   │              web-payments, web-cms, web-ai-engineer
    │   ├── Quality    web-tester, web-performance
    │   └── Release    web-publisher, web-seo, web-growth, web-community, web-video
    │
    ├── MOBILE, for iPhone and Android apps (20)
    │   ├── Design     mobile-art-director, mobile-ux-designer, mobile-ui-designer, mobile-writer,
    │   │              mobile-artist-2d, mobile-motion, mobile-3d
    │   ├── Code       mobile-platform-engineer, mobile-developer, mobile-data, mobile-backend,
    │   │              mobile-native-developer, mobile-payments, mobile-ai-engineer
    │   ├── Quality    mobile-tester, mobile-performance
    │   └── Release    mobile-publisher, mobile-growth, mobile-community, mobile-video
    │
    ├── DESKTOP, for programs on Windows, macOS and Linux (20)
    │   ├── Design     desktop-art-director, desktop-ux-designer, desktop-ui-designer, desktop-writer,
    │   │              desktop-artist-2d, desktop-3d
    │   ├── Code       desktop-platform-engineer, desktop-developer, desktop-frontend, desktop-data,
    │   │              desktop-backend, desktop-native-developer, desktop-payments, desktop-ai-engineer
    │   ├── Quality    desktop-tester, desktop-performance
    │   └── Release    desktop-publisher, desktop-growth, desktop-community, desktop-video
    │
    ├── ACADEMIC, for school, university and research (23)
    │   ├── Courses    academic-course-keeper, academic-transcriber, academic-note-maker, academic-tutor,
    │   │              academic-problem-solver, academic-exam-maker, academic-planner
    │   ├── Research   academic-paper-reader, academic-literature, academic-method, academic-data-analyst,
    │   │              academic-interview-analyst, academic-ethics
    │   ├── Writing    academic-writer, academic-editor, academic-source-keeper, academic-figure-maker,
    │   │              academic-application-writer, academic-thesis-guide
    │   └── Handing in academic-document-maker, academic-presenter, academic-journal-publisher, academic-examiner
    │
    ├── EMBEDDED, for devices: Arduino, ESP32, Raspberry Pi and others (16)
    │   ├── Build      embedded-hardware-designer, embedded-wiring-guide, embedded-circuit-designer,
    │   │              embedded-power-engineer, embedded-interface-designer
    │   ├── Code       embedded-firmware-developer, embedded-linux-developer,
    │   │              embedded-driver-developer, embedded-rtos-developer, embedded-connectivity,
    │   │              embedded-control-engineer, embedded-ai-engineer, embedded-backend,
    │   │              embedded-platform-engineer
    │   ├── Quality    embedded-tester
    │   └── Release    embedded-publisher
    │
    ├── DATA, for analysis, machine learning and AI (20)
    │   ├── Data       data-planner, data-collector, data-engineer, data-annotator
    │   ├── Answers    data-analyst, data-statistician, data-visual-designer, data-storyteller
    │   ├── Models     data-ml-engineer, data-forecaster, data-deep-learner, data-vision-engineer,
    │   │              data-audio-engineer, data-llm-engineer, data-ai-engineer
    │   ├── Running    data-mlops-engineer, data-performance
    │   ├── Quality    data-tester, data-model-auditor
    │   └── Release    data-publisher
    │
    └── PRINT, for 3D printers (15)
        ├── Plan       print-planner, print-measurer, print-material-engineer, print-art-director
        ├── Model      print-designer, print-mechanism-designer, print-board-game-designer,
        │              print-sculptor, print-mesh-engineer
        ├── Print      print-slicer, print-machine-engineer, print-troubleshooter, print-finisher
        ├── Quality    print-tester
        └── Release    print-publisher
```

One product, one department: each works with the core and its own people only. All departments are installed together, and one project may use several: a game that needs a site gets the web department for the site. The lead opens only the agents a job needs, and builds a small site itself.

Without a department for a field, music as the product for example, the lead works itself, with the core and the shelves.

What each agent does:

<details>
<summary><b>Core</b>, 17 agents</summary>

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
| `github-manager` | everything on GitHub: README, being found, helpers, releases |
| `translator` | translation by meaning |
| `upgrader` | versions of projects, skills, programs and models |

</details>

<details>
<summary><b>Game</b>, 20 agents</summary>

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

</details>

<details>
<summary><b>Web</b>, 22 agents</summary>

| Agent | For |
| - | - |
| `web-art-director` | the look of the whole site, checks finished pages |
| `web-ux-designer` | pages, navigation, flows, forms |
| `web-ui-designer` | screens and components in all their states |
| `web-writer` | page texts, buttons, error messages |
| `web-artist-2d` | drawings, icons, backgrounds (Inkscape, Krita) |
| `web-motion` | movement, scroll scenes |
| `web-artist-3d` | models that open fast on a phone (Blender) |
| `web-3d-developer` | 3D scenes in the browser, VR and AR |
| `web-platform-engineer` | set-up, build, cache, environments |
| `web-frontend` | what runs in the browser |
| `web-backend` | server, API, login, live connections |
| `web-database` | tables, slow queries, changes, backups that come back |
| `web-payments` | payments, login services, mail that arrives |
| `web-cms` | WordPress, shops, content panels |
| `web-ai-engineer` | chat, smart search, answers from own documents |
| `web-tester` | uses it on phone and desktop, accessibility too |
| `web-performance` | makes it fast |
| `web-publisher` | hosting, domain, going live, alarm |
| `web-seo` | found in search engines and AI answers |
| `web-growth` | visitor numbers, where people give up, A/B tests |
| `web-community` | blog, newsletter, posts |
| `web-video` | films of the site |

</details>

<details>
<summary><b>Mobile</b>, 20 agents</summary>

| Agent | For |
| - | - |
| `mobile-art-director` | the look of the whole app |
| `mobile-ux-designer` | screens, first start, permissions, notifications |
| `mobile-ui-designer` | screens that feel native |
| `mobile-writer` | the words, permissions, stores |
| `mobile-artist-2d` | app icon, pictures of the stores |
| `mobile-motion` | gestures and movement |
| `mobile-3d` | 3D models and scenes, AR |
| `mobile-platform-engineer` | set-up, builds, newer Expo |
| `mobile-developer` | the app itself, with Expo |
| `mobile-data` | storage, without network, sync |
| `mobile-backend` | server, tables, sign-in, sending notifications |
| `mobile-native-developer` | Bluetooth, own devices, widgets, sensors |
| `mobile-payments` | subscriptions and purchases through the stores |
| `mobile-ai-engineer` | AI on the phone or through the server |
| `mobile-tester` | flows, interruptions, no network |
| `mobile-performance` | start, lists, battery, size |
| `mobile-publisher` | App Store and Google Play |
| `mobile-growth` | why people stay or leave, store search |
| `mobile-community` | reviews, posts, test group |
| `mobile-video` | films of the app |

</details>

<details>
<summary><b>Desktop</b>, 20 agents</summary>

| Agent | For |
| - | - |
| `desktop-art-director` | the look of the whole program |
| `desktop-ux-designer` | windows, commands, menus, shortcuts |
| `desktop-ui-designer` | windows that feel like a program |
| `desktop-writer` | commands, dialogs, help |
| `desktop-artist-2d` | program icon in all sizes, tray, file types |
| `desktop-3d` | 3D models and views |
| `desktop-platform-engineer` | set-up, builds for Windows, macOS, Linux |
| `desktop-developer` | the program itself, with Tauri or Electron |
| `desktop-frontend` | large pages inside the window |
| `desktop-data` | files, own formats, backup, sync |
| `desktop-backend` | server, if one is needed |
| `desktop-native-developer` | tray, global shortcuts, devices, pure Windows |
| `desktop-payments` | licence keys, trial, Microsoft Store |
| `desktop-ai-engineer` | AI on the computer or through the server |
| `desktop-tester` | real clicks, files, update, removing |
| `desktop-performance` | start, memory, quiet when idle, size |
| `desktop-publisher` | installer, signature, stores, updates |
| `desktop-growth` | first ten minutes, crashes, versions in use |
| `desktop-community` | support, news, posts |
| `desktop-video` | films of the program |

</details>

<details>
<summary><b>Academic</b>, 23 agents</summary>

For courses, homework, papers and theses. Made for universities in Türkiye first (YÖK, TR Dizin, DergiPark, TÜBİTAK, Turkish APA 7), and for Europe and America too. Everything of one person lies in one school folder on their own computer.

| Agent | For |
| - | - |
| `academic-course-keeper` | sets up the school folder, forgets no date, task or word of the lecturer |
| `academic-transcriber` | recordings to text, on this computer |
| `academic-note-maker` | notes and summaries |
| `academic-tutor` | explains, asks back, repeats at the right time |
| `academic-problem-solver` | tasks step by step, checked a second way |
| `academic-exam-maker` | mock exams in the lecturer's style, grading, cards |
| `academic-planner` | study plan, calendar |
| `academic-paper-reader` | one paper or book completely, with pages |
| `academic-literature` | YÖK thesis centre, TR Dizin, DergiPark, then worldwide |
| `academic-method` | question, design, sample, questionnaire |
| `academic-data-analyst` | numbers and tests |
| `academic-interview-analyst` | interviews and open answers |
| `academic-ethics` | ethics committee, KVKK, permits, similarity, naming of AI |
| `academic-writer` | drafts in the user's voice |
| `academic-editor` | clear, correct, still the user's voice |
| `academic-source-keeper` | each source really exists; APA 7, Turkish APA and others |
| `academic-figure-maker` | charts and diagrams for print |
| `academic-application-writer` | TÜBİTAK, scholarships, letters, CV |
| `academic-thesis-guide` | thesis from the subject to the defence |
| `academic-document-maker` | Word and PDF after the template |
| `academic-presenter` | slides, notes, posters |
| `academic-journal-publisher` | choice of journal, answers to reviewers |
| `academic-examiner` | checks like a strict lecturer, repairs nothing |

</details>

<details>
<summary><b>Embedded</b>, 16 agents</summary>

It begins with the parts you have on the table and tells your hands which wire goes where, step by step with pictures.

| Agent | For |
| - | - |
| `embedded-hardware-designer` | board, parts, pins, from what you have |
| `embedded-wiring-guide` | which wire goes where, a picture for each step |
| `embedded-circuit-designer` | own circuit boards (KiCad) |
| `embedded-power-engineer` | battery, sleep, supply that holds |
| `embedded-interface-designer` | buttons, lights, small screens |
| `embedded-firmware-developer` | the program for Arduino, ESP32, Pico |
| `embedded-linux-developer` | devices with Raspberry Pi |
| `embedded-driver-developer` | parts without a ready library |
| `embedded-rtos-developer` | many things at once, on time |
| `embedded-connectivity` | Wi-Fi, Bluetooth, MQTT, LoRa, Matter |
| `embedded-control-engineer` | motors, robots, control loops |
| `embedded-ai-engineer` | recognising sounds, movement, pictures on the device |
| `embedded-backend` | Home Assistant, readings, alarms |
| `embedded-platform-engineer` | tools, loading, updates over the air |
| `embedded-tester` | wiring against code, pulled plugs, hours of running |
| `embedded-publisher` | CE, small series, manual, open project |

</details>

<details>
<summary><b>Data</b>, 20 agents</summary>

For questions to data, and for models and AI as the product itself. Chat inside a site or app belongs to that department.

| Agent | For |
| - | - |
| `data-planner` | the question, the mark to beat, whether AI is needed |
| `data-collector` | finds data, with licence |
| `data-engineer` | cleans, joins, stores |
| `data-annotator` | examples with right answers |
| `data-analyst` | what happened, how much, where |
| `data-statistician` | experiments, chance or real, causes |
| `data-visual-designer` | charts and dashboards |
| `data-storyteller` | the report somebody decides with |
| `data-ml-engineer` | prediction from tables |
| `data-forecaster` | what comes next, with a range |
| `data-deep-learner` | own neural networks |
| `data-vision-engineer` | pictures, objects, documents |
| `data-audio-engineer` | speech and sounds |
| `data-llm-engineer` | language models themselves, on the own computer too |
| `data-ai-engineer` | assistants, agents, answers from documents |
| `data-mlops-engineer` | keeps a model right every day |
| `data-performance` | faster, smaller, cheaper |
| `data-tester` | recalculates, looks for leaks, tries hard cases |
| `data-model-auditor` | fair, private, duties such as the EU AI Act |
| `data-publisher` | Hugging Face, Kaggle, demo |

</details>

<details>
<summary><b>Print</b>, 15 agents</summary>

For printers that melt plastic from a spool (FDM). It asks for exact sizes one at a time, makes a small test piece first, and measures the finished file again.

| Agent | For |
| - | - |
| `print-planner` | pieces, material, hours, the page of the printer |
| `print-measurer` | exact sizes from the real object |
| `print-material-engineer` | which plastic, does it hold |
| `print-art-director` | the look of figures, sets and products |
| `print-designer` | parts that fit |
| `print-mechanism-designer` | hinges, threads, gears, snap fits |
| `print-board-game-designer` | inserts, trays, tiles, own games |
| `print-sculptor` | figures and free shapes (Blender) |
| `print-mesh-engineer` | finds ready models, repairs, cuts |
| `print-slicer` | the file for the printer (OrcaSlicer) |
| `print-machine-engineer` | the printer itself: care, calibration |
| `print-troubleshooter` | a print that went wrong |
| `print-finisher` | sanding, gluing, painting, putting together |
| `print-tester` | sizes, fit, sliced file |
| `print-publisher` | Printables, MakerWorld, selling |

</details>

## Folders

| Folder or file | What is in it |
| - | - |
| `brain.md` | rules of the lead |
| `agents/core`, `agents/game`, `agents/web`, `agents/mobile`, `agents/desktop`, `agents/academic`, `agents/embedded`, `agents/data`, `agents/print` | one file per agent |
| `skills/` | our own five: `kickoff`, `studio`, and the shared rules of the agents |
| `library/` | ready-made skills of others. A shelf (`<field>.md`) lists what fits a field |
| `system/` | helpers: updates of skills, status line, web scan, opening Krita and Blender, connecting one project to a service, the guard, typing out recordings |
| `rules/studio.md` | speed, stops and checks |
| `docs/` | what the kit is, how it is built, decisions, present state |
| `tests/` | `check.mjs` tells whether the parts fit together, `private.mjs` whether something personal is in them, `guard.mjs` whether the guard finds what it promises |
| [INSTALL.md](INSTALL.md) | what is installed, updates, the guard, removing |
| [MCP.md](MCP.md) | connections to programs such as Blender, Godot and Krita, to boards, notebooks and web services. All optional |
| [CLAUDE.md](CLAUDE.md) | rules for changing the kit itself |
| [CREDITS.md](CREDITS.md), [library/SOURCES.md](library/SOURCES.md) | whose work it is |

## Help

Something is broken or unclear, or a skill in the library is yours and you want it changed or taken out: [open an issue](https://github.com/erenisci/agent-kit/issues/new/choose). A security hole: [report it in private](.github/SECURITY.md). You want to help: [CONTRIBUTING.md](CONTRIBUTING.md) says what is needed most and how to test a change. One person looks after this kit, so please open an issue before you write a pull request.

## Whose work

The agents are our own texts, written after reading the large open collections: [CREDITS.md](CREDITS.md). Of the 427 skills 388 are unchanged copies, twelve of them without some of their files. 34 were changed or put together by us from the texts of others, and five are our own. Each folder belongs to its author and keeps its licence. Five have no licence file: their authors state MIT, and [library/NOTICES.md](library/NOTICES.md) names them.

**Licence.** Our own texts and programs are [MIT](LICENSE). The skills in `library/skills` are **not** covered by it: they keep the licences of their authors, some of them GPL or CC BY-SA, and some pictures, logos and code files have a licence of their own. Read [library/NOTICES.md](library/NOTICES.md) before you take something from there into a product.

**Use it fairly.** The academic agents make drafts and help you study: follow the rules of your school on AI, and name the help where they ask for it. Record and transcribe people only with their permission. The web scan refuses every address except your own computer: use it only on your own software. Devices and prints can hurt: no agent gives instructions for mains voltage or for parts that hold people, and a 3D printer is never started by an agent.

Not affiliated with, sponsored or endorsed by Anthropic. Claude and Claude Code are trademarks of Anthropic. The first part of a folder name says whose work was copied, not who supports this kit. All names and logos belong to their owners; none of them is a partner or sponsor.
