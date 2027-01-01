---
name: polymaker-materials
description: Choosing FDM materials, primarily Polymaker (PolyLite, PolyMax, Panchroma, HT-PLA, PolyFlex TPU, PolyMide CoPA, Fiberon CF/GF, PC, ASA, ABS) - XY and Z strength, heat resistance (HDT), UV, toughness, print settings, drying and annealing. Use when picking a filament for a part, judging whether a part will survive heat/outdoors/impact, or setting up printing and post-processing of Polymaker materials - and whenever the user asks "what should I print this in".
---

# Polymaker materials for FDM

Goal: for a given part, propose a material and immediately say what that means for the design (orientation, clearances, clip thickness) and for printing (temperature, enclosure, drying, annealing). For shape rules use `fdm-design-for-printing`.

Before choosing, ask (if not stated): operating temperature, indoors/outdoors (UV, moisture), whether the part takes impacts/drops, whether it flexes repeatedly (clips, hinges), chemicals/oils, food contact, appearance, and which printer (enclosed? hardened nozzle?). Don't assume the operating temperature - it's the most common reason for a wrong choice.

## Quick pick

| Need | First choice | Note |
|---|---|---|
| Prototype, mock-up, indoors, room temperature | PolyLite PLA / Polymaker PLA Pro / Panchroma | Easy; HDT ~55-60 °C - not in a car, not in the sun |
| Tougher PLA (impact, single-use clips) | Polymaker PLA Pro, PolyLite PLA Pro, PolyMax PLA | Charpy XY 17-39 kJ/m² vs 3.3 for plain PLA |
| PLA that handles heat, easy to print | HT-PLA / HT-PLA-GF / HT-PLA Pro (annealed) | HDT after annealing ~107-115 °C; but Z strength is ~50% of XY - orientation is critical |
| Functional part, clips, indoors/mild outdoors | PolyMax PETG (tough) or PolyLite / Polymaker PETG | HDT ~70-78 °C; PolyMax has Charpy XY 11.6 but Z only 2.4 |
| Outdoors, UV, sun, car interior (not engine bay) | Polymaker ASA (formerly PolyLite ASA) | HDT ~100 °C; needs an enclosure, fan OFF |
| Heat + impact, enclosures, brackets | PolyMax PC, PC-ABS, ABS Pro/Max | PC: enclosure 70-100 °C, anneal right after printing |
| Wear, gears, sliding parts, toughness | PolyMide CoPA | Hygroscopic - store dry; wet = 3-4× softer |
| Stiffness + high temperature (brackets, tooling, jigs) | Fiberon PA6-CF20, PA612-CF15, PET-CF17 | Hardened nozzle; annealing; brittle in Z |
| Stiff, doesn't absorb moisture, dimensionally stable | Fiberon PET-CF17, PETG-rCF08, ASA-CF08 | PET-CF17 annealed HDT 147 °C |
| Extreme temperature/chemicals | Fiberon PPS-CF10 / PPS-GF20 | HDT ~236-252 °C, industrial use |
| Flexible (seals, bumpers, feet) | PolyFlex TPU95 / TPU90 / TPU95-HF | Slow printing, not for clips |
| ESD (electronics) | Fiberon PETG-ESD, PA612-ESD | |
| Lightweight (RC models) | LW-PLA | Foaming, ~0.9 g/cm³ |

## Key data (from Polymaker TDS, 100% infill, 2 walls)

Z/XY = tensile strength in Z as a percentage of XY - shows how sensitive the material is to orientation.

| Material | Tensile XY MPa | Tensile Z MPa | Z/XY | Elong. XY / Z % | Notched Charpy XY kJ/m² | HDT 0.45 MPa |
|---|---|---|---|---|---|---|
| PolyLite PLA | 52.3 | 40.5 | 77% | 6.3 / 1.8 | 3.3 | 60 °C |
| PolyLite PETG | 50.8 | 42.8 | 84% | 8.4 / 3.3 | 2.6 | 78 °C |
| PolyMax PETG | 37.9 | 29.4 | 78% | 5.2 / 3.1 | 11.6 (Z 2.4) | 76 °C |
| Polymaker ASA | 43.8 | 32.0 | 73% | 6.7 / 1.65 | 10.3 (Z 6.7) | 103 °C |
| PolyLite ABS | 33.4 | 29.7 | 89% | 17.9 / 3.1 | 18 | 100 °C |
| PolyMax PC | 53.4 | 41.4 | 78% | 4.5 / 2.8 | 21.3 | 114 °C |
| PolyMide CoPA (dry, annealed) | 78.0 | 45.8 | 59% | 12.7 / 1.3 | 6.9 | 111 °C |
| PolyMide CoPA (wet) | 34.3 | 13.7 | 40% | 13.2 / 1.7 | 27.7 | - |
| HT-PLA (as printed) | 42.9 | 20.8 | 49% | 2.8 / 0.97 | 4.9 | 61 °C (107 annealed) |
| HT-PLA-GF | 50.1 | 23.7 | 47% | 2.8 / 0.85 | 5.3 | 75.5 °C (115 annealed) |
| Fiberon PA6-CF20 (dry) | 109.3 | 54.0 | 49% | 2.1 / 1.9 | 11 | 215 °C |
| Fiberon PA6-CF20 (wet) | 54.7 | 25.5 | 47% | - | 35.6 | - |
| Fiberon PET-CF17 (annealed) | 65.9 | 27.9 | 42% | 2.4 / 0.8 | 5.1 | 147.5 °C |

