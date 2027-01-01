export const calcFeaturesBounds = (features: google.maps.Data.Feature[]) => {
  if (features.length) {
    const bounds = new google.maps.LatLngBounds()
    for (const feature of features) {
      feature.getGeometry()?.forEachLatLng(point => bounds.extend(point))
    }
    return bounds
  }
  return undefined
}

export const useFitGeometries = (
  params: {
    map: MaybeRefOrGetter<google.maps.Map | undefined>
    bounds: MaybeRefOrGetter<google.maps.LatLngBounds | undefined>
    padding?: number | google.maps.Padding
    singlePointZoom?: number // default 11
  }
) => {

  const fitGeometries = () => {
    const map = toValue(params.map)
    const bounds = toValue(params.bounds)

    if (!map || !bounds || bounds.isEmpty()) return

    // avoid excessive zoom when the bounds contain a single point
    if (bounds.getNorthEast().equals(bounds.getSouthWest())) {
      map.setCenter(bounds.getCenter())
      map.setZoom(params.singlePointZoom ?? 11)
      return
    }

    map.fitBounds(bounds, params.padding)
  }

  return fitGeometries
}

/**
 * Keeps a reactive map type ID in sync with Google Maps
 *
 * Usage:
 * ```ts
 * const map = shallowRef<google.maps.Map>()
 * const mapTypeId = useMapTypeId(map, 'satellite')
 * ```
 */
export const useMapTypeId = (
  map: MaybeRefOrGetter<google.maps.Map | undefined>,
  initial?: google.maps.MapTypeId
) => {
  const mapTypeId = ref<google.maps.MapTypeId | undefined>(initial)

  // sync the map type when the map instance changes
  watch(() => toValue(map), (_map, _, onCleanup) => {
    if (!_map) return

    if (mapTypeId.value !== undefined && _map.getMapTypeId() !== mapTypeId.value) {
      _map.setMapTypeId(mapTypeId.value)
    }

    const syncMapTypeId = () => {
      mapTypeId.value = _map.getMapTypeId() as google.maps.MapTypeId | undefined
    }

    syncMapTypeId()

    const listener = _map.addListener('maptypeid_changed', syncMapTypeId)
    onCleanup(() => listener.remove())
  }, { immediate: true, flush: 'sync' })

  // apply changes to the map type ID
  watch(mapTypeId, value => {
    const _map = toValue(map)
    if (_map && value !== undefined && _map.getMapTypeId() !== value) {
      _map.setMapTypeId(value)
    }
  }, { flush: 'sync' })

  return mapTypeId
}

export const useMapTypeIdStorage = (
  key: string,
  map: MaybeRefOrGetter<google.maps.Map | undefined>,
  initial?: google.maps.MapTypeId
) => {
  const storedMapTypeId: Ref<google.maps.MapTypeId | undefined> = useLocalStorage(key, initial)
  const mapTypeId = useMapTypeId(map, storedMapTypeId.value)

  syncRef(mapTypeId, storedMapTypeId)

  return mapTypeId
}
