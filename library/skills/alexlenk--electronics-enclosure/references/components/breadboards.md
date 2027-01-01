# Solderless breadboards

**Status:** sizes from distributors of BusBoard boards (DigiKey, Arrow); nameless boards differ by 1 to 2 mm: **measure length, width and height**
**Links:** [BB400](https://www.digikey.ca/en/products/detail/busboard-prototype-systems/BB400/19200389) · [BB830](https://www.arrow.com/en/products/bb830/busboard-prototype-systems) · [BB170](https://www.arrow.com/en/products/bb170/busboard-prototype-systems)

| Board | L x W x H | Source |
|---|---|---|
| Half, 400 holes (BB400) | 84.0 x 54.3 x 8.5 | DigiKey; height as BB830, BusBoard names 7.6 to 8.5 |
| Full, 830 holes (BB830) | 165.1 x 54.6 x 8.5 | Arrow |
| Mini, 170 holes (BB170) | 45.7 x 35.6 x 9.4 | Arrow |

- Half and full boards carry small tongues on two sides that join boards: about 2 mm more, or cut off.
- The glued back may stay covered: a cradle holds it, and it can be taken out again.
- Above it: 25 mm for jumper wires with plastic ends (14 mm plug, bend), 6 mm for flat cut wires. That is `headroom`.
- A breadboard is for trying. Plugs work loose in a thing that is carried or shakes: then solder it on a strip board and keep the same outline.

```json
{"id": "bb", "size": [84.0, 54.3, 8.5], "at": [6, 6], "headroom": 25, "cradle": {"wall_h": 5, "clear": 0.6}}
```

A board plugged into it: `"on": "bb"` in the entry of the board. `at` stays in the coordinates of the box: column and row of pin 1 times 2.54 from the first hole, measured on the real breadboard.
