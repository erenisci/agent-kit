---
summary: Embedded and print hand a device over through one page, docs/housing.md; the place where a print goes is asked every time; housings are built with a changed skill of Alexander Lenk.
status: accepted
date: 2027-01-01
---
# One page between embedded and print

## Decision

- `docs/housing.md` carries a device from the embedded to the print department and back: each part with exact size, plugs, needs, and the answer with what was moved. `system/housing.md` says how it is written and who adds what.
- `docs/measures.md` has a section Place for every print: free room, what it is fixed to, the hand, sun and water.
- Box-shaped housings are built with `alexlenk--electronics-enclosure` (MIT, changed by us): one list of sizes, and a program that finds collisions, metal near the antenna, sockets too far behind the wall (if the opening is aligned to them), and boxes too large for the printer or the place. Other shapes in build123d.

## Why

The user wants a circuit that was planned or built to end in a housing in which everything works. Agents do not see each other; before, one line in `print-designer` was all there was. Departments still do not share people (decision 0015): they share a page.

## Consequences

- Sizes of common boards stand in the skill with their source. Those marked typical are measured by the user before a fit depends on them.
- Breadboard boxes, an Arduino box and two boxes broken on purpose were built and checked in the model. Nothing has been printed yet.
