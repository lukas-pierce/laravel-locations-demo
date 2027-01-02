<template>
  <div class="flex items-start gap-2">
    <UAvatar :src="user.avatarUrl || undefined" :alt="user.name" size="md" class="shrink-0" />

    <div class="min-w-0 flex-1">
      <div class="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 mb-1">
        <span class="text-sm font-medium text-highlighted wrap-anywhere">{{ user.name }}</span>
        <span v-if="isMe" class="text-xs text-muted">(you)</span>
        <time :datetime="datetime" class="text-xs text-muted">{{ time }}</time>
        <slot name="meta" />
      </div>

      <div class="w-fit max-w-full rounded-lg bg-elevated px-3 py-2 text-sm whitespace-pre-wrap wrap-break-word">
        <slot />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { format, parseISO } from 'date-fns'
import type { ChatUser, DateISO } from '~/lib/types'

const props = defineProps<{
  user: ChatUser
  datetime: DateISO
  isMe?: boolean
}>()

const time = computed(() => format(parseISO(props.datetime), 'HH:mm'))
</script>
