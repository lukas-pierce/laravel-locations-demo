import type { LocationBaseResource } from '~/lib/types'

export const useLocationsLang = () => {
  return useLocalStorage<string>('locations_lang', 'en')
}

type LocationNames = Pick<LocationBaseResource, 'name' | 'nameRu'>

export function locationName(location: LocationNames, lang: string | undefined, fallback?: true): string
export function locationName(location: LocationNames, lang: string | undefined, fallback?: boolean): string | null
export function locationName({ name, nameRu }: LocationNames, lang: string | undefined, fallback = true) {
  const resolvedFallback = fallback ? name : null

  if (lang === 'ru') return nameRu || resolvedFallback
  // if (lang === 'kk') return nameKk || resolvedFallback
  return name
}
