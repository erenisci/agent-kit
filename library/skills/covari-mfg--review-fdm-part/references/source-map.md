# Source map and provenance

Reviewed 2026-07-21.

This skill is an original Covari-authored synthesis.

External publications were used to understand manufacturing principles, identify relevant variables, and verify technical claims. Their text, illustrations, tables, and proprietary materials are not included or relicensed here.

A source being listed does not imply endorsement of Covari or this skill.

The repository Apache License 2.0 applies to Covari’s expression and artifacts in this pack. It does not relicense Hubs, Stratasys, UltiMaker, Prusa, ISO/ASTM, academic, or other third-party materials.

See also the repository root [`SOURCES.md`](../../../SOURCES.md).

## How sources are used

Priority for a specific manufacturing decision:

1. matching physical test and inspection data;
2. matching versioned supplier/machine capability profile;
3. exact manufacturer documentation for the selected machine/material/software;
4. applicable standards and primary peer-reviewed literature;
5. recognized textbooks and technical reviews;
6. reputable manufacturing-platform guidance;
7. generic fallback screening.

Do not average conflicting limits. Compare material, machine, nozzle, layer, orientation, geometry definition, environment, test method, and acceptance criterion.

## Agent Skill format

### AS-01 — Agent Skills specification

- URL: https://agentskills.io/specification
- Use: required `SKILL.md` frontmatter, directory structure, progressive disclosure, references/assets/scripts, and validation.
- Scope note: governs packaging and loading, not FDM technical correctness.

### AS-02 — OpenAI Academy: Using skills

- URL: https://openai.com/academy/skills/
- Use: reusable workflow framing—job, inputs, steps, outputs, guardrails, and final checks.
- Scope note: general skill authoring, not manufacturing guidance.

## Standards

Standards are cited for authoritative orientation and vocabulary. This pack does not reproduce paid standard text, tables, definitions, or procedures.

### STD-01 — ISO/ASTM 52900:2021

- Title: Additive manufacturing — General principles — Fundamentals and vocabulary
- URL: https://www.iso.org/standard/74514.html
- Use: terminology, including material extrusion.
- Reproduction: none.

### STD-02 — ISO/ASTM 52910:2018

- Title: Additive manufacturing — Design — Requirements, guidelines and recommendations
- URL: https://www.iso.org/standard/67289.html
- Use: general DfAM design framework and issue identification.
- Scope note: the standard explicitly does not supply process- or material-specific design solutions/data; this supports the skill’s capability-profile architecture.
- Reproduction: none. ISO/ASTM 52910 provides a general design framework for additive manufacturing; this skill does not recreate the standard.

### STD-03 — ISO/ASTM 52924:2023

- Title: Additive manufacturing of polymers — Qualification principles — Classification of part properties
- URL: https://www.iso.org/standard/76909.html
- Use: traceable classification of mechanical, physical, and geometrical properties between provider and customer for polymer AM, including material extrusion.
- Scope note: additional requirements apply in specific industries.

### STD-04 — ISO/ASTM 52903-1:2020

- Title: Additive manufacturing — Material extrusion-based additive manufacturing of plastic materials — Part 1: Feedstock materials
- URL: https://www.iso.org/standard/67290.html
- Use: feedstock requirements and traceability context.

## Primary literature and public research

### LIT-01 — Patterson, Chadha, and Jasiuk (2021)

- Title: Identification and Mapping of Manufacturability Constraints for Extrusion-Based Additive Manufacturing
- DOI: https://doi.org/10.3390/jmmp5020033
- Use: backbone of the constraint model across material, system, build parameters, deposited elements, features, layers, parts, support, dimensional error, inspection, and repair.
- Important scope: 54 mapped constraints; many constants require experiment for the actual material/system; the table assumes a three-degree-of-freedom system, fixed round nozzle, and tuned hardware.

### LIT-02 — Medellin-Castillo and Zaragoza-Siqueiros (2019)

- Title: Design and Manufacturing Strategies for Fused Deposition Modelling in Additive Manufacturing: A Review
- DOI: https://doi.org/10.1186/s10033-019-0368-0
- Use: geometry, quality, materials, sustainability, support, cavities, overhangs, part size, thin sections, orientation, distortion, and post-processing categories.
- Scope note: numeric examples in the review originate from particular prior systems and are not universal limits.

### LIT-03 — Messimer et al. (2019)

- Title: Full-Density Fused Deposition Modeling Dimensional Error as a Function of Raster Angle and Build Orientation: Large Dataset for Eleven Materials
- DOI: https://doi.org/10.3390/jmmp3010006
- Use: dimensional error is material-, raster-, and orientation-dependent; supports feature-specific capability rather than one global accuracy claim.
- Evidence note: 6,930 measurements across multiple orientations/raster angles and eleven materials under the study’s conditions.

### LIT-04 — Seppala et al. (2017)

