#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { DOMParser } from "xmldom";
import * as tj from "@tmcw/togeojson";

function outPath(input, out) {
  if (out) return out;
  const base = path.basename(input, path.extname(input));
  return base + ".geojson";
}

function flatten(fc) {
  const coords = [];
  for (const f of fc.features || []) {
    if (!f.geometry) continue;
    if (f.geometry.type === "LineString") {
      coords.push(...f.geometry.coordinates);
    } else if (f.geometry.type === "MultiLineString") {
      for (const seg of f.geometry.coordinates) coords.push(...seg);
    }
  }
  return {
    type: "FeatureCollection",
    features: [{
      type: "Feature",
      properties: { name: "Track", source: "gpx" },
      geometry: { type: "LineString", coordinates: coords }
    }]
  };
}

const input = process.argv[2];
const output = outPath(input, process.argv[3]);

if (!input) {
  console.log("Usage: node gpx-to-geojson.mjs input.gpx output.geojson");
  process.exit(1);
}

const xml = fs.readFileSync(input, "utf8");
const doc = new DOMParser().parseFromString(xml, "text/xml");
const fc = tj.gpx(doc);

const result = flatten(fc);
fs.writeFileSync(output, JSON.stringify(result, null, 2));
console.log("Wrote:", output);
