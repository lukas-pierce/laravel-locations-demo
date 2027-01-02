<template>
  <div ref="messages-container" class="min-h-0 overflow-y-auto overscroll-contain p-3 space-y-4" role="log" aria-label="Chat messages">
    <ChatMessage
      v-for="item in store.messages"
      :key="item.id"
      :user="item.user"
      :datetime="item.datetime"
      :is-me="item.isMe"
    >
      {{ item.content }}
    </ChatMessage>
  </div>
</template>

<script setup lang="ts">
const store = useChatStore()

const messagesContainerRef = useTemplateRef<HTMLDivElement>('messages-container')

const scrollToBottom = () => {
  const containerEl = messagesContainerRef.value
  if (containerEl) {
    containerEl.scrollTop = containerEl.scrollHeight
  }
}

defineExpose({ scrollToBottom })

onMounted(scrollToBottom)
</script>
