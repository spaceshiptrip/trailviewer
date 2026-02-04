import React, { useEffect, useState } from "react";
import MapView from "./components/MapView";
import Sidebar from "./components/Sidebar";
import { loadManifest, loadTrackGeoJSON } from "./lib/geojson";
import { computeTrackMetrics } from "./lib/metrics";

export default function App() {
  const [tracks, setTracks] = useState([]); // {id,title,file,geojson,metrics}
  const [selectedId, setSelectedId] = useState(null);
  const [err, setErr] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function boot() {
      try {
        const manifest = await loadManifest();
        const base = (manifest.tracks || []).map((t) => ({
          id: t.id,
          title: t.title,
          file: t.file,
          geojson: null,
          metrics: null,
        }));
        if (cancelled) return;

        setTracks(base);
        setSelectedId(base[0]?.id || null);

        // load each track
        for (const t of base) {
          const geojson = await loadTrackGeoJSON(t.file);
          const metrics = computeTrackMetrics(geojson);
          if (cancelled) return;

          setTracks((prev) =>
            prev.map((p) => (p.id === t.id ? { ...p, geojson, metrics } : p)),
          );
        }
      } catch (e) {
        if (!cancelled) setErr(String(e));
      }
    }

    boot();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="h-full w-full flex">
      <Sidebar tracks={tracks} selectedId={selectedId} onSelect={setSelectedId} />

      <div className="flex-1 relative">
        {err ? (
          <div className="p-4 text-red-600">Error: {err}</div>
        ) : (
          <MapView tracks={tracks} selectedId={selectedId} onSelect={setSelectedId} />
        )}
      </div>
    </div>
  );
}
