const worldBounds: google.maps.LatLngBoundsLiteral = {
  // in Web Mercator, latitudes of ±85.05112878° define the limits of a square world map
  north: 85.05112878,
  south: -85.05112878,
  west: -180,
  east: 180,
}

export const fitWorld = (map: google.maps.Map | undefined, cover = false) => {
  if (!map) return
  if (!cover) return map.fitBounds(worldBounds, 0)

  const { clientWidth, clientHeight } = map.getDiv()
  if (!clientWidth || !clientHeight) return

  // shift the center north to keep more land visible on wide maps
  const lat = 30 * Math.max(0, 1 - clientHeight / clientWidth)

  // at zoom 0 the world is a 256 px square in Web Mercator
  map.moveCamera({
    center: { lat, lng: 0 },
    zoom: Math.log2(Math.max(clientWidth, clientHeight) / 256),
  })
}
