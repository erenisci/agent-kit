# Review FDM part — Covari manufacturing skill

An open, sourced, and testable workflow for agent-assisted FDM manufacturability review.

This skill synthesizes established additive-manufacturing principles into an agent-operable inspection workflow.

It is not a certification, substitute for supplier review, or universal table of FDM limits. Capability-dependent conclusions require evidence matching the intended machine, material, process profile, orientation, and acceptance criteria.

The purpose is not to replace a slicer, a machine capability study, a manufacturing engineer, or physical qualification. It is to give an agent a disciplined inspection protocol that converts available evidence into useful DFM decisions without turning generic internet rules into universal manufacturing limits.

## License and provenance

This pack is published under the repository-root [Apache License 2.0](../../LICENSE). See [NOTICE](../../NOTICE) and [SOURCES.md](../../SOURCES.md). Detailed citations live in [`references/source-map.md`](./references/source-map.md).

## What is different about this pilot

The skill changes its behavior according to the evidence available:

- an image supports visual hypotheses, not exact dimensions;
- a mesh supports geometric calculations, but not design intent or tolerances;
- CAD supports feature-level inspection, but not actual deposition paths;
- drawings supply requirements, but not hidden geometry;
- slicer/toolpath data reveals what will actually be deposited, but not physical conformance;
- validated capability data permits scoped pass/fail decisions;
- printed-part measurements support conformance and root-cause analysis.

Keep three knowledge levels distinct: **process principle**, **general screening guidance**, and **validated manufacturing capability**. Only the third supports readiness claims.

This is the central design decision of the 0.2.x line.

## Package map

```text
review-fdm-part/
├── SKILL.md
├── README.md
├── CHANGELOG.md
├── VALIDATION.md
├── references/
│   ├── inspection-modes.md
│   ├── fdm-review-method.md
│   ├── orientation-method.md
│   ├── toolpath-inspection.md
│   ├── capability-profile.md
│   ├── capability-profile.example.yaml
│   ├── fallback-screening.md
│   └── source-map.md
├── assets/
│   ├── fdm-dfm-report-template.md
│   ├── fdm-dfm-report.schema.json
│   └── capability-profile.schema.json
├── scripts/
│   ├── analyze_mesh.py
│   ├── test_analyze_mesh.py
│   └── requirements.txt
├── examples/
│   ├── sample-review.md
│   └── sample-review.json
└── evals/
    ├── activation.jsonl
    ├── behavior.jsonl
    └── rubric.md
```

## Typical use

Ask an agent with this skill installed:

> Review this STEP file and drawing for FDM. The part is a sensor bracket carrying a 120 N service load. Compare orientations, identify what can be concluded before slicing, and produce a release-oriented DFM report. The target is an enclosed printer using ASA, but no supplier capability profile is available yet.

The skill should:

1. state what it can inspect from the supplied files;
2. isolate missing requirements and capability data;
3. inspect geometry and candidate orientations;
4. distinguish process principles from generic screening guidance;
5. require a matching slice/profile and targeted validation for critical claims;
6. provide a prioritized report rather than a list of generic tips.

## Mesh preflight

The optional script provides reproducible geometry evidence from STL, OBJ, PLY, and other formats supported by `trimesh`.

```bash
python -m pip install -r scripts/requirements.txt
python scripts/analyze_mesh.py part.stl --units mm --all-axis-orientations --format markdown
```

With a build volume:

```bash
python scripts/analyze_mesh.py part.stl \
  --units mm \
  --build-volume 250 210 220 \
  --all-axis-orientations \
  --output evidence.json
```

The script does **not** calculate structural strength, robust local wall thickness, bridge support, thermal distortion, actual toolpaths, surface quality, or physical capability. Its result belongs in the evidence record, not in the verdict by itself.

Run its tests with:

```bash
python scripts/test_analyze_mesh.py
```

## Customizing for a supplier

Start from `references/capability-profile.example.yaml` and `assets/capability-profile.schema.json`.

A useful profile separates:

- machine and build-envelope facts;
- material and environmental controls;
- validated geometry capability;
- experimental/review-required regions;
- unsupported or commercially not-offered work;
- dimensional and surface evidence;
- post-processing and inspection capability;
- commercial preferences;
- evidence artifacts and revision dates.

Do not encode a number such as `minimum_wall: 0.8 mm` (**threshold class if used without evidence:** industry-heuristic / illustrative-example) without its material, nozzle, layer, slicer/profile, orientation, feature definition, test method, and acceptance criterion. Prefer `validated-capability` entries backed by named evidence IDs.

## Evaluation

`examples/sample-review.json` demonstrates the machine-readable report schema. `evals/activation.jsonl` tests when the skill should and should not activate. `evals/behavior.jsonl` tests evidence discipline, capability scoping, orientation tradeoffs, toolpath review, safety boundaries, and transaction approval. `evals/rubric.md` defines hard failures and a 100-point quality score.

## Status

Version **0.2.2** keeps the 0.2.1 publication hygiene and adds a sharper file-first intake workflow (unknown classification + readiness gate). It is not an expert-certified production standard.

Planned progression: numeric/evidence audit hardening (`0.3.0`), real-part testing (`0.4.0`), practitioner review (`0.5.0`), then public `1.0.0`.
