import type { RouteLocationRaw } from 'vue-router'
import router from '~/router'

export default function navigateTo(to: RouteLocationRaw, options?: { replace?: boolean }) {
  return options?.replace ? router.replace(to) : router.push(to)
}
