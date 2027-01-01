# Arduino Uno R3

**Status:** outline and holes read from the maker's drawing; connector heights typical, not in the drawing. Clones often have another USB socket: **look at the real board**
**Links:** [data sheet A000066, page 10](https://docs.arduino.cc/resources/datasheets/A000066-datasheet.pdf)

## Board frame

Component side up, USB and power socket at the left. x from the left edge of the board, y from the lower edge (side of the analog pins, power socket low).

| What | Value | Source |
|---|---|---|
| PCB | 68.6 x 53.3 x 1.6 | drawing, scaled; thickness typical |
| Four holes, 3.2 | (13.97, 2.54) (15.24, 50.8) (66.04, 35.56) (66.04, 7.62) | drawing; x of the first scaled |
| USB-B socket | sticks out 6.4 at the left, y 32 to 44, 11 high | drawing, scaled; height typical |
| Power socket | sticks out 1.5 at the left, y 2.8 to 11.8, 11 high | drawing, scaled; height typical |
| Pin sockets | 8.5 high; upper row y 50.8, lower row y 2.54 | typical |

The hole at (15.24, 50.8) stands beside the first pin: post of 5 and M3 with a small head, or only the other three. Solder points of the pins stand about 2.6 under the board: posts keep away from them (the check sees it through `rows`).

```json
{"id": "uno", "size": [68.6, 53.3, 1.6], "at": [6.6, 8], "ledge_h": 5, "headroom": 28, "zone": 5, "rim_skip": ["x-", "x+", "y-", "y+"],
 "posts": [{"at": [13.97, 2.54], "d": 6}, {"at": [66.04, 7.62], "d": 6}, {"at": [66.04, 35.56], "d": 6}, {"at": [15.24, 50.8], "d": 5}],
 "rows": [{"start": [18.8, 50.8], "n": 10, "plug": false}, {"start": [45.72, 50.8], "n": 8, "plug": false}, {"start": [27.94, 2.54], "n": 8, "plug": false}, {"start": [50.8, 2.54], "n": 6, "plug": false}],
 "parts": [{"name": "usb", "box": [-6.4, 32, 0, 9.9, 44, 11], "metal": true},
           {"name": "power", "box": [-1.5, 2.8, 0, 13, 11.8, 11], "socket": true},
           {"name": "pins_up", "box": [17.5, 49.5, 0, 65.5, 52, 8.5]}, {"name": "pins_down", "box": [26.5, 1.3, 0, 65.5, 3.8, 8.5]}]}
```

Opening for USB-B: slot 14 x 13, `align` to `uno/usb`, `window_chamfer` 4. For the power plug: 12 x 13, `align` to `uno/power`; its socket stands about 5 further back, so measure the plug and set `reach`.
