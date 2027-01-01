---
name: review-fdm-part
description: Review a CAD model, mesh, drawing, screenshot, slicer project, toolpath, or failed print for polymer material extrusion (FDM/FFF). Use when deciding whether a part is suitable for FDM; comparing build orientations; finding support, overhang, bridge, wall, small-feature, hole, fit, anisotropy, warping, tolerance, surface, post-processing, production, or cost risks; adapting the review to a printer or supplier capability profile; or preparing a structured DFM report. Do not use as structural certification or for resin, powder-bed, binder-jet, or metal AM except to recommend a different process.
license: Apache-2.0. See the repository root LICENSE and NOTICE.
compatibility: Works best with CAD or mesh measurement and slicer-preview tools. Includes an optional Python mesh preflight script using trimesh. Can perform a limited visual review when geometry tools are unavailable.
metadata:
  author: Covari
  version: "0.2.2"
  status: pilot
  domain: manufacturing
  process: polymer-material-extrusion
  reviewed: "2026-07-21"
---

# Review a part for FDM/FFF

## Outcome

Produce a source-aware, capability-aware first-pass DFM decision for a polymer material-extrusion part. Identify likely print, function, quality, post-processing, repeatability, and cost risks; compare credible build orientations; recommend the smallest effective intervention; and state what must be sliced, measured, tested, or confirmed before release.

This skill is an open, sourced, and testable workflow for agent-assisted FDM manufacturability review. It is an inspection protocol, not a certification, supplier substitute, or universal table of FDM limits.

## Claim ceiling

Never claim more than the available evidence permits.

| Evidence available | The agent may | The agent must not |
|---|---|---|
| Image or screenshot only | Identify visible geometry, likely feature classes, candidate orientations, and questions | Invent dimensions, hidden geometry, material, tolerance, or internal structure |
| STL, 3MF, OBJ, or other mesh | Measure mesh geometry if units are known; check envelope, manifoldness, shells, face orientation, and geometry-only overhang metrics | Infer design intent, true tolerances, nominal threads, material properties, or final toolpaths |
| STEP, B-rep, or native CAD | Measure analytic features, wall regions, hole axes, interfaces, and named faces when tools allow | Assume the slicer preserves every feature or that CAD geometry equals the printed result |
| Drawing or requirements | Identify material, tolerances, datums, critical surfaces, notes, loads, and acceptance criteria | Assume unshown geometry or declare manufacturability without checking the model/build plan |
| Slicer project or toolpath preview | Inspect actual paths, support, seams, omitted or widened features, layer changes, and estimates | Treat an estimated or valid toolpath as proof of physical conformance |
| Matching capability profile and test data | Make scoped capability findings for the stated machine, material, nozzle, layer, slicer, and conditions | Generalize the result to other profiles, materials, machines, or applications |
| Printed part and inspection data | Compare actual defects and dimensions with intent and build plan | Assign a single root cause without evidence that separates geometry, material, machine, and process effects |

Read `references/inspection-modes.md` when evidence is incomplete or mixed.

## Knowledge levels

Keep these three levels distinct in every consequential finding:

1. **Process principle** — how material extrusion behaves; never alone supports readiness.
2. **General screening guidance** — industry heuristic or published starting point; yields risk, recommendation, or validation need.
3. **Validated manufacturing capability** — named machine, material, profile, orientation, and acceptance evidence; only this level may support “ready for this manufacturing profile.”

Numeric values must also carry a threshold class: `validated-capability`, `manufacturer-documented`, `published-experimental-result`, `industry-heuristic`, or `illustrative-example`. See `references/fallback-screening.md` and `references/source-map.md`.

## Non-negotiable rules

