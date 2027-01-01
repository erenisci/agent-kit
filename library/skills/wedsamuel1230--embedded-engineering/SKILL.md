---
name: embedded-engineering
description: 26 short guides for Arduino, ESP32, Raspberry Pi, Pico, STM32 and Zephyr - choosing board and pins, wiring safety, power and batteries, firmware structure, faults, sensors, updates, tests, housing, production. Open this page, then only the guide that fits.
license: MIT
---

# Embedded engineering

Open `skills/<name>/SKILL.md` of the one or two guides that fit. They name files of this folder with `../../`. First read `docs/arduino-skill-contract.md`: what must be known about a board before advice, and what counts as proof.

Programs need only Python: write `python` where a text says `python3`, if that is the name on this computer. Where a text uses `uv run --no-project x.py`, `python x.py` works too if uv is missing.

| Question | Guide |
| - | - |
| Which board, which pins, is this wiring safe, what does the data sheet say | `hardware-selection-and-layout` |
| Battery, USB, regulator, "works on USB but not on battery" | `power-and-battery-systems`, `power-rail-design` |
| Arduino from the command line | `arduino-cli-skill` |
| Arduino, PlatformIO, ESP-IDF, Pico in one project; start of a project | `build-and-project-workflow` |
| Structure of firmware without waiting, tasks, control loops | `runtime-and-control` |
| MicroPython; Pico in C; STM32; Zephyr | `micropython-development`, `pico-sdk-development`, `stm32-development`, `zephyr-development` |
| Raspberry Pi that runs for months by itself | `linux-sbc-runtime` |
| Does not build, does not upload, strange log, memory | `runtime-and-error-diagnostics` |
| Device not found on I2C, SPI, UART, CAN, USB | `interface-and-bus-debugging` |
| Resets, does not start, panic, bricked | `fault-and-boot-recovery` |
| Sensor drifts, is noisy or wrong; weak signals | `sensing-and-measurement`, `analog-front-end-design` |
| Wi-Fi, ESP-NOW, updates over the air; keys and signed updates | `connectivity-and-deployment`, `secure-update-and-keys` |
| CAN, Modbus, RS-485, 4-20 mA | `industrial-fieldbus` |
| Can it hurt somebody or burn something | `safety-hazard-analysis` |
| Tests, simulation, acceptance | `quality-and-testing` |
| Parts list, housing | `bom-and-enclosure` |
| First boards from the factory, testing them; board layout; CE measurements | `board-bringup-and-production-test`, `signal-integrity-review`, `emc-precompliance` |
| README, diagrams | `documentation-and-diagrams` |
| Several at once | `embedded-project-router` |

Boards with a checked profile: `references/boards/index.json`, looked up with `python scripts/resolve_board_profile.py --query "Arduino Uno R3"`. "unsupported" means: no profile here, take the maker's page. Raspberry Pi 4 and 3 and the common ESP32 DevKit V1 with 30 pins are among those.

Some texts name `scripts/run_*` or `scripts/validate_*` at the top of the collection: they check the collection itself and are left out here.
