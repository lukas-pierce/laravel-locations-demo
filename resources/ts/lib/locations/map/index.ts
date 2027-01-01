import type { LocationMapNode as LocationNode } from '~/lib/types'
export type { LocationMapNode as LocationNode } from '~/lib/types'

export type MapNode = WorldNode | LocationNode

export type WorldNode = Pick<LocationNode, 'name' | 'nameRu'> & { id: 'world' }

export const isWorldNode = (location: MapNode): location is WorldNode => location.id === 'world'
export const isLocationNode = (location: MapNode): location is LocationNode => typeof location.id === 'number'

export type LocationNodeWithBoundary = LocationNode & {
  boundary: NonNullable<LocationNode['boundary']>
}

export const isLocationNodeWithBoundary = (location: MapNode): location is LocationNodeWithBoundary => {
  return isLocationNode(location) && Boolean(location.boundary)
}

export const isLocationNodeWithoutBoundary = (location: MapNode): boolean => {
  return isLocationNode(location) && !location.boundary
}

export const world: WorldNode = {
  id: 'world',
  name: 'World',
  nameRu: 'Мир',
}
