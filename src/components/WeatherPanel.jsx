import React, { useEffect, useState } from "react";
import { fetchWeather } from "../lib/weather";

export default function WeatherPanel({ lat, lon }) {
  const [state, setState] = useState({ loading: true, err: null, data: null });

  useEffect(() => {
    if (typeof lat !== "number" || typeof lon !== "number") return;

    let cancelled = false;
    setState({ loading: true, err: null, data: null });

    fetchWeather(lat, lon)
      .then((data) => {
        if (!cancelled) setState({ loading: false, err: null, data });
      })
      .catch((e) => {
        if (!cancelled) setState({ loading: false, err: String(e), data: null });
      });

    return () => {
      cancelled = true;
    };
  }, [lat, lon]);

  if (!lat || !lon) return null;
  if (state.loading) return <div className="text-sm text-slate-500">Loading weather…</div>;
  if (state.err) return <div className="text-sm text-red-600">Weather error: {state.err}</div>;

  const { current, daily } = state.data || {};
  return (
    <div className="space-y-2">
      <div className="text-sm">
        <div className="font-medium">Current</div>
        <div className="text-slate-700">
          {current?.temperature_2m}°F · wind {current?.wind_speed_10m} mph
        </div>
      </div>

      <div className="text-sm">
        <div className="font-medium">Forecast</div>
        <div className="space-y-1">
          {(daily?.time || []).slice(0, 5).map((t, i) => (
            <div key={t} className="flex items-center justify-between text-slate-700">
              <span>{t}</span>
              <span>
                {daily.temperature_2m_min?.[i]}° / {daily.temperature_2m_max?.[i]}°
                {typeof daily.precipitation_probability_max?.[i] === "number"
                  ? ` · ${daily.precipitation_probability_max[i]}%`
                  : ""}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
