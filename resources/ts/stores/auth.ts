import { isAxiosError } from 'axios'
import type { Credentials } from '~/api/auth'
import type { UserResource } from '~/lib/types'

export const useAuthStore = defineStore('auth', () => {
  const api = useApi()
  const toast = useToast()
  const user = ref<UserResource | null>(null)
  const initialized = ref(false)
  const loggedIn = computed(() => user.value !== null)

  // Sync auth state between tabs
  // tabs share cookies, only notify them to reload the current user
  const { data, post } = useBroadcastChannel({ name: 'auth' })
  let revision = 0

  const fetchUser = async () => {
    const request = ++revision
    try {
      const currentUser = await api.auth.getCurrentUser()
      if (request === revision) user.value = currentUser
    } catch (error) {
      if (request !== revision) return
      if (isAxiosError(error) && error.response?.status === 401) {
        user.value = null
      } else {
        toast.add({ title: 'Could not load your account.', color: 'error' })
      }
    } finally {
      if (request === revision) initialized.value = true
    }
  }

  watch(data, fetchUser)

  const updateSession = (currentUser: UserResource | null) => {
    revision++
    user.value = currentUser
    initialized.value = true
    post({ changed: true })
  }

  const login = async (credentials: Credentials) => {
    updateSession(await api.auth.login(credentials))
  }

  const register = async (details: Credentials & { name: string }) => {
    updateSession(await api.auth.register(details))
  }

  const logout = async () => {
    await api.auth.logout()
    updateSession(null)
  }

  return { user, initialized, loggedIn, fetchUser, login, register, logout }
})
