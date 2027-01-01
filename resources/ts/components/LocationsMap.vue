<template>
  <div id="map" ref="map-ref" class="flex-1 border border-slate-300 bg-slate-100 rounded-lg">map block</div>
</template>

<script setup lang="ts">
const mapRef = useTemplateRef('map-ref')
const map = shallowRef<google.maps.Map>()

const initMap = async () => {
  // check dom
  const mapEl = mapRef.value
  if (!mapEl) return

  // Request needed libraries
  const { Map } = await google.maps.importLibrary('maps')

  // create map
  map.value = new Map(mapEl, {
    center: { lat: -34.397, lng: 150.644 },
    zoom: 8,
    mapId: window.mapId || undefined,
    isFractionalZoomEnabled: true,
    controlSize: 24,
    streetViewControl: false,
    zoomControl: true,
    cameraControl: false,
    mapTypeControlOptions: {
      position: google.maps.ControlPosition.BLOCK_START_INLINE_END,
    },
  })
}

onMounted(async () => {
  await initMap()
})
</script>
