# GPX → GeoJSON Converters

Two simple scripts to convert GPX files for use with Leaflet/GeoJSON apps.

Both output:
- GeoJSON FeatureCollection
- Single LineString
- Elevation preserved as 3rd coordinate [lon, lat, ele]

---

## Node version

Install:
    npm install @tmcw/togeojson xmldom

Run:
    node gpx-to-geojson.mjs input.gpx output.geojson

Example:
    node gpx-to-geojson.mjs myrun.gpx public/tracks/myrun.geojson

---

## Python version

Install:
    pip install gpxpy

Run:
    python gpx_to_geojson.py input.gpx output.geojson

Example:
    python gpx_to_geojson.py myrun.gpx public/tracks/myrun.geojson