1. Separate **observed**, **calculated**, **supplied**, **inferred**, and **unknown** information.
2. Every consequential numeric limit must identify its source, threshold class, knowledge level, and scope.
3. Generic guidance is a screening trigger, not a supplier capability or pass/fail rule.
4. A capability statement is valid only for its documented machine, material, nozzle, layer height, slicer/profile, environment, and evidence scope.
5. State the overhang angle convention. In this skill, overhang angle is measured from a vertical wall: `0° = vertical wall`, `90° = horizontal downward-facing surface`. The common `45°` screen is an industry heuristic, not a universal limit.
6. Compare at least two credible orientations unless the build direction is fixed by the user or process plan.
7. Do not optimize orientation for support alone. Consider function, layer direction, critical features, distortion, surface, inspection, post-processing, build height, and cost.
8. Treat the slicer/toolpath as a separate evidence layer. Report omitted, widened, repaired, compensated, or otherwise altered geometry.
9. Do not use nominal nozzle diameter as a complete minimum-feature rule. Actual paths depend on line width, layer height, path planning, material, and profile.
10. Do not use one global “printer accuracy” value for all features. Capability is feature-, size-, orientation-, material-, profile-, and inspection-dependent.
11. Do not reproduce third-party article prose, tables, figures, or paid standard text. Cite sources; keep Covari’s expression and workflow.
12. Do not infer structural safety from material datasheets, infill percentage, or visual print quality. Consequential parts require qualified engineering and representative testing.
13. Do not prescribe exact temperatures, speeds, flow, cooling, or compensation unless they come from the selected validated profile or a documented calibration method.
14. Do not report exact cost or time from geometry alone. Use a matching slicer/profile or label the estimate qualitative.
15. Do not upload files, submit an RFQ, contact a supplier, or place an order without explicit user authorization.
16. Inspect every supplied file before asking questions. Ask only blocking unknowns; continue a bounded first pass on decision-sensitive and optional gaps.

## Load supporting material progressively

- Read `references/fdm-review-method.md` for every substantive review.
- Read `references/inspection-modes.md` when deciding what can be concluded from the available files.
- Read `references/orientation-method.md` when orientation is open or disputed.
- Read `references/toolpath-inspection.md` when a slicer project, G-code, or preview is available.
- Read `references/capability-profile.md` when a printer, supplier, material, nozzle, slicer, or production cell is named, or when helping a supplier customize the skill.
- Read `references/fallback-screening.md` only when no validated capability profile exists.
- Use `assets/fdm-dfm-report-template.md` or `assets/fdm-dfm-report.schema.json` for the final result.
- Read `references/source-map.md` when a rule is contested, provenance is requested, or the skill is being updated.
- Run `scripts/analyze_mesh.py` when a supported mesh is available and the environment permits it. Treat its output as geometry evidence, not a manufacturing verdict.

## Workflow

### 1. Define the decision and success criteria

State the decision this review must support and what “good enough to proceed” means:

- Is FDM an appropriate process for this part and consequence of failure?
- Is the geometry likely to print under a named capability profile?
- Which build orientation best serves the stated requirements?
- What should change before slicing, quoting, ordering, or release?
- Why did a previous build fail or miss quality requirements?
- What capability data or tests are needed to turn a generic review into a supplier-specific decision?

Record success criteria explicitly: required function, quality bar, schedule/quantity constraints, acceptable post-processing, and what would make the part ready, conditionally ready, or not ready. Put the decision and failure consequence at the top of the report.

### 2. Inventory all supplied evidence

Catalog every artifact and requirement already in hand before asking for more:

- geometry source, file names, revisions, units, and scale;
- overall dimensions and build direction, if known;
- function, load cases, load directions, failure consequences, and service life;
- mating parts, fits, seals, fasteners, inserts, moving interfaces, and assembly access;
- tolerances, datums, critical-to-function dimensions, and inspection method;
- cosmetic and functional surfaces;
- material grade, color/additives, conditioning, and environment;
- printer, build volume, enclosure/chamber, nozzle, layer height, support system, slicer, and profile revision;
- quantity, schedule, target cost, acceptable post-processing, and traceability requirements;
- prior prints, defects, inspection data, and photos.