- Title: Weld formation during material extrusion additive manufacturing
- DOI: https://doi.org/10.1039/C7SM00950J
- NIST page: https://www.nist.gov/publications/weld-formation-during-material-extrusion-additive-manufacturing
- Use: interlayer weld development depends on rapidly changing thermal/rheological conditions; supports caution around structural claims.

### LIT-05 — Colon et al. (2023)

- Title: Characterization of Die-Swell in Thermoplastic Material Extrusion
- NIST page: https://www.nist.gov/publications/characterization-die-swell-thermoplastic-material-extrusion
- Use: deposited-road dimensions and residual stress depend on flow, temperature, and nozzle conditions; supports rejecting nozzle diameter as a complete feature rule.

### LIT-06 — Ahn et al. (2002)

- Title: Anisotropic material properties of fused deposition modeling ABS
- DOI: https://doi.org/10.1108/13552540210441166
- Use: classic experimental evidence that build parameters and direction affect printed ABS properties.
- Scope note: do not generalize the paper’s specific percentages beyond its FDM 1650/ABS P400 experiments.

### LIT-07 — Zieliński, Deja, and Zhu (2025)

- Title: Quality Evaluation of Small Features Fabricated by Fused Filament Fabrication Method
- DOI: https://doi.org/10.3390/ma18030507
- Use: small-hole size, length, orientation, and process conditions affect dimensional and shape accuracy; supports feature-specific inspection and coupons.
- Scope note: tests used ABS on a named desktop printer/profile; equations are not universal.

### LIT-08 — NIST material extrusion research

- URL: https://www.nist.gov/additive-manufacturing/research-areas/technologies/material-extrusion
- Use: measurement-science context for thermal, stress, rheology, and material-extrusion process research.

### LIT-09 — NIST AM Bench polycarbonate benchmark

- URL: https://www.nist.gov/node/1661966
- Use: anisotropic part behavior, difference from injection-molded properties, and need for comprehensive experimental data for models/validation.

## Textbooks

### TXT-01 — Gibson, Rosen, Stucker, and Khorasani (2021)

- Title: Additive Manufacturing Technologies, 3rd edition
- Publisher: Springer
- URL: https://link.springer.com/book/10.1007/978-3-030-56127-7
- Use: material-extrusion process chain, materials, software, post-processing, process selection, and DfAM background.

### TXT-02 — Martin Leary (2019/2020)

- Title: Design for Additive Manufacturing, 1st edition
- Publisher: Elsevier
- URL: https://www.sciencedirect.com/book/9780128167212/design-for-additive-manufacturing
- Use: systematic DfAM tools and material-extrusion design context.

## Machine and slicer documentation

### DOC-01 — Stratasys GrabCAD Print: Adjusting FDM Print Settings

- URL: https://support.stratasys.com/en/software/grabcad-print/tips-guides-and-faqs/adjusting-fdm-print-settings
- Use: settings depend on printer, material, and file format; thin-wall behavior, variable-width fill, stabilizers, anchors, and support/build controls.
- Scope note: applies to supported Stratasys/GrabCAD configurations and versions.

### DOC-02 — Stratasys GrabCAD Print: Slice Preview

- URL: https://support.stratasys.com/en/software/grabcad-print/tips-guides-and-faqs/slice-preview-for-fdm-printers
- Use: layer/toolpath preview as evidence of deposited paths, support, stabilizers, anchors, and seams.

### DOC-03 — Prusa Knowledge Base: Arachne perimeter generator

- URL: https://help.prusa3d.com/article/arachne-perimeter-generator_352769
- Use: variable-width perimeter behavior; features below minimum can be omitted and others widened to minimum perimeter width.
- Scope note: applies to the documented PrusaSlicer behavior/settings.

### DOC-04 — UltiMaker: Design for FFF 3D printing

- URL: https://ultimaker.com/learn/design-for-fff-3d-printing-maximize-your-success/
- Use: broad orientation, overhang, bridge, nozzle/feature, and small-hole starting guidance.
- Scope note: examples are generic starting points and should not be promoted to universal limits.

## Manufacturing-platform synthesis

### PLAT-01 — Protolabs Network/Hubs FDM knowledge base

- URL: https://www.hubs.com/knowledge-base/what-is-fdm-3d-printing/
- Use: secondary explanatory synthesis for broad process, desktop/industrial context, post-processing, anisotropy, and design considerations.
- Priority: below matching machine data, standards, primary literature, and exact manufacturer documentation.

## Updating this map

Before adding or changing a rule:

1. define the manufacturing decision the rule changes;
2. capture the source’s exact system/material/geometry/test scope;
3. determine whether it is a principle, study result, capability, preference, or requirement;
4. add a behavior/evaluation case;
5. seek practitioner review for consequential changes;
6. version the skill and record the reason in `CHANGELOG.md`.
