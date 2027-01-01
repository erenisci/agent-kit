# Print settings, drying, annealing (Polymaker TDS, 0.4 mm nozzle)

"—" = not stated in the TDS; "check TDS" = newer product whose TDS is published only as an image, values not transcribed here.

| Material | Nozzle °C | Bed °C | Fan | Enclosure | Drying | Annealing |
|---|---|---|---|---|---|---|
| PolyLite PLA | 190-230 | 25-60 | ON | no | 55 °C / 6 h | — |
| HT-PLA / HT-PLA-GF | ~230 (specimens) | ~50 | ON | no | check TDS | yes, for HDT >100 °C - see Polymaker "Annealing Tips"; thin parts at a lower temperature |
| PolyLite PETG | 230-260 | 70-80 | OFF-20% | no | 65 °C / 6 h | — |
| PolyMax PETG | 230-260 | 70-80 | OFF-20% | no | 65 °C / 6 h | — |
| Polymaker ASA | 230-260 | 75-95 | OFF | yes (ambient) | 70 °C / 7 h | — |
| PolyLite ABS | 245-265 | 90-100 | OFF | yes (ambient) | 70 °C / 6 h | — |
| PolyMax PC | 250-270 | 90-105 | OFF | yes, 70-100 °C | 75 °C / 6 h | 90 °C / 2 h **right after printing**, then slow cooling |
| PolyMide CoPA | 250-270 | 25-50 | OFF | yes (ambient) | 100 °C / 8 h | 80 °C / 6 h |
| PolyFlex TPU95 | 210-230 | 25-60 | ON | no | 70 °C / 8 h | — ; speed 30-50 mm/s |
| Fiberon PA6-CF20 | 280-300 | 40-50 | OFF | not needed | 100 °C / 10 h | 100 °C / 16 h (recommended) |
| Fiberon PET-CF17 | 270-300 | 70-80 | OFF | room temp. | 100 °C / 10 h | 120 °C / 10 h |
| Polymaker PLA Pro, PETG [NEW], ABS Pro/Max, ASA-CF08, PA612-CF15, PA12-CF10, PPS | check TDS | | | | | |

Storage: PA and PA-CF below 20% RH (TDS). If the same nylon is used as its own support, remove the support before it absorbs moisture - otherwise it bonds permanently.

## Annealing - design notes (Polymaker wiki + PET-CF17 TDS)

- Semi-crystalline materials (PA, PET-CF, PPS, HT-PLA) only reach full heat resistance after annealing; amorphous ones (PETG, ABS, ASA) only get residual stress relief - for those Polymaker gives only a rough guide of just below Tg (PETG ~70 °C, ASA ~95 °C).
- Annealing can slightly shrink or warp a part: thin walls < 4 mm may deform - add ribs or thicken; anneal bridges > 3 cm and large overhangs with their supports; anneal in the same position as printed, ideally on the plate; don't touch or load the part in the oven; use an oven with even temperature.
- PET-CF17 before annealing: wait 24 h or 2 h at 80 °C to release stress.
- PC: annealing is there to stop layers delaminating as it cools - put the part into an already hot oven right after printing finishes.
- For parts with precise dimensions that will be annealed: calibrate the test coupon *after* annealing.

## Inserts by material (CNC Kitchen)

Soldering iron 10-20 °C above print temperature: PLA ~225 °C, PETG ~245 °C, ABS ~265 °C.
