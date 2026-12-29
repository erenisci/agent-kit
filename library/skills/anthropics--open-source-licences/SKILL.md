---
name: open-source-licences
description: Checks the licences of everything inside a product - libraries, engine, fonts, pictures, sounds, 3D models, AI models - against how it is sold or shared. Use before a release, before opening code, and when a licence is unclear.
license: Apache-2.0
---
# Licences of what is inside

Changed by us: shortened from `ip-legal/skills/oss-review` of anthropics/claude-for-legal. Taken out: the parts for law firms (practice profile, tickets, memo header). Added: step 4 for games and media.

A first sorting, not a legal opinion. Strong copyleft and unknown licences go to a lawyer before release.

## 1. How does it reach people?

The same licence asks for different things. Decide this first.

| Way | What matters |
| - | - |
| Service on a server | AGPL, SSPL, BUSL, Elastic. Name the authors in the interface |
| Program or game that people download | GPL, LGPL, MPL, EPL, and naming the authors |
| Only used by ourselves | Little. AGPL still counts if outsiders use it over the network |
| Inside a device | GPL is hard here: source, build, and sometimes a way to install |

## 2. Sort every part

Read the licence text itself, not only the package data: both can be wrong. Include what the parts bring along.

| Group | Examples | Asks for |
| - | - | - |
| Free with a name | MIT, BSD, ISC, Apache-2.0, Zlib | Keep name and licence text. Apache also NOTICE and a word on changes |
| Weak copyleft | LGPL, MPL-2.0, EPL, CDDL | Publish changes to that part. LGPL: linked so that it can be exchanged |
| Strong copyleft | GPL, AGPL | Can reach the whole work. AGPL also over the network |
| Given away | CC0, Unlicense | Usually nothing, not recognised in every country |
| Looks open, is not | SSPL, BUSL, Commons Clause, Elastic | Limits on selling or competing. Read it |
| Unknown | no file, file and header differ | Stop. Never treat it as free |

Look closely at: two licences to choose from, a licence that changed with a version, a free part that brings a copyleft one.

## 3. How is a copyleft part used?

Compiled into one file: the strongest sign that it counts. Exchangeable library beside it: allowed by LGPL, disputed for GPL. A separate program that is only started: usually not. Behind a network address: no, except AGPL. MPL: only the files you changed.

## 4. Games and media

- **Fonts**: may it be put into a game or an app? A desktop licence often does not allow it. OFL does.
- **Pictures, sounds, models**: CC-BY asks for the name, CC-BY-SA passes itself on, NC forbids selling, ND forbids changing. "Royalty free" is not a licence: read the terms of the shop.
- **Engine and plug-ins**: the terms of the version used, with limits on turnover.
- **AI models and what they made**: the licence of the model, whether selling is allowed, and what the store wants to know. Steam asks for AI content that players see or hear, not for tools behind the scenes (form changed in January 2026): open the present form.
- **Recordings of people**: their written yes.

## 5. Before opening our own code

Does the chosen licence go together with every part? LICENSE and NOTICE there and right, licence texts of others included, no secrets, no data of customers, nothing confidential in the history, and the name checked on its own.

## Result

First sentence: can this go out, and what must happen before? Then a table: part and version, licence, where you read it, what it asks in our case, done or open, risk (critical, high, medium, low). At the end the list of names and licences that has to go into the product.
