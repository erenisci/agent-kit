---
name: measure-and-fit
description: Getting sizes from a person, keeping them in one sheet in millimetres, choosing the play between parts, and measuring the finished file against the sheet. Use for every printed part that has to fit something.
license: MIT
---

# Measures and fits

Everything in **millimetres**. A file without a unit is the commonest fault: 10 cm is 100.

## The sheet: `docs/measures.md`

| Name | mm | Measured with | Times | What it must fit | Fit wanted | Kind |
| - | - | - | - | - | - | - |
| phone_width | 71.5 71.6 71.5 | caliper | 3 | holder, inside | slide | measured |
| phone_button_y | 48 | ruler | 1 | gap | 2 mm free | measured, rough |
| screw_d | 3.0 | - | - | post | - | data sheet |

Kind is `measured`, `data sheet` or `guessed`. **Nothing guessed decides a fit.** The names become the names of the parameters in the model: one size, one name, everywhere.

## Asking somebody for a size

One size at a time, with a drawing of the object and an arrow. Say where the tool goes ("the long jaws around the widest place, close gently, read the number"), and how often: what must fit is measured three times at different places, and the largest counts for a hole around it, the smallest for a peg inside it. Measure the object as it is used: a phone in its case, cards in their sleeves, as a pile.

- Caliper: 0.1 mm, good for fits. Outside jaws, inside jaws, depth rod: say which.
- Ruler: 0.5 to 1 mm. Good for boxes, not for fits.
- No tool: printed paper at 100 percent with a ruler line that is checked first; a strip of paper around something round, length divided by 3.1416.
- Photo with a ruler or a bank card (85.6 x 54 mm) beside it, in the same plane, from straight above: shape and a first guess. A few percent wrong, so 2 mm in 60. Never a fit.
- Radius: a printed card with arcs held against it. Hole distance: outer edge to outer edge, minus one diameter.

Then build a **test piece** of the critical place alone: a ring, a corner, a slice 3 mm high. Ten minutes of printing instead of ten hours.

## Play between parts, per side

On a diameter count it twice. Starting points for a 0.4 mm nozzle and PLA; they differ from printer to printer:

| Fit | Per side |
| - | - |
| Pressed in | 0 to 0.05 |
| Holds, comes off by hand | 0.10 to 0.15 |
| Slides | 0.20 to 0.30 |
| Loose, lid on a box | 0.30 to 0.40 |
| Printed in one piece and moving | 0.30 to 0.50 |

Small upright holes come out 0.1 to 0.3 too narrow. The first layer spreads: a chamfer of 0.3 to 0.5 at the bottom edge, or it does not fit at the table side. Play is a parameter with a name, never hidden in a number.

`scripts/fit_coupon.py out.stl` makes a bar with six holes (play 0.0 to 0.5 per side) and a peg of 10 mm. Print once for each printer and material, try the peg, write the result into `docs/printer.md`.

## Measuring the finished file

Measure the file that is really sliced, not only the model:

```bash
uv run --with trimesh==5.2.6 --with manifold3d==4.0.0 --with scipy --with shapely --with networkx --with lxml --with rtree python measure.py part.stl --expect 73.4 58.2 20 --bed 220 220 250 --hole 4.0@10
```

It prints size, bodies, closed or not, volume, thinnest wall, circles at a height, and ends with 1 if something differs from what was expected by more than `--tol` (0.05). `--hole 4.0@10` means: at height 10 there must be a hole of 4.0. `uv run --with` puts the packages into a temporary place and installs nothing in the project; the first time it loads them. STEP files are measured with build123d: `import_step(f).bounding_box().size`, and the radius of the cylinder faces.

After printing the user measures the real part at the same places. The difference goes into the sheet: that is how the next one fits.
