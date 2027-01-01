# Supplier and machine capability profiles

A capability profile converts generic FDM principles into scoped decisions for a specific production system. It is evidence, not marketing copy.

Use `capability-profile.example.yaml` as a starting point and validate profiles against `../assets/capability-profile.schema.json`.

## 1. Scope every capability

At minimum, bind geometry and quality claims to:

- machine model and machine/cell identifier where needed;
- build-volume definition and usable margin;
- material manufacturer, grade/SKU, color/additives, and conditioning;
- model and support nozzle/tool;
- layer height or allowed range;
- slicer, version, base profile, and overrides;
- enclosure/chamber and environmental controls;
- orientation or feature definition;
- post-processing state;
- measurement method, sample size, and evidence date.

A result for PLA with a 0.4 mm nozzle and one slicer profile does not automatically apply to ASA, carbon-filled nylon, a 0.8 mm nozzle, or another path generator. (**Threshold class for these diameters:** illustrative-example of scope mismatch, not universal limits.)

## 2. Separate state from physics

Use explicit states:

- `validated` — demonstrated under the stated scope and acceptance method;
- `review-required` — potentially achievable but requires engineering/supplier review;
- `experimental` — under development or supported by limited evidence;
- `not-offered` — the supplier does not sell the configuration or operation;
- `unsupported` — evidence shows the requirement is outside the profile;
- `unknown` — no current evidence.

`Not offered` does not mean physically impossible. `Unsupported` does not mean impossible on every FDM platform.

## 3. Model ranges and conditional rules

Prefer a rule with qualifiers:

```yaml
- feature: vertical_through_hole
  nominal_range_mm: [4, 12]
  orientation_deg_from_build: [0, 10]
  state: validated
  result:
    achievable_diameter_error_mm: [-0.25, -0.05]
    circularity_mm_max: 0.30
  conditions:
    material_sku: EXAMPLE-ASA-BLK
    nozzle_mm: 0.4
    layer_height_mm: 0.2
    slicer_profile: asa-standard-v7
    postprocess: none
  evidence_ids: [EV-DIM-ASA-007]
```

Avoid an unqualified scalar:

```yaml
minimum_hole_mm: 4   # anti-pattern example only — incomplete without scope/evidence
```

## 4. Recommended profile sections

### Identity and governance

- profile ID, version, owner, approver, status, effective date, expiry/review date;
- change history and evidence repository;
- machine maintenance/calibration prerequisites.

### Machine and build

- nominal and validated usable build volume;
- single/dual tool, support system, chamber/environment;
- nozzle/tool choices and restrictions;
- auxiliary clearances, purge, nesting, maximum load where relevant.

### Material

- exact SKUs and colors/additives;
- storage, drying/conditioning, reuse/regrind, traceability;
- environmental and certification claims with supporting documents;
- known wear or contamination restrictions.

### Geometry

- wall/path behavior;
- pins, ribs, text, slots, gaps, holes, bosses, threads, and inserts;
- overhang/bridge/support capability;
- trapped support and removal limitations;
- first-layer and bed-contact constraints;
- part-size/warping review triggers.

### Dimensional and surface capability

- feature-specific classes by size/orientation;
- as-built versus conditioned/post-processed state;
- datum and measurement method;
- surface/witness classes and protected-face rules;
- machining stock and secondary-operation capability.

### Mechanical and service evidence

- process-specific allowables or test data by orientation and environment;
- fatigue, creep, impact, temperature, moisture, chemicals, UV, wear, and flame where actually qualified;
- explicit statement when the profile is not suitable for structural design values.

### Post-processing and inspection

- support removal, washing, machining, drilling, tapping, inserts, annealing, coating, bonding;
- inspection methods, access, uncertainty, sampling, and traceability.

### Commercial preferences

- preferred quantities, part classes, lead-time categories, and manual-review triggers;
- operations not offered;
- IP/security/export restrictions if relevant.

Keep commercial preference separate from technical capability.

## 5. Build the profile from evidence

A practical sequence:

1. inventory machine, material, software, and post-process configurations;
2. identify decisions the skill needs to make;
3. run targeted coupons for walls/features, overhang/bridges, holes/fits, dimensional artifacts, warping, inserts, and mechanical orientation where relevant;
4. define measurement methods and acceptance criteria before testing;
5. store raw data, photos, toolpaths, machine/material/profile identity, and environmental conditions;
6. classify each rule and evidence strength;
7. validate the profile against known successful and failed parts;
8. version and review it after material, software, hardware, maintenance, or method changes.

## 6. Capability matching logic

A rule matches only when every mandatory scope field matches or the rule explicitly allows a range. If a proposed build falls outside:

- do not interpolate silently;
- mark `review-required` or `unknown`;
- identify the nearest evidence and the changed variable;
- request supplier confirmation or a targeted test.

## 7. Desktop versus industrial FDM

Do not encode `desktop` and `industrial` as quality labels. Describe actual controls and evidence:

- chamber and thermal management;
- material traceability and conditioning;
- support material and removal process;
- motion/extrusion control and monitoring;
- locked software/profile;
- calibration, maintenance, inspection, and quality system;
- validated feature/property capability.

A well-controlled desktop system may outperform an industrial system for a particular small feature; an industrial cell may dominate for high-temperature materials, soluble support, traceability, repeatability, or scale. The profile should make the difference explicit.
