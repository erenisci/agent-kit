---
name: board-game-parts
description: Printed parts for board games - box inserts, card trays, token bowls, dice towers, tiles that join, figures, whole own games - with sizes, play and what has to be measured first. Use for anything that lies in a game box or on the table.
license: MIT
---

# Board game parts

## Measure first

In `docs/measures.md` (see `agent-kit--measure-and-fit`), in this order:

1. Box inside: length, width, height **up to the edge**, and how far the lid comes down. At the bottom and at the top: cardboard bulges.
2. What lies on top: boards and rules, thickness as a pile. This is taken off the height.
3. Cards **as they are used**: in their sleeves, width and height of one, thickness of the whole pile pressed lightly and not pressed.
4. Tokens: width, thickness, number of each kind. Dice, cubes, figures: largest sizes.
5. How many players take something out at once, and what stands on the table while playing.

Cards without sleeves, as a first guess only: standard 63.5 x 88, American 57 x 89 or 56 x 87, European 59 x 92, mini European 44 x 68, mini American 41 x 63, square 70 x 70, tarot 70 x 120. A standard card in a sleeve is about 66 x 91.

## Numbers to start with (mm)

| Part | Start |
| - | - |
| Play around cards | 1.5 on each side, 2 in height |
| Trays in the box | together 2 to 3 shorter and narrower than the box, 1 to 2 lower |
| Wall, floor of trays | 1.2 to 1.6 (three or four lines), floor 0.8 to 1.2 |
| Gap for the finger | 20 to 25 wide, down to the floor, or a hole in the floor to push from below |
| Token bowl | inside round at the bottom, radius 8 to 15: tokens slide up to the finger |
| Lid that holds | 0.2 to 0.3 play on each side, small bump of 0.3 to 0.5 |
| Trays that stand on each other | foot 2 high, 0.3 play on each side |
| Dice tower | shaft at least 2.5 times the largest die, 2 or 3 slopes of 45 to 60°, bowl with an edge of 20 |
| Tiles that join | play 0.1 to 0.2 on each side, chamfer of 0.4 below; print four, not forty |
| Hexagon | say whether the size is across the flats or across the corners: corner = flat x 1.1547 |
| Magnets | hole 0.1 to 0.2 wider, depth + 0.2, glue; mark the pole **before** gluing; never for small children |
| Figures | at least 1.0 for anything thin, 28 to 32 from foot to eyes, base 25 round, feet joined to the base |
| Writing | raised or sunk 0.6 deep, strokes at least 0.8, letters from 5 high |

A full insert is heavy and takes days: thin walls, holes in the floor, one tray first. Count hours and grams for the whole set before the user agrees.

## An own game

Rules come before parts: paper first, printed only after three evenings with paper. Every part must be told apart by shape and not only by colour, be picked up easily (at least 10 wide, 5 high), stand when bumped, and lie in a box that exists. Print one of each, play, then the rest. Children under 3: nothing that fits into a tube of 31.7 mm width.

Parts of other people's games: making a tray for the own box is fine; copying figures, logos or boards of a publisher, above all for selling, is not. `lawyer` if it is to be sold. Many models on the net forbid selling.

## A tray

`scripts/card_tray.py` makes trays for piles of cards side by side, with a gap for the finger:

```bash
uv run --no-project --with trimesh==5.2.6 --with manifold3d==4.0.0 --with scipy python card_tray.py tray.stl --card 66 91 --piles 30 45 --wall 1.6
```

Anything more special: model it in build123d with the same names for the sizes.