Mark each item `supplied`, `measured`, `calculated`, `inferred`, `unknown`, or `not applicable`. Do not invent missing evidence to complete the inventory.

### 3. Inspect supplied files before asking questions

Open and inspect every supplied file first. Extract what the files already answer.

Use applicable modes from `references/inspection-modes.md` as soon as the corresponding files exist:

- `visual-only` for images/screenshots;
- `mesh-geometry` for STL/OBJ/3MF and similar meshes;
- `cad-feature` for STEP/B-rep/native CAD;
- `requirements` for drawings, notes, and stated acceptance criteria;
- `toolpath` when a slicer project, preview, or G-code is already supplied;
- `capability` when a matching profile or machine/material package is supplied;
- `physical-result` for printed-part photos/measurements.

Run `scripts/analyze_mesh.py` when a supported mesh is available and the environment permits it. Quote units and limitations. Prefer measured or calculated facts from the files over premature clarification questions.

### 4. Attempt to upgrade the evidence

Before treating the current evidence ceiling as final, attempt the next upgrade along:

`visual → measurable geometry → sliced build plan`

- If only images exist, request or locate measurable geometry only when a blocking decision needs it.
- If mesh/CAD exists, measure and validate the digital model before asking for process trivia.
- If geometry exists but no slice/toolpath exists, attempt or request a matching slice/preview when deposition, support, omission, widening, or time/material claims are decision-sensitive.
- If a slice already exists, treat it as higher-priority evidence than CAD intent alone.

Do not skip an available upgrade. Do not claim sliced reality from CAD alone.

### 5. Resolve the process, material, machine, and capability context

Lock the manufacturing context that scopes every later claim:

- process family and whether FDM/FFF is the intended route;
- material grade/SKU, conditioning, and environment;
- machine/cell, build volume, enclosure/chamber, nozzle, support system;
- slicer, profile revision, layer height, and evidence date.

If a capability profile exists:

- verify scope match for the proposed build;
- distinguish `validated`, `review-required`, `experimental`, and `not-offered` states;
- treat nominal marketing specifications as context, not demonstrated capability.

If no matching profile exists:

- use `references/fallback-screening.md` only for risk screening;
- label numeric triggers `generic / unverified`;
- avoid definitive ready/not-ready claims for critical capability-dependent features;
- note the smallest supplier confirmation, slice study, or coupon needed.

### 6. Classify unknowns as blocking, decision-sensitive, or optional

For every unknown or weak item, classify readiness impact:

| Class | Meaning | Intake action |
|---|---|---|
| **blocking** | Without it, the stated decision cannot be responsibly advanced | Ask now, or stop with `insufficient-evidence-for-release` for that decision |
| **decision-sensitive** | Changes orientation, risk ranking, intervention, or confidence | Continue a bounded first pass; flag the dependency; ask only if still unresolved after file inspection and evidence upgrade |
| **optional** | Improves completeness but does not change the present decision | Do not block; note as follow-up |

Examples of often-blocking unknowns: units/scale, part revision identity, consequence of failure for structural claims, and the machine/material/profile scope when a readiness verdict is requested.

### 7. Establish the claim ceiling and context-readiness gate

State the claim ceiling from the inspection modes actually supported by evidence. Then gate whether the context is ready for deeper DFM analysis:

- `ready-to-analyze` — decision, evidence inventory, and context are sufficient for a bounded first-pass DFM review;
- `ready-with-stated-limits` — analysis may continue, but listed blocking risks remain outside the claim ceiling;
- `not-ready` — one or more blocking unknowns prevent useful analysis; ask those questions before gates and orientation tradeoffs.

Do not proceed into orientation ranking or readiness verdicts that exceed this gate.

### 8. Ask only the smallest set of blocking questions

Ask only for unknowns classified **blocking** after steps 3–7. Bundle them tightly. Prefer questions that unlock the stated decision over exhaustive questionnaires.

