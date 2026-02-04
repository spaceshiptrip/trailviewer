import React, { useEffect, useMemo } from "react";
import { MapContainer, TileLayer, GeoJSON, useMap } from "react-leaflet";

function FitBounds({ bounds }) {
  const map = useMap();
  useEffect(() => {
    if (bounds) map.fitBounds(bounds, { padding: [30, 30] });
  }, [bounds, map]);
  return null;
}

export default function MapView({ tracks, selectedId, onSelect }) {
  const selected = tracks.find((t) => t.id === selectedId);

  const layers = useMemo(() => tracks.filter((t) => t.geojson), [tracks]);

  return (
    <MapContainer center={[34.0119, -118.4973]} zoom={12} className="h-full w-full">
      <TileLayer
        attribution='&copy; OpenStreetMap contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {selected?.metrics?.bounds ? <FitBounds bounds={selected.metrics.bounds} /> : null}

      {layers.map((t) => (
        <GeoJSON
          key={t.id}
          data={t.geojson}
          style={() => ({
            weight: t.id === selectedId ? 5 : 3,
            opacity: t.id === selectedId ? 0.95 : 0.6,
          })}
          eventHandlers={{
            click: () => onSelect(t.id),
          }}
        />
      ))}
    </MapContainer>
  );
}
