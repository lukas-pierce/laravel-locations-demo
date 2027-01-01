<template>
  <main class="h-dvh w-full">
    <UDashboardGroup class="static size-full flex-col">
      <header id="app-header" class="px-4 py-2 bg-slate-100 flex justify-between">
        <h1 class="text-lg font-black">Laravel Locations</h1>
        <UDashboardSidebarCollapse v-if="false" class="-scale-x-100" />
      </header>

      <div class="flex-1 flex">

        <div class="main-content flex-1 p-4 flex">
          <LocationsMap />
        </div>

        <UDashboardSidebar
          class="min-h-0 min-w-0"
          side="right"
          v-model:collapsed="collapsed"
          :resizable="!collapsed"
          collapsible
          :min-size="15"
          :default-size="25"
          :max-size="35"
          :collapsed-size="0"
        >
          sidebar content
        </UDashboardSidebar>
      </div>
    </UDashboardGroup>
  </main>
</template>

<script setup lang="ts">
import LocationsMap from '~/components/LocationsMap.vue'

const collapsed = ref(true)
</script>
