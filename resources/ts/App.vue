<template>
  <UApp>
    <RouterView />
  </UApp>
</template>

<script setup lang="ts">
const auth = useAuthStore()
onMounted(auth.fetchUser)
</script>
