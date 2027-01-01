# Orientation comparison method

Orientation is a multi-objective manufacturing decision. Geometry-only support minimization is not sufficient.

## 1. Generate candidates

When orientation is unconstrained, generate candidates from:

- six principal axis directions or stable planar faces;
- primary functional/load directions;
- critical hole/fit/tolerance directions;
- protected cosmetic or sealing faces;
- support-removal and post-machining access;
- plausible split-and-join alternatives.

Geometry tools can rank principal directions by height, footprint, bed-contact proxy, and downward-facing area. Treat that ranking as a shortlist only.

## 2. Apply hard constraints first

Reject or hold candidates that:

- exceed the actual build envelope including auxiliaries;
- trap mandatory support or prevent required cleaning;
- make a critical post-process or inspection operation inaccessible;
- place a known critical load in a prohibited direction under validated design allowables;
- put a protected surface on support/bed contact when the requirement forbids it;
- violate a matching supplier capability rule.

Do not reject a candidate solely because it crosses a generic screening trigger.

## 3. Compare decision dimensions

Use a table with evidence and confidence for each candidate:

| Dimension | Questions |
|---|---|
| Functional integrity | How do tension, bending, shear, peel, impact, and fastener loads relate to layers and road direction? |
| Critical geometry | Which holes, fits, walls, pins, slots, and datum relationships become easier or harder? |
| Support and removal | How much support, where does it touch, can it be removed, and what damage/labor follows? |
| Thermal/build stability | What are the footprint, sharp corners, long sections, build height, small islands, and collision/curl risks? |
| Surface and appearance | Where are stair steps, seams, bed texture, and support witnesses? |
| Post-process and inspection | Can drills, taps, inserts, tools, probes, and fixtures reach the required features? |
| Time, material, and yield | What does a matching slice predict, and what is only qualitative? |

## 4. Optional weighted decision matrix

Use weights only after hard constraints and only when the user’s priorities are known.

**Threshold class for the sample weights below:** illustrative-example  

A starting point for a functional prototype might be:

```yaml
functional_integrity: 30
critical_geometry: 20
support_and_removal: 15
thermal_and_stability: 15
surface_and_appearance: 10
postprocess_and_inspection: 5
time_material_and_yield: 5
```

For a visual model, surface may dominate. For production tooling, dimensional/thermal behavior may dominate. State every weight and score rationale. Never present a geometry-only numeric score as manufacturing truth.

## 5. Angle convention

This skill uses overhang angle from a vertical wall:

```text
0°  = vertical wall
45° = conventional generic review boundary (industry-heuristic screening only)
90° = horizontal downward-facing surface
```

**Knowledge level for 45°:** general screening guidance  
**Threshold class:** industry-heuristic  

The 45° mark is a common initial screen, not a validated process limit. Always include the convention in calculations and reports. Some sources and slicers use angle from horizontal or from the surface normal, which reverses or shifts the number.

## 6. Geometry-only metrics

Useful pre-slice metrics include:

- oriented extents and build height;
- projected footprint;
- estimated planar bed-contact area;
- downward-facing surface area above a declared overhang angle;
- distribution of unsupported-face heights;
- aspect ratio and tall/slender proxy;
- build-volume fit.

These metrics do not capture bridge anchors, actual support generation, thermal distortion, loads, surface requirements, slicer algorithms, or physical capability.

## 7. Orientation conclusion

The final statement should have this form:

> **Recommend candidate B for the stated priority of dimensional fit and load direction.** It keeps the loaded arm’s principal roads continuous and leaves the two locating bores vertical, while moving support to a noncritical underside. Candidate A uses less support and is shorter, but places the arm root in a higher-risk interlayer opening mode. Confirm candidate B with the selected ASA profile, slicer preview, and a first-article bore/deflection check.

When the evidence cannot resolve the tradeoff:

> Candidate A is preferable for appearance and support labor; candidate B is preferable for the stated load direction. The decision requires the allowable surface witness and process-specific mechanical requirement.
