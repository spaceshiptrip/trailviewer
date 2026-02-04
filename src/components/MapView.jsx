import { MapContainer, TileLayer, GeoJSON } from 'react-leaflet'

export default function MapView({tracks, selectedId, onSelect}){
  return (
    <MapContainer center={[34,-118]} zoom={11} className="h-full w-full">
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"/>
      {tracks.map(t=>t.geojson && (
        <GeoJSON key={t.id} data={t.geojson}
          style={{weight: t.id===selectedId?5:3}}
          eventHandlers={{click:()=>onSelect(t.id)}}
        />
      ))}
    </MapContainer>
  )
}
