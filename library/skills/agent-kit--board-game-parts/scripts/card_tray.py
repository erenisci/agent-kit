"""Tray for piles of cards lying flat, side by side. Needs trimesh, manifold3d, scipy. Units: mm. MIT."""
import argparse
import trimesh
from trimesh.creation import box, cylinder

p = argparse.ArgumentParser()
p.add_argument("out")
p.add_argument("--card", nargs=2, type=float, required=True, metavar=("WIDTH", "LENGTH"), help="in the sleeve, if sleeves are used")
p.add_argument("--piles", nargs="+", type=float, required=True, help="height of each pile, lightly pressed")
p.add_argument("--play", type=float, default=1.5, help="room on each side")
p.add_argument("--above", type=float, default=2.0, help="room above the highest pile")
p.add_argument("--wall", type=float, default=1.6)
p.add_argument("--floor", type=float, default=1.2)
p.add_argument("--finger", type=float, default=24.0)
p.add_argument("--max", nargs=3, type=float, metavar=("X", "Y", "Z"), help="room in the box")
a = p.parse_args()

w, l = a.card[0] + 2 * a.play, a.card[1] + 2 * a.play
n, top = len(a.piles), max(a.piles) + a.above
size = [n * w + (n + 1) * a.wall, l + 2 * a.wall, a.floor + top]
body = box(size)
body.apply_translation([size[0] / 2, size[1] / 2, size[2] / 2])
cuts = []


def cut(sx, sy, sz, x, y, z):
    b = box([sx, sy, sz])
    b.apply_translation([x + sx / 2, y + sy / 2, z + sz / 2])
    cuts.append(b)


for i, pile in enumerate(a.piles):
    x, z = a.wall + i * (w + a.wall), a.floor + top - pile - a.above
    cut(w, l, size[2], x, a.wall, z)  # lower piles get a higher floor, so that all end at the same height
    middle = x + w / 2
    for y in (0, size[1]):  # gap for the finger at both ends, through the floor
        hole = cylinder(radius=a.finger / 2, height=size[2] * 3, sections=96)
        hole.apply_translation([middle, y, 0])
        cuts.append(hole)
tray = trimesh.boolean.difference([body, *cuts])
tray.export(a.out)
print("%s: %.1f x %.1f x %.1f mm, %.1f cm3, closed %s" % (a.out, *tray.extents, tray.volume / 1000, tray.is_watertight))
if a.max and any(s > m for s, m in zip(tray.extents, a.max)):
    raise SystemExit("TOO LARGE for the box: %s" % a.max)
