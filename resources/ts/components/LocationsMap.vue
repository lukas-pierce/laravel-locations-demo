<template>
  <div class="locations-map flex flex-col">

    <div class="locations-map-path-bar shrink-0 flex items-center overflow-x-auto scrollbar-none py-3 ml-4 pr-4 group-data-[collapsed=false]/dashboard-body:pr-0">
      <template v-for="(node, index) in parents" :key="node.id">
        <UButton
          class="shrink-0 whitespace-nowrap transition-none"
          :class="{ 'sticky left-0 z-10 hover:bg-primary active:bg-primary': node.id === store.parentId }"
          :icon="isLocationNodeWithoutBoundary(node) ? 'i-lucide-square-dashed-x' : undefined"
          :label="locationName(node, locationsLang)"
          size="sm"
          :color="node.id === store.parentId ? 'primary' : 'neutral'"
          :variant="node.id === store.parentId ? 'solid' : 'outline'"
          @mouseenter="setNodeHover(node, true)"
          @mouseleave="setNodeHover(node, false)"
          @click="activateNode(node)"
        />
        <JointArrow v-if="index < parents.length - 1" />
      </template>

      <JointArrow v-if="store.loading || children.length" />

      <Transition
        enter-active-class="transition-opacity duration-150"
        enter-from-class="opacity-0"
        leave-active-class="hidden"
      >
        <UIcon v-if="store.loading && !children.length" name="i-lucide-loader-circle" class="shrink-0 size-4 animate-spin text-default/75 mx-2.5" />
        <div v-else-if="children.length" class="relative flex shrink-0 items-center whitespace-nowrap rounded-md ring ring-neutral-400 px-1 bg-default">
          <UButton
            v-for="child in children"
            :key="child.id"
            :icon="isLocationNodeWithoutBoundary(child) ? 'i-lucide-square-dashed-x' : undefined"
            :label="locationName(child, locationsLang)"
            size="sm"
            variant="link"
            class="transition-none"
            @mouseenter="setNodeHover(child, true)"
            @mouseleave="setNodeHover(child, false)"
            @click="activateNode(child)"
          />
        </div>
      </Transition>
    </div>

    <div class="flex-1 flex p-4 pt-0 group-data-[collapsed=false]/dashboard-body:pr-0">
      <div id="map" ref="map-ref" class="map-viewport locations-map-viewport flex-1 ring ring-neutral-400 shadow-xs bg-neutral-100 rounded-md" />
    </div>

    <!-- hide controls until Google Maps moves them into the map to prevent layout shifts -->
    <div class="hidden">
      <div ref="opacity-control">
        <MapControlOpacity v-if="featuresBounds" v-model="opacity" class="m-1.5" />
      </div>
      <div ref="fit-all-control">
        <MapControlFitAll v-if="featuresBounds" class="m-1.5" @click="fitGeometries" />
      </div>
    </div>

  </div>
</template>

<script setup lang="ts">
import type { Feature, FeatureCollection } from 'geojson'
import { type MapNode, isLocationNodeWithBoundary, isLocationNodeWithoutBoundary, isWorldNode } from '~/lib/locations/map'
import { type Style, parentStyle, parentStyleSatellite, childStyle, childStyleSatellite } from '~/lib/locations/map/styles'
import { fitWorld } from '~/lib/map/fit-world'
import { calcFeaturesBounds, useFitGeometries, useMapTypeIdStorage } from '~/lib/map/google-map-helpers'
import { useLocationsLang, locationName } from '~/lib/locations/lang'

const mapRef = useTemplateRef('map-ref')
const opacityControlRef = useTemplateRef('opacity-control')
const fitAllControlRef = useTemplateRef('fit-all-control')
const opacity = ref(100)
const map = shallowRef<google.maps.Map>()
const featuresBounds = ref<google.maps.LatLngBounds>()
let hintOverlay: google.maps.OverlayView | undefined

// data
const route = useRoute()
const store = useLocationsMapStore()
const { parents, parent, children } = storeToRefs(store)
const mapTypeId = useMapTypeIdStorage('locations_map_type_id', map)
const locationsLang = useLocationsLang()

const parentGeoJson = computed((): Feature | null => {
  if (parent.value && isLocationNodeWithBoundary(parent.value)) {
    return {
      'type': 'Feature',
      'id': parent.value.id,
      'geometry': parent.value.boundary,
      'properties': {
        'hint': locationName(parent.value, locationsLang.value),
        'style': parentStyle,
        'satelliteStyle': parentStyleSatellite,
      },
    }
  }
  return null
})

const childrenGeoJson = computed((): FeatureCollection | null => {
  const childrenWithBoundary = children.value.filter(isLocationNodeWithBoundary)
  if (childrenWithBoundary.length) {
    return {
      'type': 'FeatureCollection',
      'features': childrenWithBoundary.map(child => ({
        'type': 'Feature',
        'id': child.id,
        'properties': {
          'hint': locationName(child, locationsLang.value),
          'style': childStyle,
          'satelliteStyle': childStyleSatellite,
        },
        'geometry': child.boundary
      }))
    }
  }
  return null
})

