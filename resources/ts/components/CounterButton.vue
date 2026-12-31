<template>
  <UButton
    type="button"
    icon="i-lucide-plus"
    @click="count++"
  >
    Count: {{ count }}
  </UButton>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const count = ref(0)
</script>
