export async function loadManifest() {
  const res = await fetch(`${import.meta.env.BASE_URL}tracks/manifest.json`)
  return res.json()
}

export async function loadTrackGeoJSON(file) {
  const res = await fetch(`${import.meta.env.BASE_URL}tracks/${file}`)
  return res.json()
}
