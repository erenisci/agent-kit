# Example FDM DFM review — sensor bracket R03

> Fictional example. Dimensions, profiles, and evidence IDs are invented to demonstrate the skill’s reasoning and output structure.
>
> **Threshold class for all numeric values in this example:** illustrative-example (unless a finding explicitly cites a fictional validated profile rule).

## 1. Decision

- **Decision requested:** Select a build orientation and determine whether the bracket is ready for a 20-part ASA pilot run.
- **Part/revision:** `sensor-bracket.step`, R03; drawing R03.
- **Use:** Indoor machine sensor bracket. Two M4 screws locate the base. A 120 N downward service load acts 42 mm from the wall-mounted face. Failure consequence is moderate.
- **Verdict:** `conditionally-ready`

## 2. Evidence and claim ceiling

| Evidence | Status | Supports | Limitations |
|---|---|---|---|
| STEP R03 | measured | Analytic wall, rib, bore, and overall geometry | Does not show deposition paths |
| Drawing R03 | supplied | Material intent, two critical bore positions, flatness requirement, load statement | No printed-part allowable |
| `covari-example-fdm-asa-001` | supplied | Fictional scoped ASA feature and dimensional capability | Example-only; cannot authorize production |
| Slicer preview, candidate A and B | calculated | Perimeters, supports, seams, time/material comparison | No physical conformance evidence |

**Claim ceiling:** Geometry and toolpath conclusions are high confidence. Capability conclusions remain illustrative because the profile is fictional. Structural adequacy is not approved.

## 3. Capability context

- Enclosed material-extrusion system
- Example ASA black, 0.4 mm nozzle, 0.20 mm layer
- ExampleSlicer 7.4.1, `asa-standard-v7`
- Capability match: nominally matching, but profile status is `example-only`

## 4. Orientation comparison

| Candidate | Functional integrity | Critical geometry | Support/removal | Distortion/stability | Surface | Time/material | Disposition |
|---|---|---|---|---|---|---|---|
| A — wall-mount face on bed | Loaded arm is built mainly in XY roads but the arm root changes layers at the bend | M4 holes are vertical; locating face is first-layer affected | No support under arm; small support beneath cable clip | Large rectangular footprint; first-layer flatness is critical | Bed texture on locating face | 2 h 18 min, 64 g | Credible alternative |
| B — side face on bed | Principal bending tends to open layer interfaces less at the root; continuous contours surround the arm | M4 holes are horizontal and require reaming plan | Support under noncritical arm underside; removable | Taller build and smaller footprint; add validated stabilizer if required | Locating face avoids bed; support witness on underside | 2 h 54 min, 78 g | Recommended pending bore plan |

**Recommendation:** Candidate B better serves the stated load path and locating-face requirement. Its disadvantage is horizontal M4 hole quality and added support. Use printed pilot holes plus the documented drilling/reaming operation, then inspect bore position from the locating datum.

## 5. Top three decisions

1. **Use candidate B only with a defined post-machined bore plan.**  
   The orientation improves the arm-root load path but moves critical holes into a less favorable printed orientation.  
   **Evidence needed:** first article, bore position/diameter inspection, and assembly check.

2. **Do not use the current tapered cable-clip tip without accepting slicer widening.**  
   The top 6 mm is widened by the variable-width path generator relative to CAD.  
   **Action:** thicken/redesign the taper or update the clearance requirement to the sliced geometry.

3. **Obtain process-specific mechanical evidence before production release.**  
   The 120 N service load and repeated vibration are requirements, but no validated printed ASA allowable or representative bracket test was provided.

## 6. Findings

### ORIENT-01 — Candidate B has the better functional tradeoff

- **Category:** orientation
- **Condition:** Candidate B aligns the arm contours more continuously with the bending load and keeps the locating face away from bed contact; candidate A makes the critical locating face the first layer.
- **Affected requirement:** Bracket stiffness and locating-face flatness.
- **Mechanism:** Material-extrusion properties and surfaces depend on road/layer direction and build contact.
- **Evidence:** CAD load direction, drawing datum, two slicer previews.
- **Rule type:** process principle + user requirement
- **Severity:** high
- **Confidence:** medium
- **Recommendation:** Use candidate B for the pilot, subject to bore and mechanical validation.
- **Alternative:** Candidate A if the load is negligible and bed-contact flatness is demonstrated.
- **Validation:** First-article datum flatness and loaded deflection test.

