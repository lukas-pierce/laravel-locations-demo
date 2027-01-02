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
        :readonly="!auth.loggedIn"
        autoresize
        @focus="onFocus"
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
import type { Message } from '~/lib/types'

const store = useChatStore()
const auth = useAuthStore()
const { requireAuth } = useAuthModal()

const emit = defineEmits<{
  // new message from another user (not my)
  (e: 'newIncomingMessage'): void
}>()

const isMyMessage = (message: Message) => message.user.id === auth.user?.id

watch(() => store.messages.at(-1), (latest) => {
  if (latest && !isMyMessage(latest)) emit('newIncomingMessage')
}, { immediate: true })

const message = ref('')

const chatMessagesRef = useTemplateRef('chat-messages')
const messageInputRef = useTemplateRef('message-input')

const focusMessageInput = () => messageInputRef.value?.textareaRef?.focus()
const unfocusMessageInput = () => messageInputRef.value?.textareaRef?.blur()

const onFocus = async () => {
  if (auth.loggedIn) return
  unfocusMessageInput()
  if (await requireAuth()) focusMessageInput()
}

// on auth user changed
watch(() => auth.user?.id, () => {
  message.value = ''
  if (!auth.loggedIn) unfocusMessageInput()
})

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
  if (!content || !auth.user) return

  store.messages.push({
    id: store.messages.length + 1,
    user: { id: auth.user.id, name: auth.user.name, avatarUrl: null },
    datetime: new Date().toISOString(),
    content,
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
