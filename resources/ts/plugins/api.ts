import type { InjectionKey, Plugin } from 'vue'
import Api from '~/api'

declare module 'vue' {
  interface ComponentCustomProperties {
    $api: Api
  }
}

const apiKey: InjectionKey<Api> = Symbol('api')

export function useApi(): Api {
  const api = inject(apiKey)
  if (!api) throw new Error('API plugin is not installed')

  return api
}

export default {
  install(app) {
    const api = new Api()
    app.provide(apiKey, api)
    app.config.globalProperties.$api = api
  },
} satisfies Plugin
