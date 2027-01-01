# Validation record

Validated 2026-07-21 for pilot version 0.2.0. Publication-hygiene updates for 0.2.1 (license, provenance, numeric labeling, claim language) do not change schemas or evaluation structure; re-run the automated checks below after packaging.

## Automated checks completed

- `SKILL.md` YAML frontmatter parses successfully.
- Skill name matches the parent directory and follows lowercase hyphenated naming rules.
- Description length: 599 characters.
- Compatibility length: 203 characters.
- Main `SKILL.md`: 303 lines.
- Both JSON Schemas pass Draft 2020-12 schema validation.
- `references/capability-profile.example.yaml` validates against `assets/capability-profile.schema.json`.
- `examples/sample-review.json` validates against `assets/fdm-dfm-report.schema.json`.
- Sixteen activation cases and twelve behavior cases parse as valid JSONL.
- Relative Markdown links resolve to existing package files.
- Python scripts compile successfully.
- Mesh preflight tests pass:
  - closed cube geometry and orientation metrics;
  - bridge-like multi-component warning behavior;
  - build-envelope and unknown-unit handling.

Run the mesh tests with:

```bash
python scripts/test_analyze_mesh.py
```

## Not yet validated

- Activation reliability in each supported agent client.
- Review quality against a benchmark of real FDM parts.
- False-positive and false-negative rates.
- Technical approval by experienced FDM manufacturing practitioners.
- Correlation of capability-profile decisions with a real supplier's controlled process data.
- Structural, regulatory, or safety-critical suitability.

## Known tool limitations

The bundled mesh script does not generate slicer paths, calculate robust local wall thickness, identify bridges from layer support topology, predict thermal distortion, certify strength, or establish dimensional capability. Its result is geometry evidence only.

The official `skills-ref` validator was not available in the build environment. Equivalent frontmatter, naming, length, file-reference, schema, JSONL, compile, and unit checks were run independently.
