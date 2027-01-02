const AuthModal = defineAsyncComponent(() => import('~/components/Auth/AuthModal.vue'))

export const useAuthModal = createSharedComposable(() => {
  const auth = useAuthStore()
  const overlay = useOverlay()
  let pending: Promise<unknown> | undefined

  const requireAuth = async (initialMode: 'login' | 'register' = 'login') => {
    if (!auth.initialized) await until(() => auth.initialized).toBe(true)
    if (auth.loggedIn) return true

    if (!pending) {
      const modal = overlay.create(AuthModal, { destroyOnClose: true })
      pending = modal.open({ initialMode }).result.finally(() => {
        pending = undefined
      })
    }
    await pending
    return auth.loggedIn
  }

  return { requireAuth }
})
