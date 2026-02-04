import React, { useEffect, useState } from 'react'
import MapView from './components/MapView.jsx'
import Sidebar from './components/Sidebar.jsx'
import { loadManifest, loadTrackGeoJSON } from './lib/geojson.js'
import { computeTrackMetrics } from './lib/metrics.js'

export default function App() {
  const [tracks, setTracks] = useState([])
  const [selectedId, setSelectedId] = useState(null)

  useEffect(() => {
    async function boot() {
      const manifest = await loadManifest()
      const base = manifest.tracks.map(t => ({...t, geojson:null, metrics:null}))
      setTracks(base)
      setSelectedId(base[0]?.id)

      for (const t of base) {
        const g = await loadTrackGeoJSON(t.file)
        const m = computeTrackMetrics(g)
        setTracks(prev => prev.map(p => p.id===t.id ? {...p, geojson:g, metrics:m} : p))
      }
    }
    boot()
  }, [])

  return (
    <div className="h-full w-full flex">
      <Sidebar tracks={tracks} selectedId={selectedId} onSelect={setSelectedId}/>
      <div className="flex-1">
        <MapView tracks={tracks} selectedId={selectedId} onSelect={setSelectedId}/>
      </div>
    </div>
  )
}