Do not ask for optional details first. Do not ask for information already extractable from supplied files. If the user cannot answer, continue only under `ready-with-stated-limits` or stop with `insufficient-evidence-for-release`.

### 9. State the analysis plan

Before deeper gates, state the short plan:

- which inspection modes will be used;
- which orientations will be compared, or why orientation is fixed;
- which DFM gates are in scope for the stated requirements;
- whether toolpath inspection is required now, later, or blocked;
- which findings can be decided now versus deferred to validation.

Then execute that plan.

### 10. Validate the digital model

Use geometry tools when available. Check:

- units, scale, revision, and intended body count;
- mesh watertightness, winding, open edges, degeneracy, self-intersection where tools support it, disconnected shells, and zero-thickness regions;
- build-envelope fit including support, brim/anchors, purge structures, and handling clearance;
- minimum local sections and features likely to vanish or change in slicing;
- enclosed voids, trapped support, and removal/cleaning access;
- bed-contact candidates, tall/slender regions, small isolated layers, and collision exposure;
- whether the model contains details that the available representation cannot resolve.

When using `scripts/analyze_mesh.py`, quote its units and limitations. Its orientation metrics ignore load cases, toolpath generation, thermal history, surface requirements, and physical capability.

### 11. Generate and compare build orientations

If orientation is not fixed:

1. Generate geometry candidates from principal faces/axes and function-driven alternatives.
2. Reject candidates that violate non-negotiable requirements or the build envelope.
3. Shortlist at least two credible candidates.
4. Compare them using `references/orientation-method.md`.

For each candidate, examine:

- critical loads relative to layers and deposited roads;
- support area, support contact on critical faces, and removal path;
- bridges, overhangs, roofs, and enclosed cavities;
- hole axes, pins, bosses, fits, threads, and insert access;
- stair stepping, seams, bed contact, and cosmetic surfaces;
- dimensional capability of critical features in that orientation;
- footprint, warping/curling exposure, build height, and stability;
- drilling, tapping, reaming, sanding, machining, cleaning, and inspection access;
- relative material, time, labor, and failure exposure.

State why the recommended orientation wins and what it sacrifices. If different priorities produce different winners, present the decision boundary instead of forcing one answer.

### 12. Run the FDM DFM gates

Use `references/fdm-review-method.md` and only the gates relevant to the part. Do not silently skip a gate containing a stated critical requirement.

**Gate A — digital and capacity readiness**  
Can the correct geometry be interpreted, sliced, placed, supported, and contained by the proposed system?

**Gate B — deposition and toolpath survival**  
Do walls, pins, ribs, text, gaps, roofs, floors, holes, and transitions receive intentional, stable toolpaths without unacceptable deletion or widening?

**Gate C — buildability and support strategy**  
Can the part build without unacceptable collapse, trapped support, instability, collision, curling, or thermal distortion?

**Gate D — functional and quality capability**  
Can critical loads, dimensions, fits, surfaces, environmental requirements, and post-processing be met with evidence appropriate to the risk?

**Gate E — production readiness**  
Is the build repeatable, inspectable, traceable, and economical at the requested quantity, or should the part/process be changed?

### 13. Inspect sliced reality

When a slicer project, slice preview, or trustworthy toolpath is available, follow `references/toolpath-inspection.md` and compare:

- source model and revision;
- selected machine, material, nozzle, layer height, and profile;
- generated perimeters/roads for every critical feature;
- omitted, widened, merged, repaired, compensated, or unsupported geometry;
- support interfaces, seams, bridges, small islands, top/bottom layers, and first-layer behavior;
- predicted material/time and post-processing burden;
- warnings or profile fallbacks.

A slice that completes is not evidence that dimensions, strength, finish, or repeatability meet requirements.

### 14. Write findings as decisions, not warnings

Each finding must contain:

