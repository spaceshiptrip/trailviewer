#!/usr/bin/env python3
import sys, json, os
import gpxpy

def out_path(inp, out):
    return out if out else os.path.splitext(inp)[0] + ".geojson"

def coords_from_gpx(gpx):
    coords = []
    for trk in gpx.tracks:
        for seg in trk.segments:
            for p in seg.points:
                if p.elevation is None:
                    coords.append([p.longitude, p.latitude])
                else:
                    coords.append([p.longitude, p.latitude, float(p.elevation)])
    return coords

inp = sys.argv[1] if len(sys.argv) > 1 else None
out = sys.argv[2] if len(sys.argv) > 2 else None

if not inp:
    print("Usage: python gpx_to_geojson.py input.gpx output.geojson")
    sys.exit(1)

with open(inp, "r", encoding="utf-8") as f:
    gpx = gpxpy.parse(f)

coords = coords_from_gpx(gpx)

geojson = {
    "type": "FeatureCollection",
    "features": [{
        "type": "Feature",
        "properties": {"name": "Track", "source": "gpx"},
        "geometry": {"type": "LineString", "coordinates": coords}
    }]
}

out_file = out_path(inp, out)
with open(out_file, "w", encoding="utf-8") as f:
    json.dump(geojson, f, indent=2)

print("Wrote:", out_file)
