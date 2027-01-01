# Distance sensor HC-SR04

**Status:** typical: **measure the two eyes and their distance**, clones differ
| What | Value | Source |
|---|---|---|
| Board | 45 x 20, whole depth 15 | data sheets of sellers |
| Eyes | 16 wide, about 12 deep, about 26 from middle to middle | typical |
| Pins | 4 at the lower edge, straight or bent | look |

Both eyes look through the wall, level with its outside or 1 mm out: a wall in front of them, or a deep tunnel, gives false echoes. Two `panel_parts`, `cut` 16.5:

```json
{"id": "eye1", "wall": "front", "u": 30, "z": 18, "cut": {"d": 16.5}, "body": {"d": 16.2, "depth": 13, "nut_ac": 17, "nut_t": 1}, "metal": true}
```
