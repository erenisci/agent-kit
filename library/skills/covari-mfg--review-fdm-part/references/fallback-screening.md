# Generic fallback screening — use only without a matching capability profile

These rules help an agent decide where to investigate. They are not supplier acceptance criteria, design guarantees, or substitutes for slicing and testing.

Every finding based on this file must be labeled `generic / unverified` and have low or medium confidence unless direct geometry/toolpath evidence raises confidence about the condition itself.

## Knowledge levels

Use these three levels consistently:

| Level | Meaning | Allowed conclusion |
|---|---|---|
| **Process principle** | Follows from material-extrusion behavior | Risk finding or inspection question |
| **General screening guidance** | Industry heuristic or published starting point without matching validation | Risk finding, recommendation, or validation requirement |
| **Validated manufacturing capability** | Named machine, material, profile, orientation, and acceptance evidence | Scoped pass/fail such as “ready for this manufacturing profile” |

Only the third level supports readiness claims. Numbers in this file are **general screening guidance** unless a matching capability profile upgrades them.

## Numeric threshold classes

When stating a number, assign one class:

- `validated-capability`
- `manufacturer-documented`
- `published-experimental-result`
- `industry-heuristic`
- `illustrative-example`

## 1. Overhang review trigger

**Knowledge level:** general screening guidance  
**Threshold class:** industry-heuristic  
**Value:** review downward-facing regions at approximately **45° or more from vertical** when no support/capability data exists  
**Angle convention:** `0° = vertical wall`, `90° = horizontal downward-facing surface`

A 45° overhang boundary is commonly used as an initial screening heuristic. It is not a universal process limit. Actual performance depends on the material, layer height, extrusion profile, cooling, geometry, orientation, and acceptance criteria.

Do not report `fails above 45°`. Report `crosses a generic review boundary; slice or test the selected profile`.

## 2. Bridge review trigger

**Knowledge level:** general screening guidance  
**Threshold class:** industry-heuristic  
**Value:** review unsupported bridges around **10 mm or longer** when no profile is available; also review shorter spans when sag, surface, or dimensional requirements are tight

Short bridge lengths appear in manufacturer starting examples. Bridge capability depends strongly on span, width, anchors, material, cooling, speed, layer height, and what subsequent layers require.

Do not treat length alone as a pass/fail rule.

## 3. Road-width survival

**Knowledge level:** process principle (with screening ratios)  
**Threshold class:** industry-heuristic for the one-/two-road review bands

Any critical CAD section thinner than one intended extrusion width is at high risk of omission or widening until the actual slicer is inspected. Sections between roughly one and two intended roads deserve review for path stability, dimensional alteration, and fragility.

Do not calculate capability from nozzle diameter alone. Modern path generators may vary extrusion width; other slicers may omit or thicken features.

## 4. Holes and fits

**Knowledge level:** process principle / general screening guidance

Flag:

- horizontal circular holes with an unsupported upper arc;
- small holes whose function depends on shape or size;
- blind holes without post-process access;
- press, sliding, location, or print-in-place fits without profile-specific coupon data;
- fastener holes close to first-layer expansion, support, or thin walls.

Do not apply one global XY or hole compensation. Recommend a matching fit/hole coupon or a designed drilling/reaming operation.

## 5. Wall and feature stability

**Knowledge level:** process principle / general screening guidance

Review:

- one-road walls and isolated thin ribs;
- tall slender walls, pins, and towers;
- knife edges and tapers that become narrower than stable paths;
- small text/logos and short extrusion segments;
- abrupt thickness changes and very thin roots beneath loads.

The slicer preview is the deciding evidence for path existence; physical validation is required for strength and repeatability.

## 6. Warping and bed-contact screening

**Knowledge level:** process principle / general screening guidance

Increase review priority for:

- large flat footprints;
- sharp corners and long straight bed-contact edges;
- long thin sections;
- abrupt changes in mass or stiffness;
- high build height with small contact area;
- high-shrink/semi-crystalline materials or uncontrolled ambient conditions;
- critical geometry in the first few layers.

Do not claim a brim, raft, enclosure, or material change will solve the risk without profile evidence.

## 7. Support removal

**Knowledge level:** process principle

Treat any internal cavity, channel, lattice, undercut, or narrow slot requiring support as high-priority until removal or dissolution access is demonstrated. Support availability, removability, and noninterference with function are separate checks.

## 8. Dimensional screening

**Knowledge level:** general screening guidance

Do not approve a tolerance from a generic service-provider table. Request:

- feature type and nominal size;
- orientation;
- material/profile;
- as-built or post-processed state;
- datum and inspection method;
- matching capability evidence.

Where none exists, recommend a dimensional artifact or first article.

## 9. Mechanical screening

**Knowledge level:** process principle

Flag a functional feature when its likely primary tension/bending opens layer interfaces, when a thin root carries load, or when creep/temperature/environment matters. Do not assign an allowable strength. Require process-specific material data and representative validation proportional to consequence.

## 10. Sources for these screens

The broad triggers are synthesized from the source map. Source materials informed the variables to inspect; their wording, tables, and figures are not reproduced here. Especially:

- Patterson, Chadha, and Jasiuk (2021) for mapped material-extrusion constraints and their system dependence (`LIT-01`);
- Medellin-Castillo and Zaragoza-Siqueiros (2019) for geometry, quality, material, and support/orientation categories (`LIT-02`);
- UltiMaker FFF design guidance as a source of commonly used overhang/bridge **starting examples**, not universal limits (`DOC-04`);
- Stratasys and Prusa slicer documentation for feature omission, thickening, variable width, supports, anchors, and stabilizers (`DOC-01`–`DOC-03`).

See `source-map.md` and the repository root `SOURCES.md` for URLs and the provenance boundary.
