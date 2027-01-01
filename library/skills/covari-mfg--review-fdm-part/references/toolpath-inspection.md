# Toolpath and slicer inspection

The toolpath is the agent’s best evidence of intended deposition, but it is not proof that the machine will create a conforming part.

## 1. Verify build identity

Record:

- source model file, revision, orientation, scale, and repair state;
- slicer and version;
- printer/machine definition;
- material and support material;
- nozzle/tool, layer height, profile name/revision, and overrides;
- build plate, location, nesting, brim/raft/anchors, purge structures, and support settings.

Do not compare two slice results unless these differences are controlled or intentionally part of the comparison.

## 2. Compare CAD intent with generated paths

For every critical feature, inspect layer preview and record:

- path count and width;
- omitted features;
- widened or merged walls;
- gap fill, variable-width paths, or discontinuities;
- top/bottom closure;
- internal voids and shell-to-infill transition;
- repair, compensation, simplification, or automatic feature conversion;
- layer at which the feature starts, changes, or disappears.

Classify changes:

- **faithful** — toolpaths represent the required geometry within a matching capability plan;
- **printable but altered** — geometry is intentionally or automatically changed and must be accepted or redesigned;
- **missing/unstable** — no reliable path or discontinuous path exists;
- **unknown** — preview or profile data is insufficient.

A slicer’s variable-width behavior can improve printability while creating a dimensional nonconformance. Report both facts.

## 3. Inspect support and bridges

Check:

- support contact location and interface strategy;
- support under critical/cosmetic faces;
- trapped support and removal path;
- soluble-support wash/drain access;
- bridge direction, anchors, span, width, and downstream layers;
- unsupported roofs and internal ceilings;
- support volume and removal labor;
- support-generated thin towers or collision-prone features.

Do not assume auto-support makes a design acceptable.

## 4. Inspect first layer and build stability

Check:

- actual first-layer contact and disconnected islands;
- first-layer expansion/compensation near fits and datum edges;
- brims, rafts, anchors, tabs, stabilizers, and removal consequences;
- tall slender regions and nozzle-contact exposure;
- abrupt changes in layer area;
- very short layer times or tiny islands;
- large flat layers and corners exposed to curl.

## 5. Inspect seams, surfaces, and path starts

Locate:

- seam concentration on seals, sliding faces, cosmetic surfaces, thin walls, and stress concentrations;
- support/bed witness on critical faces;
- visible stair stepping on sloped/curved surfaces;
- frequent starts/stops on tiny features;
- travel paths and stringing-sensitive enclosed regions when visible.

Do not translate a preview color into a surface-quality guarantee.

## 6. Inspect holes, fits, and post-process stock

For critical features, verify:

- path formation around the hole or boss;
- unsupported upper arcs of horizontal holes;
- pilot stock for drilling, reaming, or tapping;
- perimeter material around inserts and fasteners;
- clearance after first-layer effects and support contact;
- tool and fixture access after printing.

## 7. Inspect time and material estimates

Use estimates comparatively unless the supplier/profile has validated them. Include:

- model material;
- support and purge material;
- machine time;
- number of tool/material changes;
- layer count and build height;
- manual post-processing not represented by the slicer;
- expected failure/reprint burden and inspection.

A faster estimated build can still have higher total cost if support removal, finishing, or failure risk increases.

## 8. Toolpath safety

Treat arbitrary G-code or machine files as untrusted input. Prefer visualization or metadata extraction in a sandboxed/read-only environment. Do not execute or upload machine code. Verify machine/profile compatibility before using toolpath conclusions.

## 9. Report structure

For each critical feature, record:

```text
CAD intent → generated path → likely process consequence → requirement impact → action/validation
```

Example:

> **Illustrative example (not a universal rule):** The CAD rib is 0.34 mm at its tip. The selected variable-width perimeter profile widens it to the configured minimum perimeter width over the top 8 mm. The feature may print, but the tip will not preserve CAD thickness. Because the rib is a clearance feature, this is a high-confidence dimensional issue. Increase local clearance, redesign the taper, or validate the widened geometry in assembly.
