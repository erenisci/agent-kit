---
name: printer-and-slicer
description: Getting to know a printer before the first file, slicing with OrcaSlicer by command line with the slicer's own presets, checking the G-code, and how a file reaches the printer. Use before anything is sliced.
license: MIT
---

# Printer and slicer

## The printer's page: `docs/printer.md`

Made once, kept with the user's projects. Ask for the name on the front **and** in the menu under "About": many names belong to a family whose members need different files.

| To find out | Why |
| - | - |
| Exact model, firmware, year | preset, language of the G-code |
| Bed and height that really can be used | the preset can be wrong |
| Nozzle: width and material | width decides the thinnest wall, fibre eats brass |
| Hottest nozzle and bed; part of PTFE in the hot end? | material that is possible, fumes above 240 °C |
| Way of a file: card, stick, network | last step of every job |
| Filament in the house, age, kept dry? | half of all faults |
| Play that was measured (`agent-kit--measure-and-fit`) | every fit |
| What went wrong before and what helped | |

Every value has its source: maker's page, menu, measured.

## Which slicer

The one the user prints well with stays. Nothing there yet: **OrcaSlicer**, free, with presets for most printers and a command line. The program of the maker is the second choice: surest sending, weak for an agent. Prusa printers: PrusaSlicer.

## Slicing with OrcaSlicer 2.5

Installing is the user's yes: the portable zip from its GitHub releases is unpacked, nothing is set up.

Surest way: the user picks printer, process and filament once in the window and saves an empty project (File > Save Project). That `.3mf` holds every setting. Otherwise take the presets of the same version:

```bash
python scripts/orca.py find --vendor Prusa --text "MK4S"
python scripts/orca.py presets --vendor Prusa --machine "..." --process "..." --filament "..." --out presets
python scripts/orca.py slice --orca "C:/Tools/OrcaSlicer/orca-slicer.exe" --presets presets --model part.stl --out sliced --set layer-height=0.16
```

`presets` puts inherited settings together and refuses a process that is not made for the printer. `slice` writes `plate_1.gcode` and a `.gcode.3mf`, then reads the settings back out of the file. Tried with the real OrcaSlicer 2.5.5 on Windows on 1 January 2027 with the presets of three printers: a cube of 20 mm and a housing came out with the right printer, nozzle, layer, temperatures and size. Nobody has printed these files yet. On another printer begin with the cube; it counts only if those values in the file are right.

Known traps of 2.5.5: no STEP on the command line; a 3MF made for another printer is sliced with mixed settings and still reports success; `--scale` pulls parts apart; on Windows time and warnings stand only in the G-code. Orientation is decided before: turn the model itself.

Then `python ../github--3d-printing/scripts/check-gcode.py` for the long check, and the user opens the file in the window and looks at the layers: first layer, bridges, islands, supports that can be reached.

## To the printer

| Printer | Way |
| - | - |
| Marlin without network | FAT32 card, short name without special letters, menu |
| Klipper with Moonraker (Mainsail, Fluidd) | page in the browser, upload; reading the state by program |
| OctoPrint, PrusaLink | page in the browser, upload |
| Bambu | its own program |

An agent never heats, moves or starts a printer and sends no single command. It hands over a file. Uploading is an action of its own with a yes, with starting switched off. The user looks at the bed, presses start and stays for the first layer. Never while they sleep or are out: what takes longer is cut into several prints.

G-code from elsewhere is a program for a hot machine: never unchecked, never for another printer.