### TOOLPATH-02 — Cable-clip tip is printable but altered

- **Category:** wall-feature
- **Condition:** The CAD taper reaches 0.34 mm; the selected variable-width profile widens the top 6 mm to its minimum perimeter width.
- **Affected requirement:** Cable clearance and geometric fidelity.
- **Mechanism:** The path generator widens thin features rather than preserving the nominal section.
- **Evidence:** STEP measurement and layer preview.
- **Rule type:** capability/toolpath evidence
- **Severity:** medium
- **Confidence:** high
- **Recommendation:** Increase clearance around the widened tip or redesign the taper to remain above the validated path width.
- **Alternative:** Accept the sliced geometry by revising the CAD/drawing if function is unchanged.
- **Validation:** Measure tip envelope on three pilot parts and perform cable insertion test.

### HOLE-03 — Horizontal M4 bores need a controlled secondary operation

- **Category:** hole-fit
- **Condition:** In candidate B the two M4 holes are horizontal; the drawing requires positional control to the locating face.
- **Affected requirement:** Fastener assembly and sensor location.
- **Mechanism:** The unsupported upper arc and path approximation can produce orientation-dependent bore shape/size; drilling can correct size but not automatically position.
- **Evidence:** CAD axis direction, drawing requirement, toolpath preview.
- **Rule type:** process principle + user requirement
- **Severity:** high
- **Confidence:** medium
- **Recommendation:** Print undersize pilots with machining stock, fixture from the locating datum, drill/ream using a documented operation, and inspect diameter/position.
- **Alternative:** Reorient to candidate A if the first-layer locating-face requirement can be met.
- **Validation:** First-article CMM or gauge inspection and assembly check.

### MECH-04 — Structural release lacks process-specific evidence

- **Category:** mechanical
- **Condition:** A 120 N offset load and vibration are specified, but no printed-material allowable or representative test is supplied.
- **Affected requirement:** Functional safety and service life.
- **Mechanism:** Printed response depends on material, roads, layers, thermal history, defects, geometry, and environment.
- **Evidence:** Drawing load statement; no matching mechanical evidence.
- **Rule type:** user requirement + process principle
- **Severity:** high
- **Confidence:** high regarding missing evidence; unknown regarding adequacy
- **Recommendation:** Qualified analysis using matching process data plus representative bracket or coupon testing.
- **Alternative:** Reduce consequence through a mechanical stop or redundant retention, then validate.
- **Validation:** Defined load/deflection and cyclic test with acceptance criteria.

## 7. Required before release

| Item | Why it can change the decision | Evidence |
|---|---|---|
| Real supplier capability profile | The bundled profile is fictional | Current approved machine/material/profile and evidence IDs |
| Bore operation and inspection plan | Candidate B depends on it | Work instruction and first-article results |
| Mechanical acceptance | Load adequacy is not established | Approved analysis/test plan and results |
| Cable-clip clearance decision | Slicer alters the tip | Revised CAD/requirement or measured acceptance |

## 8. Validation plan

| Uncertainty | Test | Conditions | Measurement | Acceptance |
|---|---|---|---|---|
| Bore position and size | Three first articles, printed candidate B, drill/ream operation | Production ASA profile and conditioning | Diameter and true position from locating datum | Drawing requirement |
| Arm stiffness/strength | Representative bracket load test | Production orientation/profile; service temperature | Deflection, permanent set, failure load | Engineer-defined limits |
| Cable-clip envelope | Three pilot parts | Production profile | Maximum envelope and insertion force | Assembly requirement |

## 9. Limitations

- No real supplier or machine capability evidence was supplied.
- No structural certification is provided.
- Cost excludes inspection, drilling/reaming, failure allowance, and supplier margin.
- No RFQ or file sharing was performed.
