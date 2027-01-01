# Snap-fit - calculation and variants

## Cantilever clip (rectangular section, constant thickness)

Symbols: L beam length (root to hook), t thickness in the bending direction, b width, y deflection = hook height (undercut), E elastic modulus, ε strain at the root.

- Maximum strain at the root: **ε = 1.5 · t · y / L²**
- Allowable deflection for a given ε: **y = ε · L² / (1.5 · t)**
- Deflection force (normal to the beam): **P = b · t² · E · ε / (6 · L)**
- Mating / release force: **W = P · (μ + tan α) / (1 − μ · tan α)**, α = lead-in (or retention) angle, μ ≈ 0.3-0.5 for printed plastic.

Tapered beam (tip thickness = t/2 at root): allowable deflection ~1.6× higher for the same ε (factor Q from the BASF/Bayer snap-fit manuals).

With a 90° retention angle the clip doesn't open without a tool (permanent joint). For removable: 35-45°.

## Allowable strain (rough numbers for FDM, beam in XY)

| Material | Single use | Repeated (~60%) | If the beam is in Z (½) |
|---|---|---|---|
| PLA | 2-3 % | 1.5 % | 1 % |
| PETG / PolyMax PETG | 3-4 % | 2 % | 1.5 % |
| ABS / ASA | 3-4 % | 2 % | 1.5 % |
| PC | 3-4 % | 2 % | 1.5 % |
| PA (CoPA, dry/conditioned) | 4-8 % | 3-4 % | 2 % |
| CF/GF filled | 1-1.5 % | avoid | avoid |

Basis: elongation at break from the TDS (PolyLite PLA XY 6.3%, PETG 8.4%, ABS 17.9%, ASA 6.7%) with a safety factor of ~2; Fictiv's table for molded materials gives PLA 4-8%, ABS 7%, nylon 4-15% - a printed part is weaker, hence the lower numbers. Fictiv also recommends halving the allowable stress/strain for clips built in Z.

## Example

PETG, L = 12 mm, t = 1.5 mm, target y = 0.8 mm.
ε = 1.5 · 1.5 · 0.8 / 144 = 0.0125 = 1.25 % → OK, even for repeated use.
If y = 1.5 mm: ε = 2.3 % → OK only for a few openings; lengthen L to 15 mm → ε = 1.5 %.

If ε comes out too high: lengthen the beam, make it thinner (and wider to restore force), lower the hook, taper the beam toward the tip, or change material.

## Variants

- **U-shaped cantilever:** longer effective length in a small space.
- **Annular:** for cylindrical lids; in FDM it only works with the circumference in XY (vertical axis) and a shallow undercut (0.2-0.5 mm).
- **Torsional:** for buttons/rockers; torsion bar in XY.
- **Double clips with a slot** (arrow / "Christmas tree" pin): for mounting through a hole in sheet metal or a PCB.
- **PCB-holding clip:** cantilever from a wall or post, hook 0.5-1 mm over the board edge, 0.2-0.3 clearance to the PCB.

## Placement on an enclosure

- Clips symmetric, at least 2 per long side; lip & groove next to them for centering.
- Don't put a clip in an enclosure corner (too stiff, no deflection).
- Window in the other half: clip width + 0.3-0.4 total, hook height + 0.2.
- For an enclosure printed "open side up" the wall is vertical - a clip pulled out of the wall bends across layers. Solutions: make the clip a tongue in the plane of the wall that bends sideways (slot on both sides, bending in XY), print the clip as a separate part lying down and insert/glue it, or use PETG/PA and halve ε.
