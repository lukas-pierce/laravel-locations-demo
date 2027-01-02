<template>
  <UDropdownMenu v-if="auth.user" :items="items" :content="{ align: 'end' }">
    <button
      type="button"
      class="flex rounded-full cursor-pointer focus-visible:outline-2 focus-visible:outline-primary"
      :aria-label="`Account menu for ${auth.user.name}`"
      :disabled="loading"
    >
      <UAvatar :alt="auth.user.name" size="sm" />
    </button>
  </UDropdownMenu>

  <div v-else-if="auth.initialized" class="flex items-center gap-2">
    <UButton label="Sign in" class="px-3 py-1 font-semibold" color="neutral" variant="ghost" @click="requireAuth('login')" />
    <UButton label="Sign up" class="px-4 py-1 font-semibold" color="neutral" @click="requireAuth('register')" />
  </div>
</template>

<script setup lang="ts">
import type { DropdownMenuItem } from '@nuxt/ui'

const auth = useAuthStore()
const { requireAuth } = useAuthModal()
const toast = useToast()
const loading = ref(false)

const logout = async () => {
  loading.value = true
  try {
    await auth.logout()
  } catch {
    toast.add({ title: 'Could not sign out. Please try again.', color: 'error' })
  } finally {
    loading.value = false
  }
}

const items = computed((): DropdownMenuItem[][] => [
  [{ type: 'label' as const, label: auth.user?.name, description: auth.user?.email }],
  [{ label: 'Sign out', icon: 'i-lucide-log-out', onSelect: logout }],
])
</script>
