import * as turf from '@turf/turf'

export function computeTrackMetrics(g) {
  const f = g.features[0]
  const coords = f.geometry.coordinates

  const line = turf.lineString(coords.map(c=>[c[0],c[1]]))
  const km = turf.length(line, {units:'kilometers'})
  let gain=0, loss=0

  for(let i=1;i<coords.length;i++){
    const d = (coords[i][2]||0)-(coords[i-1][2]||0)
    if(d>0) gain+=d; else loss+=Math.abs(d)
  }

  const bounds = [
    [Math.min(...coords.map(c=>c[1])), Math.min(...coords.map(c=>c[0]))],
    [Math.max(...coords.map(c=>c[1])), Math.max(...coords.map(c=>c[0]))]
  ]

  return {
    distanceMeters: km*1000,
    gainM: gain,
    lossM: loss,
    bounds,
    elevationProfile: coords.map((c,i)=>({distMeters:i, eleM:c[2]}))
  }
}

export const fmtMiles = m => (m/1609.34).toFixed(2)
export const fmtFeet = m => Math.round(m*3.28084)
