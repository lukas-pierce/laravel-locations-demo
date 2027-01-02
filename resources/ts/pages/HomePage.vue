<template>
  <main class="h-dvh w-full">
    <UDashboardGroup class="static size-full flex-col">
      <header id="app-header" class="px-4 py-2 bg-elevated border-b border-b-default flex justify-between">
        <h1 class="text-lg font-black">Laravel Locations</h1>
        <UChip
          :show="hasUnreadMessages"
          inset
          class="hidden lg:inline-flex"
          :ui="{ base: 'bg-rose-500 pointer-events-none' }"
        >
          <UDashboardSidebarCollapse
            size="sm"
            icon="i-lucide-message-circle-more"
            :aria-label="chatToggleLabel"
            aria-controls="chat-panel"
          />
        </UChip>
      </header>

      <div class="flex-1 min-h-0 flex group/dashboard-body" :data-collapsed="collapsed">

        <div class="main-content flex-1 min-w-0 p-4 flex group-data-[collapsed=false]/dashboard-body:pr-0">
          <LocationsMap class="flex-1 min-w-0" />
          <!--<Placeholder class="flex-1 min-w-0 rounded-md" />-->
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
          :ui="{
            body: 'p-4 min-h-0 overflow-hidden'
          }"
        >
          <Chat id="chat-panel" class="flex-1" :inert="collapsed" @new-incoming-message="hasUnreadMessages = collapsed" />
        </UDashboardSidebar>
      </div>
    </UDashboardGroup>
  </main>
</template>

<script setup lang="ts">
const collapsed: Ref<boolean> = useLocalStorage<boolean>('sidebar_collapsed', true)
const hasUnreadMessages = ref(false)

const chatToggleLabel = computed(() => {
  if (!collapsed.value) return 'Close chat'
  return hasUnreadMessages.value ? 'Open chat, unread messages' : 'Open chat'
})

watch(collapsed, (isCollapsed) => {
  if (!isCollapsed) hasUnreadMessages.value = false
})
</script>
