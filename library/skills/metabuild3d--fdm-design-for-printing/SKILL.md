---
name: fdm-design-for-printing
description: Design rules for FDM 3D-printed parts - orienting parts against the load (anisotropy, weak Z layers), avoiding supports (45°, chamfers, teardrop holes, sacrificial layers, bridges), clearances and tolerances, print-in-place joints, snap-fit clips for enclosures, flat-sided pins/dowels, heat-set inserts and threads. Use whenever a part that will be printed is being modeled or reviewed (Fusion, SolidCraft, OpenSCAD, Onshape, any CAD), even when the user doesn't explicitly say "3D printing" but the part is going to a printer, or when they ask why a part broke along its layers.
---

# Designing parts for FDM printing

This skill is an order of thinking, not just a list of numbers. In FDM, geometry, orientation on the build plate and material are one decision: the same shape can be strong or brittle depending on how it lies on the plate. So orientation is chosen **before** details, and details (holes, clips, pins) are drawn to suit that orientation.

For materials (which Polymaker filament for which purpose, temperatures, Z strength) use the `polymaker-materials` skill. For execution in Fusion use `fusion-model-for-printing`.

## Workflow

1. **Loads.** For each part, write down: where the force acts, in which direction, whether it is bending, tension, shear or impact, whether it repeats (a clip opened 100 times), and the operating temperature. If the description doesn't say, ask the user - don't assume, because orientation depends on it.
2. **Orientation.** Choose which face lies on the plate so the largest stress runs *along* the layers (in the XY plane), not *across* them (in Z). See "Orientation" below.
3. **If one orientation can't satisfy everything** - split the part into several pieces, each printed in its best orientation, then join them (pins, clips, screws with inserts, glue). This is often better than supports and better than a compromise.
4. **Only then the details:** overhangs, holes, clearances, joints, connections - drawn for the chosen orientation.
5. **Check:** go through the checklist at the end before export.

When proposing a solution, always state the print orientation (which face down) and why.

## Orientation and anisotropy

An FDM part is strongest along the deposited strands, weaker between strands in the same layer, and weakest between layers (Z). According to Polymaker TDS data, tensile strength in Z is roughly 73-89% of the XY value for unfilled PLA/PETG/ABS/ASA/PC, but for HT-PLA and fiber-filled materials it drops to ~40-50%. The difference in **elongation at break** (toughness) is much larger: e.g. PolyLite PLA 6.3% in XY vs 1.8% in Z - a part loaded in Z fails brittly, without warning. Per-material details: `polymaker-materials`.

Practical rules:
- **Bending of a beam / cantilever / hook:** the beam lies on the plate (length in XY). The root of a cantilever must never sit on a layer boundary that bending pulls open.
- **Tension:** force direction in XY.
- **Internal pressure, pipes, containers:** the wall is in hoop tension - a vertical axis (Z) puts the circumference in XY; but the bottom-to-wall joint is then in Z - reinforce that transition with a radius.
- **Screw hole under pull-out:** a screw axis in Z means the thread/insert pulls layers apart - add enough walls (perimeters) and depth; if possible, put the hole axis in XY.
- **Hinge:** hinge axis parallel to the plate (in XY) so the pin doesn't snap along layers, but the hole is then horizontal - use a teardrop or a flattened pin (see below). A vertical axis gives round holes, but the pin breaks along layers when bent.
- **45° compromise:** a part tilted 45° shares load between XY and Z; useful when force acts in two directions (e.g. a pipe connector).
- **Strength comes from walls (perimeters), not infill.** For functional parts recommend 3-5 walls before more infill; thin features (clips, pins) end up entirely walls.
- **Internal corners always get a radius** - a sharp internal corner is a stress raiser and, in FDM, often a spot of poor layer bonding. R ≥ 0.5-1 mm; at a clip root R ≈ 0.5·thickness.

## Reducing supports

Baseline: overhangs up to ~45° from vertical print without support (each layer has ~50% support from the one below). Some materials and printers handle more, but 45° is a safe design number.

Techniques, from strongest to weakest:
1. **Reorient or split the part** - biggest effect, try first.
2. **Chamfer instead of fillet on bottom edges.** A bottom fillet starts as a horizontal (0°) overhang and droops. A 45° chamfer prints cleanly, makes removal from the plate easier and hides elephant's foot. For a rounded look: a chamfer blending into a fillet (a "chamfillet").
3. **Top edges:** fillets are fine (they are not overhangs).
4. **Horizontal holes - teardrop profile:** replace the top of the circle with a 45° point (or flatten the top ~0.3-0.4 mm above the circle on larger holes). Same function, no sagging. Holes up to ~5 mm usually survive without it, with a little ovality.
5. **Bridges:** a flat horizontal span between two supports prints without support if it's short (practically up to ~10-20 mm depending on material and cooling; test it). Design so the underside is a bridge, not a one-sided overhang.
6. **Counterbore on the bottom side / nut pocket above a hole:** two tricks:
   - **Sacrificial layer:** close the smaller hole with a one-layer-thick (0.2 mm) plate where it starts; the printer bridges over it and you punch it out with the screw afterwards. Also available in the slicer (Orca/Bambu Studio: Bridge counterbore holes → Sacrificial layer or Partially bridged).
   - **Stepped bridges:** the first layer bridges two sides (a strip as wide as the small hole), the next layer at 90° forms a square, and only then the circle. Gives a clean, accurate hole.
