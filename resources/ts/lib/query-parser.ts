import type { LocationQuery } from 'vue-router'
import type { ID } from '~/lib/types'
import { firstIfArray } from '~/lib/collection'

export default class QueryParser {
  public parseInt(query: LocationQuery, key: string, min?: number, max?: number): number | undefined {
    const value = firstIfArray(query[key])
    if (value === null || value === undefined) {
      return undefined
    }
    const num = parseInt(value)

    // check is int
    if (!Number.isInteger(num)) {
      return undefined
    }

    // check for min
    if (min !== undefined && num < min) {
      return undefined
    }

    // check for max
    if (max !== undefined && num > max) {
      return undefined
    }

    return num
  }
  
  public parseId(query: LocationQuery, key: string): ID | undefined {
    return this.parseInt(query, key, 1)
  }
}
