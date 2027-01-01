<template>
  <div class="flex items-center gap-1 rounded-md bg-default px-3 py-1 shadow-sm">
    <USlider v-model="opacity" aria-label="Geometry opacity" class="w-28" size="sm" />
    <span class="w-8 text-right text-xs tabular-nums">{{ opacity }}%</span>
  </div>
</template>

<script setup lang="ts">
const opacity = defineModel<number>()
</script>
