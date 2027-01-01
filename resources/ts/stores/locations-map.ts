import type { MapNode, LocationNode } from '~/lib/locations/map'
import { isWorldNode, world } from '~/lib/locations/map'

export const useLocationsMapStore = defineStore('locations-map', () => {
  const api = useApi()

  // ============================ State =======================================
  const parentId = ref<MapNode['id']>()
  const parents = shallowRef<MapNode[]>([world])
  const children = shallowRef<LocationNode[]>([])
  const loading = ref(false)

  // ============================ Getters =====================================
  const parent = computed(() => {
    return parents.value.find(node => node.id === parentId.value)
  })

  // ============================ Actions =====================================
  const activateWorld = () => activateNode(world)

  const activateNode = async (location: MapNode) => {
    if (parentId.value !== location.id) {
      selectNode(location)
      children.value = []
    }
    return await loadChildren(location.id)
  }

  const selectNode = (location: MapNode) => {
    if (isWorldNode(location)) {
      parents.value = [world]
      parentId.value = world.id
      return
    }

    const index = parents.value.findIndex(node => node.id === location.id)

    if (index !== -1) {
      // parent click
      parents.value = parents.value.slice(0, index + 1)
    } else {
      // child click
      parents.value = [...parents.value, location]
    }

    parentId.value = location.id
  }

  let latestRequestId = 0
  const loadNode = async (id: LocationNode['id']) => {
    const currentRequestId = ++latestRequestId
    loading.value = true

    try {
      const data = await api.locations.getLocationMapNode(id)
      if (currentRequestId !== latestRequestId) return false

      parents.value = [world, ...data.parents, data.node]
      parentId.value = data.node.id
      children.value = data.children
      return true
    } finally {
      if (currentRequestId === latestRequestId) {
        loading.value = false
      }
    }
  }

  const loadChildren = async (parentId: MapNode['id']) => {
    const currentRequestId = ++latestRequestId
    loading.value = true

    try {
      const [data] = await Promise.all([
        api.locations.getLocationsMapChildren({
          parentId: parentId === 'world' ? null : parentId
        }),
        // waitTime(1000), // slow down
      ])

      if (currentRequestId !== latestRequestId) return false

      children.value = data
      return true
    } finally {
      if (currentRequestId === latestRequestId) {
        loading.value = false
      }
    }
  }

  return {
    // state
    parentId,
    parents,
    children,
    loading,

    // getters
    parent,

    // actions
    activateWorld,
    activateNode,
    loadNode,
  }
})
