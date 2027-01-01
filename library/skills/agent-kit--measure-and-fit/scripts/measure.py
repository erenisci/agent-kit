"""Measures an STL, 3MF or OBJ file and compares it with what was expected. Units: mm. MIT."""
import argparse, sys
import numpy as np
import trimesh

p = argparse.ArgumentParser()
p.add_argument("file")
p.add_argument("--expect", nargs=3, type=float, metavar=("X", "Y", "Z"))
p.add_argument("--bed", nargs=3, type=float, metavar=("X", "Y", "Z"))
p.add_argument("--hole", action="append", default=[], help="diameter@height, can be repeated")
p.add_argument("--bodies", type=int, help="number of separate bodies that is right")
p.add_argument("--wall", type=float, default=0.8, help="thinnest wall allowed")
p.add_argument("--tol", type=float, default=0.05)
a = p.parse_args()

scene = trimesh.load(a.file)
mesh = scene.to_geometry() if isinstance(scene, trimesh.Scene) else scene
mesh.merge_vertices()
bad = []
size = mesh.extents
print("size      %.3f x %.3f x %.3f mm" % tuple(size))
if max(size) < 3:
    bad.append("smaller than 3 mm: was it drawn in centimetres, metres or inches?")
bodies = mesh.body_count
print("bodies   ", bodies)
if a.bodies and bodies != a.bodies:
    bad.append(f"{bodies} bodies, expected {a.bodies}")
print("closed   ", mesh.is_watertight)
if not mesh.is_watertight:
    bad.append("not closed: the slicer has to guess what is inside")
if mesh.is_watertight:
    print("volume    %.2f cm3" % (abs(mesh.volume) / 1000))
if a.expect:
    for axis, got, want in zip("XYZ", size, a.expect):
        if abs(got - want) > a.tol:
            bad.append(f"{axis} is {got:.3f}, expected {want}")
if a.bed:
    flat, bed = sorted(size[:2]), sorted(a.bed[:2])
    if flat[0] > bed[0] or flat[1] > bed[1] or size[2] > a.bed[2]:
        bad.append("does not fit the printer as it lies")

# thinnest wall: rays from the surface straight into the material
points, faces = trimesh.sample.sample_surface(mesh, 4000, seed=1)
normals = mesh.face_normals[faces]
where, ray, hit = mesh.ray.intersects_location(points - normals * 1e-3, -normals, multiple_hits=False)
if len(where):
    # a wall has two sides that look away from each other; corners and edges do not count
    wall_like = np.einsum("ij,ij->i", mesh.face_normals[hit], normals[ray]) < -0.9
    thick = np.linalg.norm(where - points[ray], axis=1)[wall_like]
if len(where) and len(thick):
    wall = float(np.percentile(thick, 1))
    print("wall      about %.2f mm at the thinnest (sampled)" % wall)
    if wall < a.wall:
        bad.append(f"wall about {wall:.2f}, allowed {a.wall}")


def circles(height):
    cut = mesh.section(plane_origin=[0, 0, mesh.bounds[0][2] + height], plane_normal=[0, 0, 1])
    found = []
    if cut is None:
        return found
    flat = cut.to_2D()[0]
    for polygon in flat.polygons_full:
        for ring in polygon.interiors:
            xy = np.array(ring.coords)[:-1]
            if len(xy) < 8:
                continue
            m = np.c_[2 * xy, np.ones(len(xy))]
            cx, cy, c = np.linalg.lstsq(m, (xy ** 2).sum(1), rcond=None)[0]
            r = np.sqrt(c + cx * cx + cy * cy)
            if np.abs(np.hypot(xy[:, 0] - cx, xy[:, 1] - cy) - r).max() < 0.05 * r:
                found.append(2 * r)
    return sorted(found)


for text in a.hole:
    want, height = map(float, text.split("@"))
    got = circles(height)
    print(f"holes at {height}:", ", ".join(f"{d:.3f}" for d in got) or "none")
    if not any(abs(d - want) <= a.tol for d in got):
        bad.append(f"no round hole of {want} at height {height}")

print("\n" + ("RIGHT" if not bad else "WRONG\n- " + "\n- ".join(bad)))
sys.exit(1 if bad else 0)
