# FDM/FFF DFM review method

This reference converts material-extrusion mechanisms into inspection questions. It intentionally avoids universal numeric limits. Use the selected capability profile for acceptance; use generic screening only to decide what needs closer review.

## Evidence taxonomy

Classify every rule used:

- **process principle** — follows from material extrusion behavior but does not supply a universal limit;
- **general screening guidance** / **literature guidance** — observed or synthesized under stated experimental/system conditions; may trigger review, not readiness;
- **validated manufacturing capability** / **capability rule** — demonstrated for a named machine/material/profile and acceptance method;
- **shop preference** — commercially or operationally preferred, not a physical impossibility;
- **user requirement** — demanded by function, quality, schedule, cost, or compliance.

Only validated manufacturing capability supports conclusions such as “ready for this manufacturing profile.” Everything else yields a risk finding, recommendation, or validation requirement.

When a number appears, also assign a threshold class: `validated-capability`, `manufacturer-documented`, `published-experimental-result`, `industry-heuristic`, or `illustrative-example`.

For a consequential finding, record observation, mechanism, boundary, consequence, intervention, and validation.

## Gate A — Digital and capacity readiness

### A1. File identity and integrity

Inspect:

- file name, part/revision, configuration, units, coordinate system, and intended body count;
- watertightness, normals/winding, open edges, self-intersections, degenerate or duplicate facets, disconnected shells, and zero-thickness contact;
- tessellation quality relative to critical curves and small features;
- repair actions applied by CAD import or slicer.

Why it matters: an apparently printable file can represent the wrong scale, wrong revision, altered geometry, or a surface model that the slicer repairs unpredictably.

Output: distinguish model defects from manufacturing limitations. Preserve the original file hash/revision when traceability matters.

### A2. Build envelope and handling margin

Inspect:

- oriented part extents;
- support, brim/raft, anchors, purge tower, toolhead clearance, and removal clearance;
- multi-part spacing, nesting, and collision zones;
- maximum mass or platform loading when relevant.

Why it matters: model-only envelope fit is insufficient when the production build needs auxiliary geometry or access.

Interventions: reorient, split, change machine, remove unnecessary purge/support strategy, or redesign joining features.

### A3. Process suitability

Ask whether FDM is appropriate for:

- consequence of failure;
- requested tolerance and surface;
- temperature, creep, wear, chemical, UV, moisture, flame, and electrical environment;
- quantity and repeatability;
- certification and traceability;
- part size, material, and post-processing.

Do not force a part into FDM because it is geometrically printable. Consider other additive or conventional processes when requirements dominate FDM’s advantages.

## Gate B — Deposition and toolpath survival

### B1. Deposited roads and layers

Material extrusion forms a part from finite-width deposited roads and finite-height layers. Actual road geometry depends on material rheology, nozzle, flow, temperature, speed, layer height, path planning, and cooling.

Inspect:

- whether critical walls receive zero, one, or multiple intentional paths;
- whether variable-width logic widens a feature or leaves gaps;
- whether a thin wedge repeatedly changes perimeter count;
- whether narrow roots, pins, ribs, lettering, grooves, and knife edges have stable path length;
- whether floor/roof thickness becomes a suitable integer set of layers under the selected profile;
- whether sudden section changes create voids or heat concentration.

A feature that is widened into existence is not dimensionally faithful to CAD. A feature that is represented by one path may be printable but fragile or variable.

### B2. Small islands and thermal cadence

Inspect layers containing:

- tiny isolated towers or pins;
- short loops with little cooling time;
- repeated starts/stops and seam concentration;
- features that emerge after long support or sparse infill regions.

Why it matters: local thermal history and minimum stable path length affect shape and bonding. The solution may be a different orientation, paired parts, sacrificial cooling geometry, profile control, or local redesign—but use only verified production methods.

### B3. Voids, shells, and infill

Do not treat infill percentage as a material property.

Inspect:

- perimeter/shell strategy around loads, holes, inserts, and interfaces;
- top/bottom closure and unsupported internal roofs;
- internal cavities that trap support or cannot be inspected/cleaned;
- sparse regions under fasteners or contact loads;
- whether the design should use modeled internal geometry rather than slicer-generated infill.

For structural or pressure-related performance, require process-specific analysis and testing.

## Gate C — Buildability and support strategy

