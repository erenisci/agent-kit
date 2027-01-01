# ESP32 DevKit V1 (DOIT type, 30 pins)

**Status:** typical. Many makers, sources disagree by up to a millimetre and more: **every number has to be measured**
**Links:** [pinout and sizes](https://mischianti.org/doit-esp32-devkit-v1-high-resolution-pinout-and-specs/) · [a measured one](https://esp32.com/viewtopic.php?p=73027)

## Board frame

Component side up, USB at the left, antenna at the right. x from the USB edge, y from the edge with 3V3.

| What | Value | Source |
|---|---|---|
| PCB | 51.5 x 28.5 x 1.6 (another one: 51.8 x 28.2; narrow ones exist) | seller, forum |
| Holes | 2.8 to 3.0 in all corners, 43.9 apart lengthwise | forum |
| Pin rows | 15 each, 2.54; from row to row 22.9 or 25.4: count holes on the breadboard | varies |
| USB | Micro-USB, newer ones USB-C; level with the edge or up to 1 over it | look |
| Module | about 3.2 high, antenna at the end away from the USB | typical |

Plugged into a breadboard (`bb`, see `breadboards.md`):

```json
{"id": "esp", "on": "bb", "size": [51.5, 28.5, 1.6], "at": [10, 19], "headroom": 15, "zone": 0,
 "parts": [{"name": "usb", "box": [-0.5, 10.25, 0, 5.5, 18.25, 3.0], "metal": true},
           {"name": "antenna", "box": [44.5, 5, 0, 51.5, 23.5, 1.2], "antenna": true}]}
```

Opening for the plug: slot 13 x 9, `align` to `esp/usb`, `window_chamfer` 3. The shell of a Micro-USB plug reaches only about 6 mm in: the edge of the board stands close to the wall, or the slot is as large as the whole grip of the plug.
Espressif asks for 15 mm between the antenna and metal, battery or screen: `"antenna_keepout": 15`.
