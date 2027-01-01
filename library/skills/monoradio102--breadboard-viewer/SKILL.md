---
name: breadboard-viewer
description: Draws a breadboard with board, parts and wires as a picture, step by step, and checks the connections. For Arduino Nano, Pico, ESP32 and parts on a breadboard. Use when a person has to build a circuit by hand, or to compare wiring with code.
license: MIT
---

# Breadboard Viewer

`bb.mjs` in this folder needs only Node.js 18 or newer. SVG works at once; for PNG it uses an installed Chrome, Edge or Chromium without a window. It sends nothing anywhere.

Its check looks at the connections and at common mistakes (short circuit, LED without resistor, no GND, too much voltage). It does not prove that the circuit is right or safe. Pins and sizes of the built-in parts can differ from the part on the table: compare with the data sheet and with what is printed on the board.

## Way of working

Write `BB` for `node <this folder>/bb.mjs`. Put circuits and pictures in the project, not here.

```bash
BB parts                                   # every part: type, pins, parameters
BB parts --json --type esp32               # one part exactly
BB new circuit.json half                   # empty board: full, half or mini
BB place esp32 --at b5 --in circuit.json   # which holes its pins take, before placing it
BB apply circuit.json ops.json             # do the operations of a file (or of a JSON text)
BB check circuit.json --layout             # faults, nets, NOTE hints, overlaps
BB render circuit.json -o circuit.svg      # picture; -o circuit.png too
BB render circuit.json -o step3.png --step 3    # step 3 of the building, new parts framed
BB plan circuit.json                       # all steps with their times
BB frames circuit.json -o frames --assembly --fps 30   # film of the building, for ffmpeg
```

1. `parts` for type and pin names. A part that is missing: define it (below) from its data sheet.
2. Place parts. ICs and boards go across the gap in the middle with `at`; resistors, LEDs and capacitors get their holes with `pins`; motor, battery holder, servo stand outside with `pos`.
3. Give the connections to `autoWire`, then look and correct single wires with `update` or `remove` and `addWire`.
4. `check --layout`: no errors, the nets are exactly the wanted ones, every `NOTE` is answered.
5. `setSteps`, then one picture for each step. Open the pictures and look at them.

On Windows write the operations into a file: quotes in PowerShell break JSON on the command line.

```json
[
  {"op": "addPart", "type": "esp32", "at": "b5"},
  {"op": "addPart", "type": "led", "pins": {"A": "h32", "K": "h33"}, "color": "red"},
  {"op": "addPart", "type": "resistor", "pins": ["g28", "g32"], "value": "220"},
  {"op": "autoWire", "nets": {"GND": ["U1.GND", "LED1.K", "T-"], "LED": ["U1.IO26", "R1.1"]}},
  {"op": "setSteps", "steps": [
    {"text": "Push the ESP32 into the board, USB to the right", "items": ["U1"]},
    {"text": "LED: long leg in h32, short leg in h33", "items": ["LED1"]}
  ]}
]
```

## Boards of ours

`boards.json` in this folder adds `arduino-uno-r3`, `raspberry-pi-40` (the header of Pi 5, 4, 3, 2 and Zero) and `esp32-devkit-v1` (30 pins). Use it with `BB apply circuit.json ops.json --lib <this folder>/boards.json`. Uno and Raspberry Pi stand outside: `"pos": [2, -27]` is above the board. Wires from the far header of the Uno run over the board: lead them round it with `via`, or turn the board with `"rot": 180`. With a 5 V sensor on a Raspberry Pi or ESP32 the check warns: believe it.

## Holes

- `a1` to `j63`: row and column. In one column a to e are connected, and f to j. The gap lies between e and f. Drawn as the board lies with column 1 at the left: j at the top, a at the bottom. Chips and boards have a left and a right: if the letters of the real board run the other way, turn it, and if they still do, stop and ask for a photo.
- Rails: `T+5`, `T-5` at the top, `B+5`, `B-5` at the bottom. Each runs from end to end. Red line is +, blue line is -. Top and bottom are not connected until a wire does it. Some real boards are broken in the middle of a rail: say so, or measure.
- One hole takes one leg or one wire end.
- Columns: full 63, half 30, mini 17 without rails.
- The ESP32-DevKitC is 10 holes wide: on a full board one row stays free on one side only. Choose the side whose pins are needed, or use two boards.

## Operations

All in one `apply` happen together or not at all.

| op | Fields |
| - | - |
| `addPart` | `type`, and `at` with `rot` (0, 90, 180, 270), or `pins`, or `pos` `[x, y]`; `id`; parameters such as `value`, `color` |
| `move` | `id`, `to` or `pos`, `keepConnections` |
| `rotate` | `id`, `by`, `keepConnections` |
| `setPin` | `id`, `pin`, `to` (parts with legs that bend) |
| `update` | `id`, `set` (an entry of `null` removes it) |
| `remove` | `id` |
| `addWire` | `from`, `to` (hole or `U1.GND`), `color`, `via` (holes or `[x, y]`), `bend` (0.1 to 0.3), `note` |
| `autoWire` | `nets`: name and list of pins, holes, rails (`T+`) |
| `setSteps` | `steps`: `text`, `items` (IDs of parts and wires) |
| `autoSteps` | makes steps by itself: boards, parts, wires three at a time |
| `setAssembly` | `introText`, `outroText`, `tray`, `timing`, `numbering` |
| `definePart` | `def`, see below |
| `setBoard`, `setTitle`, `setWireStyle` | `board`; `title`; `style` `flex` or `kit` |
| `animate`, `setAnimation` | states of parts over time, for a film of the working circuit |

Wire colours: red, black, blue, green, yellow, orange, white, purple, gray, brown or `#rrggbb`. Automatic numbers of wires are `W1`, `W2`: `check --json` shows them.

Column n lies at x = n + 1; row j at y = 4, f at 8, e at 11, a at 15. Above the board y is negative.

## Own parts

```json
{"op": "definePart", "def": {
  "type": "bme280-module", "name": "BME280 module", "prefix": "S", "units": "mm", "mount": "rigid",
  "pins": [
    {"name": "VIN", "x": 0, "y": 0, "role": "vin", "vmin": 1.8, "vmax": 3.6},
    {"name": "GND", "x": 2.54, "y": 0, "role": "gnd"},
    {"name": "SCL", "x": 5.08, "y": 0}, {"name": "SDA", "x": 7.62, "y": 0}
  ],
  "extent": [-2, -11, 10, 1.5],
  "shapes": [{"type": "rect", "x": -2, "y": -11, "w": 12, "h": 12.5, "r": 1, "fill": "#4b2e83"},
             {"type": "text", "x": 4, "y": -6, "text": "BME280", "size": 1.6, "fill": "#ffffff"}],
  "source": {"datasheet": "address of the data sheet"}
}}
```

- Seen from above, y goes down. Pins for the board stand 2.54 mm apart. `"insert": false` is a terminal that is not plugged in.
- `extent` is the body: always give it if the body is larger than its pins.
- Roles for the check: `gnd`; `supply` with `volts`; `vin` with `vmin`, `vmax`; `io` with `vmax`, `voh`; `out` with `volts`; `in` with `vih`.
- Shapes: rect, circle, line, polygon, path, text.
- `BB lib my-parts.json circuit.json` collects own parts, `apply ... --lib my-parts.json` uses them again.

`BB url circuit.json` makes a link to the editor of the author on GitHub Pages. The circuit stands in the link. Only when the user wants to edit it there.
