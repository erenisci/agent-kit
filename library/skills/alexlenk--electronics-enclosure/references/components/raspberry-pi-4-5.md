# Raspberry Pi 4 and 5

**Status:** read from the maker's drawings; they say "approximate and for reference only" and "should not be used for producing production data"
**Links:** [Pi 5](https://datasheets.raspberrypi.com/rpi5/raspberry-pi-5-mechanical-drawing.pdf) · [Pi 4](https://datasheets.raspberrypi.com/rpi4/raspberry-pi-4-mechanical-drawing.pdf)

## Board frame

Component side up, USB-C and HDMI at the front (y = 0), USB-A and network at the right. x from the left edge.

| What | Pi 5 | Pi 4 |
|---|---|---|
| PCB | 85 x 56 | 85 x 56 |
| Four holes, 2.7 (M2.5) | (3.5, 3.5) (61.5, 3.5) (3.5, 52.5) (61.5, 52.5) | the same |
| USB-C, middle | x 11.2, 3.2 high | x 11.2, 3.2 high |
| Micro HDMI, middle | x 25.8 and 39.2 | x 26.0 and 39.5 |
| Sound socket | none | x 53.5, 6.0 high |
| Right side, middle and height | network y 10.2 (about 14); USB y 29.1 and 47 (about 16.4) | USB y 9 and 27 (16.0); network y 45.75 (13.5) |
| Sticks out at the right | 3 | 3 |
| Pin header | 8.5 high | 8.5 high |

Network and USB changed places between 4 and 5: a housing for one does not fit the other. Board thickness about 1.4, pins under the board about 3. A Pi 5 under load needs its cooler: height of that cooler plus 10 mm of air, and vents on two sides.

```json
{"id": "pi", "size": [85, 56, 1.4], "at": [3, 3], "ledge_h": 5, "headroom": 30, "rim_skip": ["x-", "x+", "y-", "y+"],
 "posts": [{"at": [3.5, 3.5], "d": 6, "pilot": 2.1}, {"at": [61.5, 3.5], "d": 6, "pilot": 2.1}, {"at": [3.5, 52.5], "d": 6, "pilot": 2.1}, {"at": [61.5, 52.5], "d": 6, "pilot": 2.1}],
 "parts": [{"name": "usb-c", "box": [6.7, -1.5, 0, 15.7, 6, 3.2], "metal": true},
           {"name": "sockets", "box": [67, 2, 0, 88, 54, 16.4], "metal": true}]}
```
