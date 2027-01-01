---
summary: Three more departments - embedded (16 agents), data (20) and print (15) - with hands-on wiring, machine learning and AI as products, and 3D printing with exact sizes.
status: accepted
date: 2027-01-01
---
# Embedded, data and print

## Decision

Three departments beside the five: `embedded` for devices, `data` for analysis, machine learning and AI as the product, `print` for 3D printers that melt plastic from a spool. Each works with the core and its own people, as decision 0015 says. This replaces the sentence that electronics has no department.

- **Embedded guides hands.** It begins with the exact model and the parts that are there. `embedded-wiring-guide` names each wire, hole and rail, with a drawing for each step, and `embedded-tester` compares pins, drawing and code before power. Arduino, ESP32 and Raspberry Pi come first.
- **Print begins with measuring.** `print-measurer` keeps a sheet in millimetres, nothing guessed decides a fit, a test piece comes first, and the finished file is measured again by a program.
- **OrcaSlicer is the slicer** if the user has none: presets for most printers, a command line, free. Parts are modelled in build123d at a fixed version.
- **Borders**: the housing of a device is a print, its app is mobile, a dashboard for customers is web; AI inside a product belongs to the AI engineer of that department; homework with data to academic.
- **Nobody starts a machine.** No agent heats, moves or starts a printer, or moves a robot without a yes each time. No instructions for mains voltage.

## Why

The user asked for them, and these fields need methods the others do not have. General rules about one printer or one board stay out: the agent looks the model up.

## Consequences

- 85 skills came into the library, four of them our own where nothing good was found: local models, measuring, board games, printer and slicer. Six skills of mlops collections were left out because their calls were outdated.
- Not tried when this was written: a real board, the real slicer, a real print.
- The heads of 173 agents are read in every session, about 56,000 characters.
