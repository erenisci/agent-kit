---
summary: A mobile studio of 8 agents for iPhone and Android apps, built on Expo, that borrows designers, writers and server people from the web studio.
status: accepted
date: 2026-12-29
---
# A mobile studio that borrows from the web studio

## Decision

`agents/mobile/` holds only what is different on a phone: screens, app code, code for the hardware, purchases through the stores, tests, speed, stores, and why people stay. Direction, flows, words, drawings, 3D, server, tables and AI come from the web studio. The usual base is Expo.

## Why

The user wanted the agents a phone app needs, taken from what exists. A server or a text for an app is made like one for a website, so a second set of the same people would only cost context. This is an exception to decision 0001, where studios do not share people.

Expo, because one code serves both systems and because an app for iPhone can be built without a Mac.

## Consequences

- Without a Mac nobody here can simulate an iPhone. `mobile-tester` ends with a list for the user's own phone.
- Building for iPhone goes through the cloud of Expo and can cost money: each build needs a yes.
- Servers that hold the keys of App Store Connect or Google Play were not taken: they come from single persons and can publish.
