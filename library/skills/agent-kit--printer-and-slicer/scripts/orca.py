"""OrcaSlicer by command line with the slicer's own presets. Only the standard library. MIT.

  orca.py find    --vendor Prusa --text "MK4S"
  orca.py presets --vendor Prusa --machine NAME --process NAME --filament NAME --out presets
  orca.py slice   --orca PATH_TO_PROGRAM --presets presets --model part.stl --out sliced [--set layer-height=0.16]
  orca.py read    sliced/plate_1.gcode [--presets presets]

Presets are read from the repository of OrcaSlicer at --tag, which must be the installed version: since 2.5
the package for Windows holds them only in a form the command line cannot take. Nothing is sent to a printer.
"""
import argparse, json, pathlib, re, subprocess, sys, urllib.parse, urllib.request

TAG = "v2.5.5"
CONTROL = ("inherits", "include", "name", "type", "from", "instantiation", "setting_id", "filament_id")


def get(tag, path):
    url = f"https://raw.githubusercontent.com/OrcaSlicer/OrcaSlicer/{tag}/resources/profiles/" + urllib.parse.quote(path)
    with urllib.request.urlopen(url, timeout=30) as r:
        return json.loads(r.read().decode("utf-8"))


class Library:
    def __init__(self, tag, vendor):
        self.tag, self.where, self.cache = tag, {}, {}
        for v in (vendor, "OrcaFilamentLibrary"):
            index = get(tag, f"{v}.json")
            for kind in ("machine_list", "process_list", "filament_list"):
                for e in index.get(kind, []):
                    self.where.setdefault((kind, e["name"]), f"{v}/{e['sub_path']}")

    def raw(self, kind, name):
        key = (kind, name)
        if key not in self.where:
            sys.exit(f"No {kind[:-5]} preset called: {name}")
        if key not in self.cache:
            self.cache[key] = get(self.tag, self.where[key])
        return self.cache[key]

    def full(self, kind, name, seen=()):
        if name in seen:
            sys.exit(f"Presets inherit in a circle: {name}")
        own, out = self.raw(kind, name), {}
        parents = [own["inherits"]] if own.get("inherits") else []
        more = own.get("include") or []
        for parent in parents + ([more] if isinstance(more, str) else more):
            out.update(self.full(kind, parent, (*seen, name)))
        out.update({k: v for k, v in own.items() if k not in CONTROL})
        return out


def presets(a):
    lib, out = Library(a.tag, a.vendor), pathlib.Path(a.out)
    out.mkdir(parents=True, exist_ok=True)
    made = {}
    for kind, name in (("machine", a.machine), ("process", a.process), ("filament", a.filament)):
        p = lib.full(f"{kind}_list", name)
        if kind != "machine":
            fits = p.get("compatible_printers") or []
            if fits and a.machine not in fits:
                sys.exit(f"{name} is not made for {a.machine}. It is for: {', '.join(fits)}")
        made[kind] = {"type": kind, "name": name, "from": "system", "instantiation": "true", **p}
    for kind, p in made.items():
        (out / f"{kind}.json").write_text(json.dumps(p, indent=1, ensure_ascii=False), encoding="utf-8")
    m, f = made["machine"], made["filament"]
    print("printer ", a.machine, "| bed", m.get("printable_area"), "height", m.get("printable_height"), "nozzle", m.get("nozzle_diameter"))
    print("process ", a.process, "| layer", made["process"].get("layer_height"), "walls", made["process"].get("wall_loops"))
    print("filament", a.filament, "| nozzle", f.get("nozzle_temperature"), "bed", f.get("hot_plate_temp"))
    print("Compare bed, height and temperatures with the maker's page before the first print.")
    for kind, p in made.items():
        if p.get("post_process"):
            print(f"ATTENTION: {kind} starts a program after slicing:", p["post_process"])


