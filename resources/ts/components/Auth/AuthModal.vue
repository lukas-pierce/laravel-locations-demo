<template>
  <UModal
    v-model:open="open"
    title="Join the chat"
    description="Sign in or create an account to send messages."
    :dismissible="!loading"
    :close="!loading"
    :ui="{ content: 'max-w-sm' }"
  >
    <template #body>
      <UTabs v-model="mode" :items="tabs" :content="false" class="mb-5" />
      <form class="space-y-4" @submit.prevent="submit">
        <UFormField v-if="registering" label="Name" name="name" :error="errors.name?.[0]">
          <UInput
            v-model="name"
            name="name"
            autocomplete="name"
            class="w-full"
            :disabled="loading"
            required
          />
        </UFormField>
        <UFormField label="Email" name="email" :error="errors.email?.[0]">
          <UInput
            v-model="email"
            type="email"
            name="email"
            autocomplete="email"
            spellcheck="false"
            class="w-full"
            :disabled="loading"
            required
          />
        </UFormField>
        <UFormField label="Password" name="password" :error="errors.password?.[0]">
          <UInput
            v-model="password"
            type="password"
            name="password"
            :autocomplete="registering ? 'new-password' : 'current-password'"
            class="w-full"
            :disabled="loading"
            required
          />
        </UFormField>
        <p v-if="errorMessage" role="alert" class="text-sm text-error">{{ errorMessage }}</p>
        <UButton type="submit" :loading="loading" block :label="registering ? 'Sign up' : 'Sign in'" />
        <p v-if="registering" class="text-center text-xs text-muted">
          All messages you send are publicly visible.
        </p>
      </form>
    </template>
  </UModal>
</template>

<script setup lang="ts">
import type { TabsItem } from '@nuxt/ui'
import { isAxiosError } from 'axios'

const props = defineProps<{
  initialMode: 'login' | 'register'
}>()

const open = defineModel<boolean>('open')
const auth = useAuthStore()
const mode = ref<string>(props.initialMode)
const registering = computed(() => mode.value === 'register')
const loading = ref(false)
const tabs = computed((): TabsItem[] => [
  { label: 'Sign in', value: 'login', disabled: loading.value },
  { label: 'Sign up', value: 'register', disabled: loading.value },
])

const name = ref('')
const email = ref('')
const password = ref('')
const errors = ref<Record<string, string[]>>({})
const errorMessage = ref('')

const resetErrors = () => {
  errors.value = {}
  errorMessage.value = ''
}

watch(mode, () => {
  resetErrors()
  password.value = ''
})

watch(() => auth.loggedIn, (loggedIn) => {
  if (loggedIn) open.value = false
})

const submit = async () => {
  if (loading.value) return
  loading.value = true
  resetErrors()

  try {
    const credentials = { email: email.value.trim(), password: password.value }
    if (registering.value) {
      await auth.register({ ...credentials, name: name.value.trim() })
    } else {
      await auth.login(credentials)
    }
  } catch (error) {
    const response = isAxiosError(error) ? error.response : undefined
    if (response?.status === 422 && response.data?.errors) {
      errors.value = response.data.errors
    } else if (response?.status === 429) {
      errorMessage.value = 'Too many attempts. Please try again in a minute.'
    } else {
      if (response?.status === 403) await auth.fetchUser()
      errorMessage.value = 'Could not authenticate. Please try again.'
    }
  } finally {
    loading.value = false
  }
}
</script>
