#!/usr/bin/env python3
"""Geometry-only preflight for FDM/FFF part review.

This script intentionally stops before making manufacturing claims. It reports
mesh integrity, dimensions, build-envelope fit, bed-contact proxies, and
geometry-only overhang metrics for one or more build directions.

It does not calculate actual slicer paths, robust local wall thickness,
bridging, support removability, thermal distortion, strength, tolerances,
surface quality, cost, or supplier capability.
"""

from __future__ import annotations

import argparse
import hashlib
import json
import math
import sys
from dataclasses import dataclass
from pathlib import Path
from typing import Any, Iterable, Sequence

try:
    import numpy as np
except ImportError as exc:  # pragma: no cover - import failure path
    raise SystemExit(
        "Missing dependency 'numpy'. Install scripts/requirements.txt before running."
    ) from exc

try:
    import trimesh
except ImportError as exc:  # pragma: no cover - import failure path
    raise SystemExit(
        "Missing dependency 'trimesh'. Install scripts/requirements.txt before running."
    ) from exc

SCHEMA_VERSION = "0.2.0"
EPS = 1e-12


class MeshAnalysisError(RuntimeError):
    """Raised for user-actionable mesh-analysis errors."""


@dataclass(frozen=True)
class OrientationSpec:
    label: str
    build_direction: tuple[float, float, float]


def _finite_vector(values: Sequence[float], name: str) -> np.ndarray:
    vector = np.asarray(values, dtype=float)
    if vector.shape != (3,) or not np.all(np.isfinite(vector)):
        raise MeshAnalysisError(f"{name} must contain three finite numbers.")
    magnitude = float(np.linalg.norm(vector))
    if magnitude <= EPS:
        raise MeshAnalysisError(f"{name} must not be the zero vector.")
    return vector / magnitude


