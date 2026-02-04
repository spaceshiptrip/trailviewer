import { fmtMiles, fmtFeet } from '../lib/metrics'

export default function Sidebar({tracks, selectedId, onSelect}){
  return (
    <div className="w-80 border-r overflow-auto p-4 bg-white">
      <h2 className="text-lg font-semibold mb-3">Tracks</h2>
      {tracks.map(t=>{
        const m=t.metrics
        return (
          <button key={t.id} onClick={()=>onSelect(t.id)}
            className="block w-full text-left border p-3 rounded mb-2">
            <div className="font-medium">{t.title}</div>
            {m && <div className="text-sm text-gray-600">
              {fmtMiles(m.distanceMeters)} mi · +{fmtFeet(m.gainM)} ft
            </div>}
          </button>
        )
      })}
    </div>
  )
}
