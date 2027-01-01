# Tolerances, holes and test coupons

All values are starting points for a 0.4 mm nozzle / 0.2 mm layer on a well-calibrated printer (Bambu X1C/H2D class). Treat them as parameters the user calibrates with their own coupon.

## Screw holes (CAD diameter, vertical hole)

| Screw | Clearance | Self-tapping into plastic | Socket head (DIN 912) counterbore |
|---|---|---|---|
| M2 | 2.4 | 1.6-1.7 | Ø4.2 × 2.2 |
| M2.5 | 2.9 | 2.0-2.1 | Ø5.0 × 2.7 |
| M3 | 3.4 | 2.5 | Ø6.0 × 3.2 |
| M4 | 4.5 | 3.3 | Ø7.8 × 4.2 |
| M5 | 5.5 | 4.2 | Ø9.2 × 5.2 |
| M6 | 6.5 | 5.0 | Ø11 × 6.2 |

Horizontal holes come out even smaller and oval - add +0.1 to +0.2 or use a teardrop.

## Nut pocket (DIN 934)

Hex across flats: M3 5.5 → CAD 5.8-5.9; M4 7 → 7.3-7.4; M5 8 → 8.3-8.4; M6 10 → 10.3-10.4. Depth = nut height + 0.2.

## Heat-set inserts

Hole diameter is **specific to the insert manufacturer** - always take it from their table (CNC Kitchen publishes a PDF poster with D1, D2, L and minimum wall W for M2-M10). Rules: straight hole, blind hole ~1 mm deeper than the insert, through hole no longer than the insert, no chamfer required. Holes print smaller than CAD and differ by orientation - CNC Kitchen has test parts (Printables) with a series of diameters in three orientations.

## Pins and shafts

| Fit | Per side |
|---|---|
| Press-fit metal pin into printed hole | −0.05 to 0 (hole ≈ nominal + 0.0-0.1, since it prints small) |
| Printed pin into printed hole, tight | 0.05 |
| Sliding | 0.15-0.2 |
| Rotation with slight play | 0.2-0.25 |
| Print-in-place | 0.3-0.4 |

## Ball bearings

Outer ring seat: nominal + 0.1 to +0.15 (it will print ≈ nominal); verify with a coupon, since the error depends on diameter.

## Test coupon - how to suggest it

A small block with a series of holes/pins in 0.05-0.1 mm steps, printed in **the same material, the same orientation and the same settings** as the real part. The user records the result as a parameter (e.g. `tol_slide`) and every future model inherits it.