def read(path, folder=None):
    text = pathlib.Path(path).read_text(encoding="utf-8", errors="replace")
    settings = dict(re.findall(r"(?m)^; (\w+) = (.*)$", text))
    for key in ("printer_model", "nozzle_diameter", "filament_type", "layer_height", "nozzle_temperature", "hot_plate_temp", "printable_height"):
        print(f"{key:20}", settings.get(key, "-"))
    for line in re.findall(r"(?m)^; .*(?:printing time|filament used).*$", text)[:6]:
        print(line[2:])
    bad = []
    if folder:
        for kind in ("machine", "process", "filament"):
            p = json.loads((pathlib.Path(folder) / f"{kind}.json").read_text(encoding="utf-8"))
            for key in ("printer_model", "printable_height", "layer_height", "nozzle_temperature", "hot_plate_temp", "nozzle_diameter"):
                want = p.get(key)
                want = ",".join(want) if isinstance(want, list) else want
                if want and key in settings and settings[key].strip('"') != want and key not in changed:
                    bad.append(f"{key}: sliced with {settings[key]}, the preset says {want}")
    off = [m for m in re.findall(r"(?m)^M10[49] .*?S(\d+)", text)]
    macro = re.search(r"(?mi)^(END_PRINT|PRINT_END|TURN_OFF_HEATERS)\b", text)  # Klipper printers switch off in there
    if off and off[-1] != "0" and not macro:
        bad.append("the last order to the nozzle is not 'off'")
    print("\n" + ("WRONG\n- " + "\n- ".join(bad) if bad else "Settings as wanted. Look at the layers in the program before printing."))
    return 1 if bad else 0


changed = set()


def slice_(a):
    p, out = pathlib.Path(a.presets).resolve(), pathlib.Path(a.out).resolve()
    model = pathlib.Path(a.model).resolve()
    if model.suffix.lower() in (".step", ".stp"):
        sys.exit("The command line takes no STEP: export STL or 3MF first.")
    out.mkdir(parents=True, exist_ok=True)
    gcode = out / "plate_1.gcode"
    if gcode.exists():
        sys.exit(f"{gcode} is there already: name another folder.")
    extra = []
    for s in a.set:
        key, value = s.split("=", 1)
        changed.add(key.replace("-", "_"))
        extra.append(f"--{key}={value}")
    cmd = [a.orca, str(model), "--load-settings", f"{p / 'machine.json'};{p / 'process.json'}", "--load-filaments", str(p / "filament.json"),
           *extra, "--arrange", "1", "--slice", "0", "--outputdir", str(out), "--export-3mf", model.stem + ".gcode.3mf"]
    r = subprocess.run(cmd, capture_output=True, text=True, errors="replace", timeout=900)
    if r.returncode or not gcode.exists():
        sys.exit(f"Not sliced, code {r.returncode}\n{(r.stderr or r.stdout)[-1500:]}")
    return read(gcode, p)


ap = argparse.ArgumentParser()
sub = ap.add_subparsers(dest="do", required=True)
for name in ("find", "presets"):
    s = sub.add_parser(name)
    s.add_argument("--vendor", required=True)
    s.add_argument("--tag", default=TAG)
    if name == "find":
        s.add_argument("--text", default="")
    else:
        for k in ("machine", "process", "filament"):
            s.add_argument(f"--{k}", required=True)
        s.add_argument("--out", default="presets")
s = sub.add_parser("slice")
for k in ("orca", "presets", "model", "out"):
    s.add_argument(f"--{k}", required=True)
s.add_argument("--set", action="append", default=[], help="setting=value, with hyphens")
s = sub.add_parser("read")
s.add_argument("gcode")
s.add_argument("--presets")
a = ap.parse_args()
if a.do == "find":
    for (kind, name), path in Library(a.tag, a.vendor).where.items():
        if a.text.lower() in name.lower() or a.text.replace(" ", "").replace("-", "").lower() in name.replace(" ", "").replace("-", "").lower():
            print(f"{kind[:-5]:9}{name}")
elif a.do == "presets":
    presets(a)
elif a.do == "slice":
    sys.exit(slice_(a))
else:
    sys.exit(read(a.gcode, a.presets))
