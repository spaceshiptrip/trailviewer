import React, { useMemo } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip,
} from "chart.js";

ChartJS.register(LineElement, PointElement, LinearScale, CategoryScale, Tooltip);

export default function ElevationChart({ profile }) {
  const data = useMemo(() => {
    const pts = (profile || []).filter((p) => typeof p.eleM === "number");
    const labels = pts.map((p) => (p.distMeters / 1609.344).toFixed(2));
    const values = pts.map((p) => p.eleM * 3.28084);
    return {
      labels,
      datasets: [
        { label: "Elevation (ft)", data: values, pointRadius: 0, tension: 0.2 },
      ],
    };
  }, [profile]);

  if (!profile?.some((p) => typeof p.eleM === "number")) {
    return (
      <div className="text-sm text-slate-500">
        No elevation data found (need 3rd coordinate or properties).
      </div>
    );
  }

  return (
    <div className="h-40">
      <Line
        data={data}
        options={{
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: { x: { display: false } },
        }}
      />
    </div>
  );
}
