import React, { useMemo, useState } from "react";
import ElevationChart from "./ElevationChart";
import WeatherPanel from "./WeatherPanel";
import { fmtFeet, fmtMiles } from "../lib/metrics";

export default function Sidebar({ tracks, selectedId, onSelect }) {
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return tracks;
    return tracks.filter((t) => (t.title || t.id).toLowerCase().includes(s));
  }, [tracks, q]);

  const selected = tracks.find((t) => t.id === selectedId);

  // Weather point: center of bounds
  const weatherPoint = useMemo(() => {
    const b = selected?.metrics?.bounds;
    if (!b) return null;
    const [[south, west], [north, east]] = b;
    return { lat: (south + north) / 2, lon: (west + east) / 2 };
  }, [selected]);

  return (
    <div className="h-full w-[380px] shrink-0 border-r border-slate-200 bg-white flex flex-col">
      <div className="p-4 border-b border-slate-200">
        <div className="text-lg font-semibold">Tracks</div>
        <input
          className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          placeholder="Search tracks…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </div>

      <div className="flex-1 overflow-auto">
        <div className="p-2">
          {filtered.map((t) => {
            const m = t.metrics;
            const isSel = t.id === selectedId;
            return (
              <button
                key={t.id}
                onClick={() => onSelect(t.id)}
                className={[
                  "w-full text-left p-3 rounded-xl border mb-2",
                  isSel ? "border-slate-900" : "border-slate-200 hover:border-slate-400",
                ].join(" ")}
              >
                <div className="font-medium">{t.title || t.id}</div>
                {m ? (
                  <div className="text-sm text-slate-600 mt-1 flex gap-3">
                    <span>{fmtMiles(m.distanceMeters)} mi</span>
                    <span>+{fmtFeet(m.gainM)} ft</span>
                  </div>
                ) : (
                  <div className="text-sm text-slate-500 mt-1">Loading…</div>
                )}
              </button>
            );
          })}
        </div>

        {selected ? (
          <div className="p-4 border-t border-slate-200 space-y-4">
            <div>
              <div className="text-lg font-semibold">{selected.title || selected.id}</div>
              {selected.metrics ? (
                <div className="text-sm text-slate-700 mt-1">
                  {fmtMiles(selected.metrics.distanceMeters)} mi · gain {fmtFeet(selected.metrics.gainM)} ft · loss{" "}
                  {fmtFeet(selected.metrics.lossM)} ft
                </div>
              ) : null}
            </div>

            <div>
              <div className="font-medium mb-2">Elevation</div>
              <ElevationChart profile={selected.metrics?.elevationProfile} />
            </div>

            <div>
              <div className="font-medium mb-2">Weather near track</div>
              <WeatherPanel lat={weatherPoint?.lat} lon={weatherPoint?.lon} />
            </div>
          </div>
        ) : (
          <div className="p-4 text-sm text-slate-500 border-t border-slate-200">
            Select a track to see details.
          </div>
        )}
      </div>
    </div>
  );
}
