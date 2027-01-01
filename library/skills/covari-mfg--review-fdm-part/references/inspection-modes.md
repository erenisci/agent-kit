# Inspection modes and claim ceilings

An agent reviewing an FDM part should combine evidence modes rather than pretend every file contains the same information. The final report must state which modes were used and what remained outside the claim ceiling.

## 1. Visual-only mode

**Inputs:** photograph, rendered image, CAD screenshot, slicer screenshot, or sketch without trustworthy measurements.

**The agent can:**

- identify visible feature classes: walls, ribs, bosses, overhang-like surfaces, cavities, holes, cantilevers, tall thin regions, large flat regions, likely cosmetic faces;
- propose candidate orientations and likely tradeoffs;
- identify missing views, section cuts, dimensions, and requirements;
- compare a failed print photograph with visible defect patterns as hypotheses.

**The agent cannot:**

- provide exact thickness, angle, span, gap, fit, tolerance, volume, support area, or build-envelope claims;
- confirm hidden cavities, internal walls, manifoldness, or unit scale;
- distinguish geometry failure from process/material/machine failure with confidence from appearance alone.

Use wording such as `visually appears`, `possible`, and `requires measurement`. Never reverse-engineer precise dimensions from perspective without calibrated scale and uncertainty.

## 2. Mesh-geometry mode

**Inputs:** STL, OBJ, PLY, 3MF mesh, or other tessellated geometry.

**The agent can, with suitable tools:**

- calculate extents, surface area, enclosed volume when watertight, shell count, face normals, and build-envelope fit;
- identify open/non-manifold geometry, disconnected components, inverted or inconsistent winding, degenerate facets, and very small triangles;
- calculate geometry-only downward-facing area for a declared build direction;
- compare principal-axis orientations by height, footprint, contact area, and overhang-area proxy;
- locate candidate thin or small regions if the analysis tool supports local thickness/distance fields.

**The agent cannot infer reliably:**

- units when the file does not encode them;
- design intent, nominal hole/thread definitions, feature tolerances, datums, material, or critical surfaces;
- actual extrusion paths, bridge classification, support removability, warping, layer adhesion, or dimensional capability;
- whether a shell is intentionally separate or an export error.

Record the mesh resolution. A coarse tessellation can distort curvature, small holes, and angle calculations.

## 3. CAD-feature mode

**Inputs:** STEP, Parasolid, ACIS, IGES, native parametric CAD, or an assembly with feature metadata.

**The agent can, with suitable CAD tools:**

- measure analytic faces, radii, wall regions, hole axes, draft/overhang angles, gaps, contact interfaces, and candidate split planes;
- inspect assemblies for access, interference, hardware, and mating geometry;
- use named features, configurations, material assignments, and design parameters when present;
- identify critical faces more reliably when model metadata is available.

**The agent still cannot:**

- know actual slicer path generation or whether repair/meshing changes geometry;
- claim physical capability without matching process evidence;
- assume model metadata is current or that every modeled thread will be printed as-modeled.

Preserve feature identifiers or annotated screenshots so findings can be located in CAD.

## 4. Requirements mode

**Inputs:** drawing, specification, user statement, bill of materials, test plan, or acceptance document.

**The agent can:**

- identify tolerances, datums, critical characteristics, material and finish requirements, load/environment conditions, inspection methods, quantity, and regulatory constraints;
- find contradictions, missing acceptance criteria, and requirements that are not well matched to FDM;
- map each critical requirement to a geometry feature and evidence need.

**The agent cannot:**

- assume the drawing and model revisions match;
- assess hidden geometry from a drawing that omits it;
- treat a tolerance callout as achievable simply because it is specified.

## 5. Toolpath mode

**Inputs:** slicer project, slice preview, machine build file, validated G-code visualization, or layer/toolpath export.

**The agent can:**

- verify selected machine, material, nozzle, layer, support, and profile when encoded;
- inspect actual perimeter/road count, variable-width paths, omitted or widened features, top/bottom layers, support interfaces, seams, bridges, first layer, small islands, and warnings;
- compare predicted time and material across candidate build plans;
- locate where CAD intent is changed by repair, compensation, simplification, or path planning.

**The agent cannot:**

- prove extrusion consistency, bonding, thermal control, dimensional conformance, surface quality, or absence of machine defects;
- rely on G-code from an unknown or untrusted source without safe parsing and machine/profile verification;
- claim the estimate is commercially accurate without labor, failure, post-process, and supplier data.

## 6. Capability mode

**Inputs:** versioned supplier/machine capability profile and its evidence artifacts.

**The agent can:**

- issue scoped pass/fail/review-required findings when the proposed build matches the profile scope;
- select validated coupon results, dimensional classes, support methods, materials, and post-process capabilities;
- distinguish physical capability from shop preference or service offering.

**The agent cannot:**

- extend a profile to another material, nozzle, layer, slicer, orientation, machine state, environment, or feature definition without evidence;
- treat an expired or untraceable result as current capability;
- infer current capacity, lead time, or price unless live commercial data is supplied.

## 7. Physical-result mode

**Inputs:** printed part, inspection report, CT/scan, dimensional data, mechanical test, print log, material lot, machine log, or defect photographs.

**The agent can:**

- compare actual dimensions and defects with CAD, drawing, toolpath, and profile;
- classify failure hypotheses and identify the next discriminating test;
- update a capability profile when the evidence is controlled and traceable.

**The agent should use a causal evidence ladder:**

1. confirm geometry and revision;
2. confirm machine/material/profile and environmental state;
3. compare toolpath with intent;
4. inspect process logs and defect location;
5. measure the relevant property;
6. change one meaningful variable or run a designed experiment when root cause matters.

A visually plausible failure mechanism is not a confirmed cause.

## Combining modes

The strongest pre-release review usually combines:

```text
CAD or mesh + drawing/requirements + matching capability profile + slicer preview
```

The strongest production conclusion adds:

```text
representative first article + inspection/test evidence + controlled process traceability
```

When modes conflict, do not average them. Identify the revision, scope, or assumption causing the conflict and resolve it before release.