### C1. Overhangs

Use this skill’s convention: `0° from vertical = vertical wall`; `90° = horizontal downward-facing surface`.

Inspect:

- area and location of downward-facing surfaces;
- local curvature and gradual versus abrupt overhang growth;
- material, layer height, line width, cooling, and speed scope;
- whether the surface is functional, cosmetic, or hidden;
- whether a different orientation or self-supporting profile removes the need for support.

A conventional 45° trigger is only a generic screen (**threshold class:** industry-heuristic; **knowledge level:** general screening guidance). Capability must come from the selected profile or test.

### C2. Bridges

A bridge spans between supported anchors; it is not just an overhang with a length.

Inspect:

- unsupported span and width;
- anchor length, direction, and stiffness;
- number of bridge layers and what they support next;
- allowable sag and whether the underside is critical;
- material, cooling, speed, and profile evidence;
- whether the bridge closes an inaccessible cavity.

Do not infer bridge capability from angle alone.

### C3. Support

Check three separate questions:

1. Can support be generated where needed?
2. Can it be removed or dissolved from the actual geometry?
3. After removal, will the surface, tolerance, function, and cleanliness be acceptable?

Inspect trapped cavities, narrow channels, internal lattices, support on seals or datum faces, weak small features near support, solvent/wash access, and operator/tool access.

Soluble support expands removal options; it does not automatically guarantee accuracy, surface, or clean-out.

### C4. Bed contact and build stability

Inspect:

- contact area and distribution, not just total area;
- sharp footprint corners and long edges;
- tall/slender features, center of mass, nozzle-contact exposure, and vibration;
- first-layer-critical features and elephant-foot sensitivity;
- anchors, brim/raft, tabs, stabilizers, and sacrificial structures when validated;
- removal forces and risk of part damage.

A larger footprint can improve adhesion yet increase thermal-stress exposure. Treat it as a tradeoff.

### C5. Thermal distortion

Risk can increase with:

- large flat regions;
- sharp corners and restrained shrinkage;
- long thin sections;
- abrupt mass/stiffness changes;
- high-shrink or semi-crystalline materials;
- inadequate chamber/ambient control;
- long builds and nonuniform cooling.

Potential interventions include orientation, segmentation, rounded footprint transitions, more uniform sections, process-controlled anchors, enclosure/chamber, material change, and post-build conditioning. Validate them for the selected material/profile.

## Gate D — Functional and quality capability

### D1. Layer direction and mechanical function

Inspect the load path, not just the part’s longest axis.

Map:

- tension, bending, shear, torsion, impact, peel, bearing, and fastener loads;
- where stresses open layer interfaces or concentrate at thin roots and notches;
- continuous-road direction around load-bearing features;
- snap features, hinges, cantilevers, and repeated cycling;
- screw/insert pull-out, local crushing, and creep;
- temperature and environment during load.

Material-datasheet bulk properties are not printed-part allowables. Infill percentage does not remove anisotropy, voids, thermal-history effects, or path-dependent stress concentration.

For consequential use, require qualified analysis using process-specific properties plus representative coupons/first articles.

### D2. Material and service environment

Record the exact grade/SKU where possible, not only `PLA`, `ABS`, `nylon`, or `PEEK`.

Inspect:

- operating and transient temperature;
- sustained load and creep;
- moisture conditioning and hydrolysis sensitivity;
- chemicals, oils, cleaners, UV, weather, wear, and impact;
- flame, smoke, toxicity, ESD, food-contact, medical, or biocompatibility claims;
- fiber/additive effects on nozzle wear, finish, anisotropy, and dimensional behavior;
- lot control, storage, drying, and regrind policy.

Do not infer compliance from a resin family name or generic datasheet.

### D3. Holes

Classify each critical hole by:

- axis relative to build direction;
- through/blind and depth;
- printed/as-machined intent;
- diameter/shape/position/circularity requirement;
- bearing, flow, fastening, alignment, or cosmetic function;
- access for drill, reamer, tap, insert, inspection, and chip removal.

Horizontal holes often create unsupported upper arcs and orientation-dependent shape error. Vertical holes can still be undersized or polygonal. Avoid one global scale factor. Use a matching coupon or planned secondary operation for critical bores.

### D4. Fits, joints, and moving parts

Identify the fit intent:

