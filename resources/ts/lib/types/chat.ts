import type { ID, DateISO } from '~/lib/types'

export interface ChatUser {
  id: ID
  name: string
  avatarUrl: string | null
}

export interface Message {
  id: ID
  user: ChatUser
  datetime: DateISO
  content: string
  isMe?: boolean
}