const initMap = async () => {
  // check dom
  const mapEl = mapRef.value
  if (!mapEl) return

  // Request needed libraries
  const { Map, OverlayView } = await google.maps.importLibrary('maps')

  // create map
  map.value = new Map(mapEl, {
    mapId: window.mapId || undefined,
    mapTypeId: mapTypeId.value,
    isFractionalZoomEnabled: true,
    controlSize: 24,
    streetViewControl: false,
    zoomControl: true,
    cameraControl: false,
    mapTypeControlOptions: {
      position: google.maps.ControlPosition.BLOCK_START_INLINE_START,
    },

    // zoom only when holding Cmd or Ctrl while scrolling
    // gestureHandling: 'cooperative',

    // prevent clicks on city and district names
    clickableIcons: false,
  })

  const controls = map.value.controls[google.maps.ControlPosition.BLOCK_START_INLINE_END]!
  if (opacityControlRef.value) controls.push(opacityControlRef.value)
  if (fitAllControlRef.value) controls.push(fitAllControlRef.value)

  map.value.addListener('maptypeid_changed', updateStyle)

  const hintEl = document.createElement('div')
  hintEl.className = 'feature-hint'
  hintEl.hidden = true
  let hintPosition: google.maps.LatLng | null = null

  const overlay = new OverlayView()
  overlay.onAdd = () => overlay.getPanes()?.floatPane.append(hintEl)
  overlay.onRemove = () => hintEl.remove()
  overlay.draw = () => {
    if (!hintPosition) return

    const point = overlay.getProjection()?.fromLatLngToDivPixel(hintPosition)
    if (!point) return

    hintEl.style.left = `${point.x}px`
    hintEl.style.top = `${point.y}px`
    hintEl.hidden = false
  }
  hintOverlay = overlay
  overlay.setMap(map.value)

  map.value.data.addListener('click', (event: google.maps.Data.MouseEvent) => {
    const id = event.feature.getId()
    const node = parent.value?.id === id ? parent.value : children.value.find(child => child.id === id)
    if (!node) return

    hintPosition = null
    hintEl.hidden = true
    activateNode(node)
  })

  map.value.data.addListener('mouseover', (event: google.maps.Data.MouseEvent) => {
    setFeatureHover(event.feature, true)

    // show hint
    const hintText = event.feature.getProperty('hint')
    if (typeof hintText !== 'string' || !event.latLng) return

    hintEl.textContent = hintText
    hintPosition = event.latLng
    overlay.draw()
  })

  map.value.data.addListener('mousemove', (event: google.maps.Data.MouseEvent) => {
    if (!hintPosition || !event.latLng) return
    hintPosition = event.latLng
    overlay.draw()
  })

  map.value.data.addListener('mouseout', (event: google.maps.Data.MouseEvent) => {
    hintPosition = null
    hintEl.hidden = true
    setFeatureHover(event.feature, false)
  })

  updateStyle()
  renderGeometries()
  fitMap()
}

const getFeatureStyle = (feature: google.maps.Data.Feature, hovered = false): google.maps.Data.StyleOptions => {
  const mapType = map.value?.getMapTypeId()
  const isSatellite = mapType === google.maps.MapTypeId.SATELLITE || mapType === google.maps.MapTypeId.HYBRID
  const styleProperty = isSatellite ? 'satelliteStyle' : 'style'

  const { hover, ...base } = feature.getProperty(styleProperty) as Style
  const style = hovered ? { ...base, ...hover } : base
  const alpha = opacity.value / 100

  return {
    ...style,
    fillOpacity: (style.fillOpacity ?? 1) * alpha,
    strokeOpacity: (style.strokeOpacity ?? 1) * alpha,
  }
}

const setFeatureHover = (feature: google.maps.Data.Feature, hovered: boolean) => {
  if (!map.value) return

  if (hovered) {
    map.value.data.overrideStyle(feature, getFeatureStyle(feature, true))
  } else {
    map.value.data.revertStyle(feature)
  }
}

const setNodeHover = (node: MapNode, hovered: boolean) => {
  const feature = map.value?.data.getFeatureById(node.id)
  if (feature) setFeatureHover(feature, hovered)
}

const updateStyle = () => {
  if (!map.value) return

  map.value.data.revertStyle()
  map.value.data.setStyle(feature => getFeatureStyle(feature))
}
watch(opacity, updateStyle)

const renderGeometries = () => {
  if (!map.value) return

  // remove previous geometries
  map.value.data.forEach(feature => map.value?.data.remove(feature))

  const allFeatures: google.maps.Data.Feature[] = []

  // render parent
  const _parentGeoJson = parentGeoJson.value
  if (_parentGeoJson) {
    const features = map.value.data.addGeoJson(_parentGeoJson)
    allFeatures.push(...features)
  }

  // render children
  const _childrenGeoJson = childrenGeoJson.value
  if (_childrenGeoJson) {
    const features = map.value.data.addGeoJson(_childrenGeoJson)
    allFeatures.push(...features)
  }

  featuresBounds.value = calcFeaturesBounds(allFeatures)
}
watch([parentGeoJson, childrenGeoJson], renderGeometries)

const fitGeometries = useFitGeometries({
  map,
  bounds: featuresBounds,
  padding: 24,
})

const fitMap = () => {
  if (!parent.value || isWorldNode(parent.value) || !featuresBounds.value) {
    return fitWorld(map.value, true)
  }

  fitGeometries()
}

const activateNode = async (node: MapNode) => {
  const request = store.activateNode(node)
  const hasBoundary = isLocationNodeWithBoundary(node)
  const isWorld = isWorldNode(node)

  void navigateTo({
    query: { ...route.query, node: isWorld ? undefined : node.id },
  }, { replace: true })

  if (isWorld || hasBoundary) {
    await nextTick() // wait for the selected location's boundary to render
    if (store.parentId === node.id) fitMap()
  }

  const isLatest = await request
  if (isLatest && hasBoundary) fitMap()
}

const loadInitialNode = async () => {
  const id = queryParser.parseId(route.query, 'node')
  if (id !== undefined) {
    if (await store.loadNode(id)) {
      fitMap()
    }
  }
}

onMounted(async () => {
  await initMap()
  await loadInitialNode()
})

onBeforeUnmount(() => hintOverlay?.setMap(null))
</script>
