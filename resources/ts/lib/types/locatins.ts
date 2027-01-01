import type { MultiPolygon } from 'geojson'
import type { ID, CountryCodeAlphaTwo, DateISO } from '~/lib/types'

/**
 * @see LocationType.php
 */
export const locationTypes = [
  'country',
  'administrative_area_level_1',
  'administrative_area_level_2',
  'locality',
  'sublocality',
] as const

export type LocationType = typeof locationTypes[number]

/**
 * @see LocationBaseResource.php
 */
export interface LocationBaseResource {
  // model data
  id: ID
  countryCode: CountryCodeAlphaTwo
  type: LocationType
  parentId: ID | null
  slug: string | null
  name: string
  nameRu: string | null
  googlePlaceId: string | null
  verifiedAt: DateISO | null
  createdAt: DateISO
  updatedAt: DateISO
}

/**
 * @see LocationMapNode.php
 */
export interface LocationMapNode extends LocationBaseResource {
  // geometries
  boundary: MultiPolygon | null
}
