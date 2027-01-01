---
name: fdm-printing-and-care
description: Materials, calibration, prints that fail, care of the printer and safety for FDM printing. Use when a print goes wrong, a filament has to be chosen or dried, or a printer needs care.
license: MIT
---

# Printing, faults and care

Taken from k2-3d-printing by woliveiras and made general. **It was written for the Creality K2**: wherever a file names K2, K2 Pro, K2 Plus, CFS or Creality Print, the method holds for other printers, the numbers, menus and parts do not. Limits of the real printer come from its own page (`docs/printer.md`, skill `agent-kit--printer-and-slicer`). `P031` and the like are entries in [sources](references/sources.md), with the date they were looked up.

| Question | Open |
| - | - |
| Print goes wrong | [symptom tables](references/maintenance/troubleshooting-trees.md), then [diagnosis](references/slicing/failure-diagnosis.md) |
| Which material | [how to choose](references/materials/recommendation-workflow.md), then the file of the material: [PLA](references/materials/pla-family.md), [PETG](references/materials/petg-and-pet.md), [ABS and ASA](references/materials/abs-and-asa.md), [TPU](references/materials/flexible-materials.md), [nylon and PC](references/materials/nylon-and-polycarbonate.md), [with fibres](references/materials/composites.md), [supports](references/materials/support-materials.md) |
| First layer, bed | [bed](references/maintenance/bed-and-calibration.md) |
| Order of calibration | [calibration](references/slicing/calibration.md) |
| How to lay it, supports | [orientation](references/slicing/orientation-and-supports.md) |
| Strong, fast or beautiful | [quality, speed, strength](references/slicing/quality-speed-strength.md) |
| Looking at the layers | [preview](references/slicing/preview-inspection.md) |
| Nozzle, motion, fans, cleaning | [maintenance](references/maintenance/INDEX.md) |
| Smoke, smell, drying, solvents | [safety](references/safety.md) |
| Shape for printing | [design](references/design-for-fdm.md) |
| What is in a 3MF | `python scripts/inspect_3mf.py FILE.3mf` (reads only), [inspection](references/model-inspection.md) |

Rules that stay:

1. One change at a time, the cheapest look first: dry? clean? first layer? then settings, then hardware.
2. Keep four words apart: sliced, looked at, test print advised, printed and measured. Only the last one proves anything.
3. Before hands go in: power off, unplugged, cool. No invented torque, oil or part number. Wiring, heaters and mains go to the maker's support.
4. Nothing is installed, updated, sent or started without a yes.
