"""Test piece for the play of a printer: six holes and one peg. Needs trimesh, manifold3d. MIT."""
import sys
import trimesh
from trimesh.creation import box, cylinder

PEG, HEIGHT, PITCH = 10.0, 8.0, 16.0
PLAY = [0.0, 0.1, 0.2, 0.3, 0.4, 0.5]  # per side
out = sys.argv[1] if len(sys.argv) > 1 else "fit_coupon.stl"

bar = box([PITCH * len(PLAY), PITCH, HEIGHT])
bar.apply_translation([0, 0, HEIGHT / 2])
cuts = []
for i, play in enumerate(PLAY):
    x = (i - (len(PLAY) - 1) / 2) * PITCH
    hole = cylinder(radius=PEG / 2 + play, height=HEIGHT * 3, sections=128)
    hole.apply_translation([x, 0, 0])
    cuts.append(hole)
    for n in range(i + 1):  # notches at the edge: one = 0.0, six = 0.5
        notch = box([1, 2, HEIGHT * 3])
        notch.apply_translation([x - 5 + n * 2, -PITCH / 2, 0])
        cuts.append(notch)
bar = trimesh.boolean.difference([bar, *cuts])
peg = cylinder(radius=PEG / 2, height=HEIGHT * 2.5, sections=128)
peg.apply_translation([0, PITCH * 1.5, HEIGHT * 1.25])
trimesh.util.concatenate([bar, peg]).export(out)
print(f"{out}: peg {PEG} mm, play per side " + ", ".join(f"{n + 1} notches = {p}" for n, p in enumerate(PLAY)))