def _sha256(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def _load_mesh(path: Path, scale: float) -> tuple[trimesh.Trimesh, list[str]]:
    if not path.exists() or not path.is_file():
        raise MeshAnalysisError(f"Mesh file does not exist: {path}")
    if not math.isfinite(scale) or scale <= 0:
        raise MeshAnalysisError("--scale must be a finite positive number.")

    try:
        loaded = trimesh.load(path, process=False)
    except Exception as exc:  # pragma: no cover - format-specific failures
        raise MeshAnalysisError(f"Could not load mesh '{path}': {exc}") from exc

    notes: list[str] = []
    meshes: list[trimesh.Trimesh] = []

    if isinstance(loaded, trimesh.Scene):
        try:
            dumped = loaded.dump(concatenate=False)
        except Exception as exc:
            raise MeshAnalysisError(f"Could not flatten scene '{path}': {exc}") from exc
        for item in dumped:
            if isinstance(item, trimesh.Trimesh) and len(item.faces) > 0:
                meshes.append(item)
        notes.append(f"Loaded a scene and concatenated {len(meshes)} mesh geometries.")
    elif isinstance(loaded, trimesh.Trimesh):
        meshes = [loaded]
    else:
        raise MeshAnalysisError(
            f"Unsupported geometry type returned by trimesh: {type(loaded).__name__}"
        )

    if not meshes:
        raise MeshAnalysisError("The file contained no triangle mesh faces.")

    mesh = trimesh.util.concatenate(meshes) if len(meshes) > 1 else meshes[0].copy()
    if len(mesh.vertices) == 0 or len(mesh.faces) == 0:
        raise MeshAnalysisError("The mesh has no usable vertices or faces.")

    mesh.vertices = np.asarray(mesh.vertices, dtype=float) * scale
    if not np.all(np.isfinite(mesh.vertices)):
        raise MeshAnalysisError("The mesh contains non-finite vertex coordinates.")

    # STL commonly repeats vertices per triangle. Merge exactly coincident vertices so
    # topology checks are meaningful; this is not hole filling or geometric repair.
    original_vertices = len(mesh.vertices)
    mesh.merge_vertices()
    mesh.remove_unreferenced_vertices()
    if len(mesh.vertices) != original_vertices:
        notes.append(
            f"Merged {original_vertices - len(mesh.vertices)} coincident vertices for topology analysis; no holes were filled."
        )
    return mesh, notes


def _orthonormal_basis(build_direction: np.ndarray) -> tuple[np.ndarray, np.ndarray]:
    """Return two unit vectors perpendicular to the unit build direction."""
    reference = np.array([1.0, 0.0, 0.0])
    if abs(float(np.dot(build_direction, reference))) > 0.9:
        reference = np.array([0.0, 1.0, 0.0])
    axis_u = np.cross(build_direction, reference)
    axis_u /= np.linalg.norm(axis_u)
    axis_v = np.cross(build_direction, axis_u)
    axis_v /= np.linalg.norm(axis_v)
    return axis_u, axis_v


def _edge_topology(mesh: trimesh.Trimesh) -> dict[str, int | None]:
    try:
        inverse = np.asarray(mesh.edges_unique_inverse, dtype=np.int64)
        counts = np.bincount(inverse, minlength=len(mesh.edges_unique))
        return {
            "unique_edges": int(len(counts)),
            "boundary_edges": int(np.count_nonzero(counts == 1)),
            "manifold_edges": int(np.count_nonzero(counts == 2)),
            "nonmanifold_edges": int(np.count_nonzero(counts > 2)),
        }
    except Exception:
        return {
            "unique_edges": None,
            "boundary_edges": None,
            "manifold_edges": None,
            "nonmanifold_edges": None,
        }


def _component_count(mesh: trimesh.Trimesh) -> int | None:
    try:
        return int(len(mesh.split(only_watertight=False)))
    except Exception:
        return None


def _duplicate_face_count(mesh: trimesh.Trimesh) -> int | None:
    try:
        canonical = np.sort(np.asarray(mesh.faces, dtype=np.int64), axis=1)
        return int(len(canonical) - len(np.unique(canonical, axis=0)))
    except Exception:
        return None


def _geometry_summary(mesh: trimesh.Trimesh) -> dict[str, Any]:
    bounds = np.asarray(mesh.bounds, dtype=float)
    extents = bounds[1] - bounds[0]
    areas = np.asarray(mesh.area_faces, dtype=float)
    scale = max(float(np.max(extents)), 1.0)
    degenerate_threshold = max(scale * scale * 1e-16, EPS)

    volume: float | None = None
    if bool(mesh.is_watertight) and bool(mesh.is_winding_consistent):
        try:
            candidate = float(abs(mesh.volume))
            volume = candidate if math.isfinite(candidate) else None
        except Exception:
            volume = None

    return {
        "vertices": int(len(mesh.vertices)),
        "faces": int(len(mesh.faces)),
        "connected_components": _component_count(mesh),
        "bounds": {
            "minimum": [float(x) for x in bounds[0]],
            "maximum": [float(x) for x in bounds[1]],
        },
        "axis_aligned_extents": [float(x) for x in extents],
        "surface_area": float(mesh.area),
        "enclosed_volume_if_valid": volume,
        "watertight": bool(mesh.is_watertight),
        "winding_consistent": bool(mesh.is_winding_consistent),
        "is_volume": bool(mesh.is_volume),
        "euler_number": int(mesh.euler_number),
        "degenerate_face_count": int(np.count_nonzero(areas <= degenerate_threshold)),
        "duplicate_face_count": _duplicate_face_count(mesh),
        "edge_topology": _edge_topology(mesh),
    }


def _orientation_metrics(
    mesh: trimesh.Trimesh,
    spec: OrientationSpec,
    overhang_angle_deg: float,
    build_volume: Sequence[float] | None,
) -> dict[str, Any]:
    if not 0 <= overhang_angle_deg <= 90:
        raise MeshAnalysisError("--overhang-angle must be between 0 and 90 degrees.")

    build = _finite_vector(spec.build_direction, "build direction")
    axis_u, axis_v = _orthonormal_basis(build)
    vertices = np.asarray(mesh.vertices, dtype=float)

    projected_z = vertices @ build
    projected_u = vertices @ axis_u
    projected_v = vertices @ axis_v

    z_min = float(np.min(projected_z))
    z_max = float(np.max(projected_z))
    height = z_max - z_min
    width_u = float(np.max(projected_u) - np.min(projected_u))
    width_v = float(np.max(projected_v) - np.min(projected_v))

    normals = np.asarray(mesh.face_normals, dtype=float)
    face_areas = np.asarray(mesh.area_faces, dtype=float)
    normal_dot_build = np.clip(normals @ build, -1.0, 1.0)

    face_vertex_z = projected_z[np.asarray(mesh.faces, dtype=np.int64)]
    dimensional_scale = max(height, width_u, width_v, 1.0)
    bed_tolerance = dimensional_scale * 1e-6
    contact_normal_cos = math.cos(math.radians(5.0))
    on_min_plane = np.max(face_vertex_z, axis=1) <= z_min + bed_tolerance
    faces_down = normal_dot_build < -1e-9
    contact_mask = on_min_plane & (normal_dot_build <= -contact_normal_cos)

    # Convention: 0° is a vertical wall; 90° is a horizontal downward-facing face.
    angle_from_vertical = np.degrees(
        np.arcsin(np.clip(-normal_dot_build, 0.0, 1.0))
    )
    overhang_mask = (
        faces_down
        & (angle_from_vertical >= overhang_angle_deg - 1e-9)
        & (~contact_mask)
    )

    surface_area = max(float(mesh.area), EPS)
    contact_area = float(np.sum(face_areas[contact_mask]))
    overhang_area = float(np.sum(face_areas[overhang_mask]))
    downward_area = float(np.sum(face_areas[faces_down & (~contact_mask)]))
    footprint_bbox_area = width_u * width_v

    face_centroids_z = np.asarray(mesh.triangles_center, dtype=float) @ build
    overhang_mean_height: float | None = None
    if np.any(overhang_mask):
        weights = face_areas[overhang_mask]
        overhang_mean_height = float(
            np.average(face_centroids_z[overhang_mask] - z_min, weights=weights)
        )

    stability_proxy: float | None
    if contact_area > EPS:
        stability_proxy = float(height / math.sqrt(contact_area))
    else:
        stability_proxy = None

    envelope: dict[str, Any] | None = None
    if build_volume is not None:
        if len(build_volume) != 3:
            raise MeshAnalysisError("--build-volume must contain X Y Z.")
        x, y, z = (float(value) for value in build_volume)
        if not all(math.isfinite(v) and v > 0 for v in (x, y, z)):
            raise MeshAnalysisError("--build-volume values must be finite and positive.")
        fits_xy = (width_u <= x and width_v <= y) or (width_u <= y and width_v <= x)
        envelope = {
            "build_volume": [x, y, z],
            "fits_model_only_allowing_xy_swap": bool(fits_xy and height <= z),
            "margin_direct": [x - width_u, y - width_v, z - height],
            "margin_with_xy_swap": [x - width_v, y - width_u, z - height],
            "warning": "Model-only fit excludes supports, brim/raft, purge structures, toolhead, handling, and supplier clearance margins.",
        }

    return {
        "label": spec.label,
        "build_direction_in_model_coordinates": [float(x) for x in build],
        "angle_convention": "degrees from vertical wall; 0=vertical, 90=horizontal downward-facing",
        "overhang_review_angle_deg": float(overhang_angle_deg),
        "oriented_extents": {
            "u": width_u,
            "v": width_v,
            "build_height": height,
        },
        "footprint_bounding_box_area": footprint_bbox_area,
        "estimated_planar_bed_contact_area": contact_area,
        "bed_contact_fraction_of_footprint_bbox": (
            float(contact_area / footprint_bbox_area) if footprint_bbox_area > EPS else None
        ),
        "geometry_only_stability_proxy_height_over_sqrt_contact_area": stability_proxy,
        "downward_facing_area_excluding_bed_contact": downward_area,
        "overhang_area_at_or_above_review_angle_excluding_bed_contact": overhang_area,
        "overhang_area_fraction_of_total_surface": float(overhang_area / surface_area),
        "overhang_area_weighted_mean_height_above_bed": overhang_mean_height,
        "model_only_envelope_check": envelope,
    }


def _axis_orientation_specs() -> list[OrientationSpec]:
    return [
        OrientationSpec("+Z up", (0.0, 0.0, 1.0)),
        OrientationSpec("-Z up", (0.0, 0.0, -1.0)),
        OrientationSpec("+X up", (1.0, 0.0, 0.0)),
        OrientationSpec("-X up", (-1.0, 0.0, 0.0)),
        OrientationSpec("+Y up", (0.0, 1.0, 0.0)),
        OrientationSpec("-Y up", (0.0, -1.0, 0.0)),
    ]


def _rank_geometry_only(candidates: list[dict[str, Any]]) -> None:
    """Attach a transparent, deliberately limited geometry-only rank."""
    if len(candidates) < 2:
        return

    max_overhang = max(
        float(c["overhang_area_fraction_of_total_surface"]) for c in candidates
    )
    max_height = max(float(c["oriented_extents"]["build_height"]) for c in candidates)
    stability_values = [
        float(c["geometry_only_stability_proxy_height_over_sqrt_contact_area"])
        for c in candidates
        if c["geometry_only_stability_proxy_height_over_sqrt_contact_area"] is not None
    ]
    max_stability = max(stability_values) if stability_values else 0.0

    for candidate in candidates:
        overhang_norm = (
            float(candidate["overhang_area_fraction_of_total_surface"]) / max_overhang
            if max_overhang > EPS
            else 0.0
        )
        height_norm = (
            float(candidate["oriented_extents"]["build_height"]) / max_height
            if max_height > EPS
            else 0.0
        )
        stability = candidate[
            "geometry_only_stability_proxy_height_over_sqrt_contact_area"
        ]
        stability_norm = (
            float(stability) / max_stability
            if stability is not None and max_stability > EPS
            else (1.0 if stability is None else 0.0)
        )
        envelope = candidate.get("model_only_envelope_check")
        fit_penalty = (
            10.0
            if envelope is not None
            and not envelope["fits_model_only_allowing_xy_swap"]
            else 0.0
        )
        score = 0.65 * overhang_norm + 0.20 * height_norm + 0.15 * stability_norm
        candidate["geometry_only_score_lower_is_better"] = float(score + fit_penalty)
        candidate["geometry_only_score_weights"] = {
            "overhang_area_fraction": 0.65,
            "build_height": 0.20,
            "stability_proxy": 0.15,
            "model_only_envelope_nonfit_penalty": fit_penalty,
        }

    ranked = sorted(
        candidates, key=lambda item: float(item["geometry_only_score_lower_is_better"])
    )
    for index, candidate in enumerate(ranked, start=1):
        candidate["geometry_only_rank"] = index
        candidate["geometry_only_rank_warning"] = (
            "Shortlist only. This rank ignores loads, slicer paths, bridges, support removal, "
            "thermal distortion, critical surfaces, tolerances, material behavior, post-processing, "
            "inspection, and supplier capability."
        )


def analyze(
    mesh_path: Path,
    *,
    units: str,
    scale: float = 1.0,
    build_direction: Sequence[float] = (0.0, 0.0, 1.0),
    overhang_angle_deg: float = 45.0,
    build_volume: Sequence[float] | None = None,
    all_axis_orientations: bool = False,
) -> dict[str, Any]:
    mesh, load_notes = _load_mesh(mesh_path, scale)

    if all_axis_orientations:
        specs = _axis_orientation_specs()
    else:
        direction = _finite_vector(build_direction, "build direction")
        specs = [
            OrientationSpec(
                "requested build direction",
                tuple(float(x) for x in direction),
            )
        ]

    candidates = [
        _orientation_metrics(
            mesh,
            spec,
            overhang_angle_deg=overhang_angle_deg,
            build_volume=build_volume,
        )
        for spec in specs
    ]
    if all_axis_orientations:
        _rank_geometry_only(candidates)

    warnings: list[str] = []
    if units.strip().lower() in {"", "unknown", "file-units", "unitless"}:
        warnings.append(
            "Mesh formats such as STL may not encode units. Dimensions are reported in file units until independently confirmed."
        )
    if not mesh.is_watertight:
        warnings.append(
            "The mesh is not watertight; enclosed volume is not reported and some geometric conclusions may be unreliable."
        )
    if not mesh.is_winding_consistent:
        warnings.append(
            "Face winding is inconsistent; downward-facing and overhang metrics may be unreliable until normals are corrected."
        )
    if _component_count(mesh) not in (None, 1):
        warnings.append(
            "The mesh contains multiple connected components. Confirm whether this is intentional or an export/assembly error."
        )

    return {
        "schema_version": SCHEMA_VERSION,
        "generated_by": "Covari review-fdm-part/scripts/analyze_mesh.py",
        "input": {
            "path": str(mesh_path),
            "sha256": _sha256(mesh_path),
            "units": units,
            "scale_applied": float(scale),
            "load_notes": load_notes,
        },
        "geometry": _geometry_summary(mesh),
        "orientation_candidates": candidates,
        "warnings": warnings,
        "limitations": [
            "Geometry-only analysis; not a manufacturability verdict.",
            "Does not compute robust local wall thickness or minimum printable feature.",
            "Does not classify bridges from layer support topology.",
            "Does not generate or inspect actual slicer paths or supports.",
            "Does not predict warping, bonding, strength, surface quality, tolerance, cost, or production yield.",
            "Bed contact assumes planar downward-facing triangles exactly at the minimum build projection.",
            "Axis-orientation rank is only a shortlist and ignores functional and process evidence.",
        ],
    }


def _number(value: Any, digits: int = 3) -> str:
    if value is None:
        return "unknown"
    if isinstance(value, bool):
        return "yes" if value else "no"
    if isinstance(value, (int, np.integer)):
        return str(int(value))
    try:
        return f"{float(value):.{digits}f}"
    except (TypeError, ValueError):
        return str(value)


def to_markdown(report: dict[str, Any]) -> str:
    geometry = report["geometry"]
    units = report["input"]["units"]
    lines = [
        "# Geometry-only FDM mesh preflight",
        "",
        f"- **File:** `{report['input']['path']}`",
        f"- **SHA-256:** `{report['input']['sha256']}`",
        f"- **Units:** `{units}`",
        f"- **Scale applied:** {_number(report['input']['scale_applied'])}",
        "",
        "## Mesh integrity",
        "",
        f"- Vertices / faces: {geometry['vertices']} / {geometry['faces']}",
        f"- Connected components: {_number(geometry['connected_components'])}",
        f"- Watertight: {_number(geometry['watertight'])}",
        f"- Winding consistent: {_number(geometry['winding_consistent'])}",
        f"- Boundary edges: {_number(geometry['edge_topology']['boundary_edges'])}",
        f"- Nonmanifold edges: {_number(geometry['edge_topology']['nonmanifold_edges'])}",
        f"- Degenerate faces: {_number(geometry['degenerate_face_count'])}",
        f"- Duplicate faces: {_number(geometry['duplicate_face_count'])}",
        f"- Axis-aligned extents ({units}): "
        + " × ".join(_number(x) for x in geometry["axis_aligned_extents"]),
        f"- Surface area ({units}²): {_number(geometry['surface_area'])}",
        f"- Enclosed volume if valid ({units}³): {_number(geometry['enclosed_volume_if_valid'])}",
        "",
        "## Orientation candidates",
        "",
        "| Candidate | Rank* | Build height | Footprint U×V | Bed-contact proxy | Overhang area | Overhang fraction | Model-only envelope |",
        "|---|---:|---:|---:|---:|---:|---:|---|",
    ]

    for candidate in sorted(
        report["orientation_candidates"],
        key=lambda item: item.get("geometry_only_rank", 1),
    ):
        extents = candidate["oriented_extents"]
        envelope = candidate.get("model_only_envelope_check")
        envelope_text = (
            "n/a"
            if envelope is None
            else ("fits" if envelope["fits_model_only_allowing_xy_swap"] else "does not fit")
        )
        lines.append(
            "| {label} | {rank} | {height} | {u} × {v} | {contact} | {overhang} | {fraction} | {envelope} |".format(
                label=candidate["label"],
                rank=candidate.get("geometry_only_rank", "—"),
                height=_number(extents["build_height"]),
                u=_number(extents["u"]),
                v=_number(extents["v"]),
                contact=_number(candidate["estimated_planar_bed_contact_area"]),
                overhang=_number(
                    candidate[
                        "overhang_area_at_or_above_review_angle_excluding_bed_contact"
                    ]
                ),
                fraction=_number(
                    candidate["overhang_area_fraction_of_total_surface"] * 100.0,
                    2,
                )
                + "%",
                envelope=envelope_text,
            )
        )

    lines.extend(
        [
            "",
            "*Geometry-only rank, when shown, is a shortlist—not a manufacturing recommendation.",
            "",
            "## Warnings",
            "",
        ]
    )
    lines.extend(f"- {warning}" for warning in report["warnings"])
    if not report["warnings"]:
        lines.append("- None generated by this preflight.")

    lines.extend(["", "## Limitations", ""])
    lines.extend(f"- {item}" for item in report["limitations"])
    return "\n".join(lines) + "\n"


def _build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(
        description=(
            "Geometry-only mesh preflight for the Covari review-fdm-part skill. "
            "Outputs evidence, not a manufacturing verdict."
        )
    )
    parser.add_argument("mesh", type=Path, help="Mesh file supported by trimesh.")
    parser.add_argument(
        "--units",
        default="file-units",
        help="Confirmed units to label outputs, e.g. mm or in. Default: file-units.",
    )
    parser.add_argument(
        "--scale",
        type=float,
        default=1.0,
        help="Positive scale applied to vertex coordinates before analysis.",
    )
    parser.add_argument(
        "--build-direction",
        type=float,
        nargs=3,
        metavar=("X", "Y", "Z"),
        default=(0.0, 0.0, 1.0),
        help="Build/up direction in model coordinates. Default: 0 0 1.",
    )
    parser.add_argument(
        "--all-axis-orientations",
        action="store_true",
        help="Evaluate ±X, ±Y, and ±Z as geometry-only candidate build directions.",
    )
    parser.add_argument(
        "--overhang-angle",
        type=float,
        default=45.0,
        help=(
            "Geometry review angle measured from a vertical wall: 0=vertical, "
            "90=horizontal downward-facing. Default: 45."
        ),
    )
    parser.add_argument(
        "--build-volume",
        type=float,
        nargs=3,
        metavar=("X", "Y", "Z"),
        help="Optional model-only build volume in the same units as the scaled mesh.",
    )
    parser.add_argument(
        "--format",
        choices=("json", "markdown"),
        default="json",
        help="Output format. Default: json.",
    )
    parser.add_argument(
        "--output",
        type=Path,
        help="Write output to this file instead of stdout.",
    )
    return parser


def main(argv: Iterable[str] | None = None) -> int:
    parser = _build_parser()
    args = parser.parse_args(list(argv) if argv is not None else None)
    try:
        report = analyze(
            args.mesh,
            units=args.units,
            scale=args.scale,
            build_direction=args.build_direction,
            overhang_angle_deg=args.overhang_angle,
            build_volume=args.build_volume,
            all_axis_orientations=args.all_axis_orientations,
        )
        rendered = (
            json.dumps(report, indent=2, sort_keys=False) + "\n"
            if args.format == "json"
            else to_markdown(report)
        )
        if args.output:
            args.output.parent.mkdir(parents=True, exist_ok=True)
            args.output.write_text(rendered, encoding="utf-8")
        else:
            sys.stdout.write(rendered)
        return 0
    except MeshAnalysisError as exc:
        parser.exit(2, f"error: {exc}\n")
    except Exception as exc:  # pragma: no cover - defensive CLI boundary
        parser.exit(2, f"unexpected error: {exc}\n")
    return 2


if __name__ == "__main__":
    raise SystemExit(main())
