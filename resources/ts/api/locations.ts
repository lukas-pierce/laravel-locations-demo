import ApiModule from './api-module'
import type { ID, LocationMapNode } from '~/lib/types'

export default class LocationsApi extends ApiModule {
  /**
   * Get locations map children (all)
   */
  getLocationsMapChildren(params: {
    parentId?: ID | null
  } = {}) {
    return this.axios.get<{ data: LocationMapNode[] }>('/api/locations/map/children', { params }).then(r => r.data.data)
  }

  /**
   * Get a map node with its ancestors and direct children
   */
  getLocationMapNode(locationId: ID) {
    return this.axios.get<{
      node: LocationMapNode
      parents: LocationMapNode[]
      children: LocationMapNode[]
    }>(`/api/locations/map/${locationId}`).then(r => r.data)
  }
}