- clearance/sliding;
- location/transition;
- press/interference;
- print-in-place motion;
- snap or compliant feature;
- adhesive, solvent, weld, or mechanical joint.

Inspect clearance per side and total diametral clearance explicitly. Include first-layer effects, support contact, surface texture, shrinkage, and conditioning. Use a production-profile fit coupon when the fit matters.

### D5. Threads, inserts, and fasteners

Inspect:

- printed versus tapped thread intent;
- thread axis, pitch/size, engagement, and repeated-use requirement;
- pilot material for tapping or reaming;
- heat-set, press-fit, captive, or molded-in insert access;
- surrounding shell and bearing material;
- installation heat/force and pull-out requirement;
- nut/tool clearance and assembly sequence.

For repeated assembly or significant load, inserts or post-machined threads are often more controllable, but validate the selected method/profile.

### D6. Dimensional capability

Evaluate each critical characteristic separately:

- feature type, nominal size, orientation, location, and datum relation;
- as-built versus conditioned/post-processed state;
- support/bed/seam exposure;
- machine/material/profile and batch loading;
- measurement method and uncertainty;
- statistical evidence and sample size.

Do not use a single printer accuracy number to approve an entire drawing. If the requirement exceeds demonstrated capability, redesign, add machining stock, change orientation/process, or define a validation plan.

### D7. Surface and appearance

Translate vague requirements into acceptance:

- visual, tactile, sealing, sliding, optical, coating, cleaning, or aerodynamic function;
- allowed layer texture, seam, support witness, bed texture, gloss/color variation, and stair stepping;
- post-process stock and access;
- measurement or comparison standard.

Protect A-surfaces, seals, datum faces, precision bores, threads, and inaccessible areas from support/seam/bed contact where possible.

### D8. Post-processing and inspection

Inspect access and allowance for:

- support removal and washing;
- drilling, reaming, tapping, insert installation, sanding, machining, annealing, coating, sealing, or bonding;
- fixturing and datum creation;
- chips, debris, solvent, or trapped material;
- gauges, probes, CMM/scan/CT access;
- distortion or property changes introduced by post-processing.

A secondary process is part of the manufacturing plan and must be toleranced, inspected, costed, and validated.

## Gate E — Production readiness

### E1. Repeatability and traceability

A successful single print proves feasibility, not process capability.

For production, consider:

- locked machine, material lot/grade, nozzle, layer, slicer, profile, and build environment;
- material storage/conditioning;
- nozzle wear, calibration, maintenance, and machine health;
- build placement, nesting, and batch effects;
- operator and post-process variation;
- inspection frequency, traceability, and nonconformance handling;
- failure rate, reprint exposure, and spare capacity.

### E2. Time and cost

Use a matching slice and supplier data when possible. Include:

- model and support material;
- purge/tool-change waste;
- machine time and occupied capacity;
- setup, monitoring, removal, support cleanup, finishing, inspection, and packing labor;
- expected failure/reprint burden;
- fixture, coupon, and qualification cost;
- batch packing and yield;
- alternative process economics at quantity.

A geometry-only agent may make relative statements such as `orientation B is taller and likely slower`; it must not invent a dollar price or exact duration.

### E3. Part splitting and assembly

Consider splitting when it improves envelope fit, layer direction, support removal, surface, throughput, or repair. Evaluate:

- joint load path and tolerance stack;
- alignment features and assembly access;
- adhesive/fastener/process compatibility;
- leak/cleanliness requirements;
- added parts, labor, inspection, and failure modes.

Do not split automatically; the added assembly may be worse than the original print challenge.

## Findings and verdict discipline

A finding should answer: `What decision changes because of this?`

Use severity:

- **blocker** — known model/build incompatibility or stated requirement cannot be met under the selected validated profile;
- **high** — likely build failure, functional failure, serious quality miss, inaccessible post-process, or major rework;
- **medium** — meaningful repeatability, quality, labor, cost, or schedule risk;
- **low** — optimization or minor quality issue;
- **information** — useful observation without required change.

Use confidence:

- **high** — direct measurement, toolpath evidence, physical result, or matching validated rule;
- **medium** — clear geometry plus relevant literature/manufacturer evidence;
- **low** — image-only, generic guidance, incomplete requirements, or mismatched capability data.

A verdict is allowed only after the claim ceiling and critical unknowns are explicit.