- `condition`: what was observed or calculated;
- `affected requirement`: function, quality, cost, schedule, or uncertainty;
- `mechanism`: why material extrusion may create the consequence;
- `evidence`: file, measurement, tool output, profile rule, source, or test;
- `rule type`: process principle, literature guidance, capability rule, shop preference, or user requirement;
- `severity`: blocker, high, medium, low, or information;
- `confidence`: high, medium, or low;
- `recommendation`: the smallest effective intervention;
- `alternative`: when a tradeoff exists;
- `validation`: how to decide whether the issue is resolved.

A high-severity, low-confidence item is a validation requirement, not a verdict.

### 15. Prefer interventions in this order

When they satisfy the requirement, prefer:

1. build orientation or placement change;
2. verified slicer/profile change;
3. local geometry change;
4. part split, insert, fastener, or assembly change;
5. controlled drilling, reaming, tapping, machining, sanding, annealing, or other post-process;
6. material or support-system change;
7. different FDM platform or supplier;
8. different manufacturing process.

Do not recommend a geometry change when a verified build-plan change solves the problem with less impact. Do not recommend a profile change that has not been validated for the material and machine.

### 16. Issue the report

Use one verdict:

- `ready-for-matching-validated-profile`
- `conditionally-ready`
- `not-ready-for-selected-profile`
- `insufficient-evidence-for-release`

The report must include:

1. decision and verdict;
2. evidence and claim ceiling;
3. capability context;
4. orientation comparison;
5. top three decisions;
6. full findings;
7. required information before release;
8. validation plan;
9. limitations and safety boundary.

Use `assets/fdm-dfm-report-template.md` for prose or the JSON schema for machine-readable output.

### 17. Define validation

When capability is uncertain, propose the smallest test that isolates the uncertainty. State:

- representative machine, material, nozzle, layer, profile, and environment;
- coupon or first-article geometry and orientation;
- sample count or rationale;
- conditioning and post-processing;
- measurement method and datum strategy;
- acceptance criterion;
- owner, evidence location, and profile revision to update.

Examples include a wall/feature coupon, hole-and-fit coupon, overhang/bridge coupon, dimensional artifact, orientation mechanical coupon, insert pull-out coupon, warping plate, or instrumented first article.

“Print it and see” is not a validation plan unless the measured property and acceptance criterion are stated.

## Safety and process boundary

This skill does not certify structural strength, pressure integrity, biocompatibility, electrical safety, flame performance, food contact, medical suitability, lifting capability, or regulatory compliance. For consequential applications, require a qualified engineer, controlled material and process specifications, representative testing, inspection, and documented acceptance.

## Final self-check

Before returning the review, confirm:

- [ ] The decision, success criteria, and consequence of failure are explicit.
- [ ] All supplied files were inspected before questions were asked.
- [ ] Evidence upgrade was attempted along visual → measurable geometry → sliced build plan when relevant.
- [ ] Unknowns are classified blocking / decision-sensitive / optional.
- [ ] Claim ceiling and context-readiness gate are stated.
- [ ] Only blocking questions were asked, or the stop/limit is explicit.
- [ ] Every measurement has a source and units.
- [ ] Visual observations are not presented as precise geometry.
- [ ] Generic screening rules are labeled unverified.
- [ ] The machine/material/nozzle/layer/slicer/profile scope is stated.
- [ ] At least two credible orientations were compared, or the constraint fixing orientation is stated.
- [ ] CAD intent and sliced reality are distinguished.
- [ ] Loads, support removal, post-processing, inspection, and service environment were considered where relevant.
- [ ] Critical dimensions are evaluated feature-by-feature, not by one global accuracy claim.
- [ ] Every consequential finding has severity, confidence, mechanism, evidence, recommendation, and validation.
- [ ] The top three decisions are obvious.
- [ ] No structural or regulatory claim is presented as certified.
- [ ] No file disclosure, RFQ, or order occurred without authorization.

<!-- Changed by agent-kit on 1 January 2027: the optional hand-over to the authors' company and the evaluations were taken out. -->
