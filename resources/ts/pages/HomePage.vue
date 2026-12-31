<template>
  <main class="mx-auto max-w-3xl space-y-6 p-8">
    <h1 class="text-3xl font-bold">Laravel Locations</h1>
    <CounterButton />
    <div><ULink :to="{ name: 'second' }">Second page →</ULink></div>
  </main>
</template>

<script setup lang="ts">
import CounterButton from '~/components/CounterButton.vue'
</script>
