# How to write `docs/housing.md`

One page that carries a device from the people who wire it to the people who print its housing, and back. The embedded and the print department do not see each other: what does not stand here is guessed, and then the plug does not fit. It is for the housing of a device; for any other print the place alone is enough (last section).

Every size in millimetres, with its kind: `measured`, `data sheet`, `typical`. **Nothing typical decides a fit.** Pins, voltages and currents stay in `docs/device.md`, sizes measured by hand in `docs/measures.md`: link them, do not copy them.

```markdown
---
summary: What the housing of <device> must hold, reach and leave open. Embedded writes, print answers.
status: open | sizes complete | model fits | printed and fitted
---
# Housing of <device>
**State of the circuit.** On the breadboard | soldered on strip board | own board. May it still change?

## Parts
| Id | Part, exact model | L x W x H | Kind | Held by | Reachable from outside | Needs |
| - | - | - | - | - | - | - |
| bb | breadboard, 400 holes | 84 x 54.3 x 8.5 | measured | cradle | no | 25 above for wires |
| esp | ESP32 DevKit V1, 30 pins | 51.5 x 28.5 x 1.6 | measured | plugged into bb, pin 1 in b5 | USB, left side | 15 free around the antenna |
| eye | HC-SR04 | 45 x 20 x 15 | data sheet | two holes in the wall | both eyes, looking forward | nothing in front |

## Plugs and cables
| From | To | Plug, size of its grip | Direction | How often pulled | Bend |

## What it needs to work
Air and heat (which part, how many watts) · light in or out · sound · what touches water or soil · antenna · what must not sit close together · what moves.

## What a person does with it
Buttons, lights, screen: where, how large, which word beside it · what is opened, how often, by whom · battery: how it comes out.

## Place
Link to `docs/measures.md`, section Place.

## Answer of the print department
Outer size · where each part went (picture) · what was moved and why · order of putting it together · screws, magnets, inserts to buy · what has to change in the circuit.

## Changes
| Date | What | By | Who has to follow |
```

## Who does what

| Step | Who | Writes |
| - | - | - |
| 1 | `embedded-hardware-designer` | parts, plugs, what it needs. When the circuit works on the table, not before, unless only the room is being planned |
| 2 | `embedded-wiring-guide` | which hole pin 1 stands in, real length of the wires, wires that must be shorter. `embedded-interface-designer`: what a person does. `embedded-power-engineer`: battery, heat |
| 3 | `print-measurer` | asks the user for every size still `typical`, and for the place |
| 4 | `print-planner` | one box or several, breadboard inside or first soldered, material, hours |
| 5 | `print-designer` | the model, and the answer |
| 6 | `embedded-tester` and `print-tester` | the first holds the answer against the circuit (antenna, heat, plugs, nothing of metal under the board), the second the model against the sizes |
| 7 | the user | prints, puts it together. Afterwards the device is tested once more **in** the closed housing: Wi-Fi, warmth, sensor values |

Whoever changes something here adds a line under Changes. The lead brings it to those who have to follow. A part exchanged in the circuit makes the model old until `print-designer` has looked at it.

**Breadboard or soldered?** A breadboard in a housing is right for something that stands still and may still change. What is carried, shakes, hangs outside or runs for years is soldered on a strip board first: the same outline, a third of the height. Say it before the box is printed.

## Place: the section in `docs/measures.md`

For every print that stands, hangs, sticks or clips somewhere, with electronics or not. `print-measurer` asks for it, `print-planner` and the designers read it.

- **Where exactly**, with a photo from the front and one from the side, a bank card or a ruler in the picture.
- **Free room**: width, height, depth, and what opens, swings or is pulled out there (drawer, door, plug). The smallest number counts.
- **What it is fixed to**: material, flat or round, thickness of the edge, may it be drilled, glued, clamped. Distance of holes that are there.
- **The hand**: from which side it is used, with one hand or two, by whom.
- **Around it**: sun, heat, steam, water, grease, wind, children, animals.
- **What comes in and goes out**: size of the thing it holds, how full, how heavy, how it is taken out.
