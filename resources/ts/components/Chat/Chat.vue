<template>
  <div class="bg-default shadow-lg ring ring-default rounded-md flex flex-col min-h-0 min-w-0 overflow-hidden">
    <ChatMessages ref="chat-messages" class="flex-1" />

    <form class="shrink-0 flex items-end gap-2 border-t border-default p-3" @submit.prevent="sendMessage">
      <UTextarea
        ref="message-input"
        v-model="message"
        placeholder="Write a message..."
        aria-label="Message"
        class="flex-1 min-w-0"
        :rows="1"
        :maxrows="4"
        autoresize
        @keydown.enter="onEnter"
      />
      <UButton
        type="submit"
        icon="i-lucide-send"
        aria-label="Send message"
        :disabled="!message.trim()"
      />
    </form>
  </div>
</template>

<script setup lang="ts">
const store = useChatStore()

const emit = defineEmits<{
  // new message from another user (not my)
  (e: 'newIncomingMessage'): void
}>()

watch(() => store.messages.at(-1), (latest) => {
  if (latest && !latest.isMe) emit('newIncomingMessage')
}, { immediate: true })

const message = ref('')

const chatMessagesRef = useTemplateRef('chat-messages')
const messageInputRef = useTemplateRef('message-input')

let previousWidth = 0
useResizeObserver(() => messageInputRef.value?.textareaRef, ([entry]) => {
  if (!entry) return

  const { width } = entry.contentRect
  if (width === previousWidth) return

  previousWidth = width
  if (width > 0) messageInputRef.value?.autoResize()
})

const sendMessage = async () => {
  const content = message.value.trim()
  if (!content) return

  store.messages.push({
    id: store.messages.length + 1,
    user: store.currentUser,
    datetime: new Date().toISOString(),
    content,
    isMe: true,
  })

  message.value = ''
  await nextTick()
  chatMessagesRef.value?.scrollToBottom()
}

const onEnter = async (event: KeyboardEvent) => {
  // don't send while confirming IME input
  if (event.isComposing) return

  // insert a newline with Shift+Enter or in multiline messages
  // Cmd/Ctrl+Enter overrides newline behavior
  const wantsNewLine = event.shiftKey || message.value.includes('\n')
  const forceSend = event.metaKey || event.ctrlKey

  if (wantsNewLine && !forceSend) return

  event.preventDefault()
  await sendMessage()
}
</script>