Others (XY values only, from Polymaker's "Technical Data at a Glance"; tensile MPa / Charpy kJ/m² / HDT °C): Polymaker PLA Pro 39.9 / 20.8 / 58; PolyLite PLA Pro 49.8 / 17.1 / 59; PolyMax PLA 41.3 / 38.9 / 55; Polymaker PETG 48.0 / 5.0 / 69; ABS Pro 34.9 / 17.3 / 106; ABS Max 35.7 / 10.5 / 118; ASA-CF08 43.5 / 5.5 / 103; PolyLite PC 69.1 / 4.1 / 111; PC-ABS 39.9 / 25.8 / 112; PA612-CF15 91.9 / 8.1 / 175; PA12-CF10 77.4 / 9.9 / 131; PA6-GF25 80.1 / 10 / 191; PETG-rCF08 59.8 / 4 / 68.6; PET-GF15 59.9 / 8.7 / 133.7 (annealed); PPS-CF10 59.4 / 5.3 / 252.5; PPS-GF20 64.1 / 7.3 / 236.3. TPU90/95/95-HF elongation ~500-590%.

Print settings, drying and annealing per material: `references/printing-and-post-processing.md`.

## Turning data into design decisions

- **Z/XY below ~60% (HT-PLA, CF/GF, CoPA)** → orientation is a mandatory decision, not a recommendation; clips and hooks only in XY; consider splitting the part.
- **Elongation in Z of about 1-2%** applies to almost everything - so never build clips in Z, and give every cantilever root a radius.
- **Toughness (Charpy)** decides for impacts and drops: PolyMax PLA/PC, PC-ABS, ABS, CoPA (wet) are far ahead of plain PLA/PETG.
- **Temperature:** HDT at 0.45 MPa is the upper limit for a lightly loaded part; for a loaded part stay ~10-20 °C below and check HDT at 1.8 MPa (e.g. PolyMax PC 99 °C, PA6-CF20 173 °C, PET-CF17 105 °C). A car interior easily exceeds 70 °C in summer - PLA and PETG aren't safe there.
- **Nylon (PA) and moisture:** the TDS gives dry and wet values - wet is much softer and tougher. Design for the conditions the part works in; after annealing the part is dry and slowly absorbs moisture.
- **Shrinkage:** ASA/ABS/PC/PA warp large flat parts - rounded corners, brim, enclosed printer. HT-PLA shrinks ~0.9% in XY (TDS), HT-PLA-GF ~0.05% - for HT-PLA leave allowance on precise dimensions if it will be annealed.
- **Filled materials (CF/GF):** hardened nozzle (brass wears out in ~9 h per the Fiberon TDS), larger PIP clearances (less smooth), poor for thin clips.
- **UV/outdoors:** ASA is first choice; PLA and PETG fade and embrittle over time (Polymaker's wiki has an article that PLA can handle weather, but not heat).
- **Food:** Polymaker states that no material is FDA-approved as food-safe in printed form - don't promise that to a client.

## About the data

TDS values are typical, from standard specimens (100% infill, 2 walls, specified temperatures) and are for comparison, not design guarantees - Polymaker says so in every TDS. For a critical part, suggest a test. Polymaker renames products (PolyMide PA6-CF → Fiberon PA6-CF20, PolyLite ASA → Polymaker ASA, PolyTerra → Panchroma Matte) and releases new formulas (Polymaker PLA Pro, PETG [NEW], ABS Pro/Max, HT-PLA Pro in 2026) - if the user mentions a product not listed here or needs exact numbers, check the current TDS at wiki.polymaker.com ("Technical Data Sheets" and "Technical Data at a Glance").

Sources: `references/sources.md`.