7. **Built-in (modeled) supports:** thin breakaway walls with a one-layer gap to the part - only when nothing else works.
8. **Never put supports in the clearance of moving parts** - support scars lock the joint. Put a support blocker over the gap in the slicer.

## Clearances and tolerances (starting values, 0.4 mm nozzle, 0.2 mm layer)

Numbers are **per side** (radial). Always keep them as parameters, because they depend on printer, material and orientation.

| Purpose | Per side |
|---|---|
| Press fit, pin into hole | 0 to 0.05 (or −0.05 interference) |
| Tight but removable fit, clip latch face | 0.10-0.15 |
| Sliding fit (drawer, rail, lid) | 0.20-0.30 |
| Print-in-place joint, hinge, chain | 0.30-0.40 |
| Clearance under an unsupported "roof" (overhang above the gap) | add +0.1 |
| Thread printed in plastic | flank offset −0.1 to −0.2 per side |

Additional rules:
- **Printed holes come out smaller than CAD** (usually 0.1-0.3 mm on diameter, small holes more). For an M3 clearance hole: 3.4 mm; M4: 4.5; M5: 5.5. For a self-tapping screw into plastic: ≈ nominal − 0.5 (M3 → 2.5 mm).
- XY accuracy is better than Z; any clearance that depends on layer height must be at least one layer more.
- First layers spread (elephant's foot) - the bottom edges of moving parts get a 0.4-0.6 mm chamfer.
- When fit is critical, suggest the user first prints a small test (a coupon with a series of clearances in the same orientation and material) - 20 minutes instead of throwing away 8 hours.
- Slicer XY hole compensation (Bambu/Orca) exists, but a correctly designed clearance in CAD is more reliable, because it also works for horizontal holes.

More detail and hole tables: `references/tolerances.md`.

## Print-in-place (PIP)

The mechanism prints assembled in a single job. Requirement: the air gap in CAD must be larger than the sum of printer error, strand swell and first-layer squish.

- Clearance 0.3-0.4 mm per side; in Z at least 1 layer + 0.1 mm.
- **Hinge axis in XY (lying down):** the pin is strong (load along the strands), but the top of the hole is an unsupported roof - use a **diamond/teardrop profile for pin and hole** (pin with a 45° top, or a square rotated onto its corner) or a **flattened pin** (see flat-sided pins), and add +0.1 mm to the roof.
- **Vertical axis:** round section is no problem, but the pin breaks along layers in bending - use only when the pin is short and thick (≥ 4-5 mm) or only rotates with no bending.
- **Conical (double-cone) joint:** a pin shaped as two cones (≤ 45°) - self-supporting, self-centering, no supports; the standard for print-in-place hinges.
- The pin belongs to one half, the barrel to the other; the pin body touches the barrel nowhere except across the gap.
- Bearing length ≥ 1.5× diameter, otherwise the joint wobbles.
- If it only moves after being "broken free" by hand, the clearance is marginal; for "moves straight off the plate" increase by 0.05-0.1.
- Add a hard stop (angle limit) geometrically - plastic has no sense of end-of-travel.
- The usual causes of fused joints: elephant's foot, over-extrusion, support in the gap, or a Z clearance smaller than one layer.

## Snap-fits (clips) for joining enclosure parts

The most common and easiest is the **cantilever clip**: a beam fixed at one end with a hook at the free end.

Rules:
1. **The beam lies in XY** (if the enclosure wall is vertical and the clip grows up out of the wall, its root is on a layer boundary!). If the clip must run in Z, halve the allowable strain (Fictiv recommendation: elongation in Z is ~50% lower). Better: design the clip to bend within the layer plane - e.g. a tab in the side wall that bends *sideways* (in XY), not *in and out* across the layers.
2. **Length-to-thickness ratio L/t:** PLA 8-10:1, PETG/ABS/ASA 5-8:1. A shorter/thicker beam cracks.
3. **Check strain:** ε = 1.5 · t · y / L² (y = hook height = deflection). Allowable (first assembly, once): PLA ~2-3%, PETG ~3-4%, ABS/ASA ~3-4%, PA (nylon) 4-8%. For repeated opening use ~60% of that; for a clip in Z, half. Details with a worked example: `references/snap-fit.md`.
4. **Tapered beam** (tip thickness ≈ half the root) spreads stress more evenly and allows up to ~1.6× more deflection.
5. **Root with a radius** R ≈ 0.5·t; never a sharp corner.
6. **Lead-in angle** 25-35° (easy assembly), **retention angle** 90° = permanent, 35-45° = removable.
7. **Latch face clearance** 0.10-0.15 mm; rest of the clip 0.2-0.3 from neighboring walls.
8. Leave room behind the beam for deflection (y + 0.3 mm) and, if it must be released, an opening for a tool.
9. Material: PLA is stiff and brittle - clips crack and creep under constant stress. For clips that are opened: PETG (e.g. PolyMax PETG), ABS/ASA, PA. TPU is not for clips (low stiffness, weak retention).
10. Alternative to clips on enclosures: **lip & groove** (a rim and groove around the perimeter for centering and sealing) + 2-4 clips or screws with inserts. Lip width ~ half the wall, clearance 0.15-0.2 per side.

## Flat-sided pins / dowels

Problem: a round pin (dowel, peg, small shaft) printed upright snaps along layers as soon as it sees bending or shear; printed lying down, its top sags and it's no longer round.

Solution: **a pin with one or two flat sides, printed lying on a flat side.** The strands then run along the pin, so shear/bending acts across strands, not across layers. Studies on printed dowels confirm that horizontally printed dowels carry more than vertical ones.

Geometry:
- Circular section of diameter d, cut by a flat on one side (D-profile, ~75-85% of the height remains) - flat side on the plate; or flats on two sides - flat on the bottom and top, so the top has no overhang.
- Alternative: hexagonal or octagonal profile lying on a face. Hexagon side faces are 30° from vertical, octagon 45° - both print without support; the top face is a short bridge.
- Ends chamfered 0.5-1 mm (lead-in and no elephant's foot).
- A lengthwise slot (split pin) gives elasticity for a press fit without cracking the hole.
- Hole for the pin in the other part: if the hole is vertical (Z) - round, the pin enters in any rotation; if the hole is horizontal - same D/teardrop profile as the pin, flat side down.
- Clearance: press fit 0 to −0.05 per side; sliding 0.15-0.2.
- Threaded stud (printed): better not - use metal threaded rod or a bolt; if it must be printed, use a 45° thread profile and a flat-split ("firewood") stud printed lying down.

## Inserts, screws, threads

- **Heat-set brass inserts** - the best removable joint. Straight hole (not tapered), blind hole ≈ 1 mm deeper than the insert, wall around the insert ≥ ~1.5-2× the insert diameter overall (at least ~3 mm of material at the side). The exact hole diameter depends on the insert manufacturer - take it from their table and confirm with a test coupon (CNC Kitchen M3 standard: typically ~4.0-4.4 mm as modeled). Soldering iron 10-20 °C above print temperature; press 90% in with the iron, the rest with a flat tool, and hold until it solidifies.
- **Self-tapping screws for plastic** - hole ≈ nominal − 0.5 mm, for one-time assembly.
- **Captive nut (hex trap)** - hex pocket +0.2 per side; side-entry pocket or a sacrificial layer.
- **Printed threads** - coarse only (≥ M8, pitch ≥ 1.5); flank offset −0.1 to −0.2; thread axis vertical; for Fusion see `fusion-model-for-printing` (free "3D-printed Metric Threads" profile).
- Screw pulling in Z: insert + enough perimeters (4+), or rotate the part.

## Other rules

- **Minimum wall:** 2× line width (0.8 mm) to be solid; functional wall ≥ 1.6-2 mm; stiffen with ribs, not thickness.
- **Large flat areas** (especially ASA/ABS/PA/PC) warp - round outer corners in plan (R ≥ 3-5 mm), avoid sharp corners on the plate, consider a brim.
- **Text/relief:** top surface, height ≥ 0.4-0.6 mm, stroke width ≥ 0.5 mm.
- **Living hinge:** thickness 0.4-0.8 mm, strands along the bend (hinge in XY), PP/PETG/PA/TPU, not PLA.
- **Joining parts larger than the plate:** dovetail / puzzle joint, pins + glue, or screws; place the joint where the bending moment is low.

## Pre-export checklist

- [ ] Loads known; largest stress in XY; orientation written down.
- [ ] All overhangs ≤ 45°, bridged, or solved with a chamfer/teardrop; no supports in moving clearances.
- [ ] Clearances are parameters, not typed-in numbers; values match the table and the material.
- [ ] Bottom edges: chamfer (elephant's foot), especially on moving and mating parts.
- [ ] Loaded internal corners have a radius.
- [ ] Clips: L/t and ε checked, root radius, bending in XY.
- [ ] Holes for screws/inserts sized correctly; enough wall.
- [ ] Material chosen for temperature, UV, repeated loading (see `polymaker-materials`).
- [ ] Test coupon suggested for critical fits.

## References

- `references/snap-fit.md` - formulas, allowable strain, worked example, clip types.
- `references/tolerances.md` - holes for screws, inserts, nuts, pins, test coupons.
- `references/sources.md` - where the numbers come from.
