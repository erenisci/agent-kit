---
summary: A web studio of 22 agents beside the game studio; all studios are installed together, and services are connected for one project at a time.
status: accepted
date: 2026-12-29
---
# A web studio with 22 agents

## Decision

The second studio is for websites and web apps, `agents/web/`, 22 agents. Everything is installed at once, there is no choice at installation. A project may use several studios. MCP servers for the web are not connected for all projects: `system/connect.mjs` adds them to one project when it needs them.

## Why

The user wants every web skill in the studio, and for each game agent that has a relative on the web, that relative. A list of nine was proposed first and was too small for them. After 18, a comparison with nine large collections on the same day added `web-artist-3d`, `web-3d-developer`, `web-artist-2d` and `web-ai-engineer`: nobody made models or drawings for a site, 3D was one line in `web-motion`, and nobody knew language models. An agent for paid advertising was left for later. For phone apps one agent, `mobile-developer`, was added in `agents/mobile/`: it takes look, server and tables from the web studio, so a whole studio would double them. They also want the web studio at hand inside a game project without a second installation.

Connections stay with the project because every connected server costs context in every session, and several of them can change live systems.

## Consequences

- The lead opens only the agents a job needs. A small site it builds itself, and `web-tester` looks at the end.
- Accessibility has no agent of its own: it belongs to `web-tester`, with skills and a scan for it.
- `web-art-director` and `web-tester` check inside the studio, `reviewer` checks texts and numbers.
- Skills of Shopify and better-auth were not taken: no licence file, and Shopify's send usage data.
