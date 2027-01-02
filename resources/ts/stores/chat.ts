import type { ChatUser, Message } from '~/lib/types'

export const useChatStore = defineStore('chat', () => {
  const john: ChatUser = { id: 1, name: 'John Doe', avatarUrl: 'https://i.pravatar.cc/80?img=12' }
  const emma: ChatUser = { id: 2, name: 'Emma Wilson', avatarUrl: 'https://i.pravatar.cc/80?img=47' }
  const alex: ChatUser = { id: 3, name: 'Alex Morgan', avatarUrl: null }
  const sarah: ChatUser = { id: 4, name: 'Sarah Miller', avatarUrl: 'https://i.pravatar.cc/80?img=44' }
  const currentUser: ChatUser = { id: 5, name: 'Lukas Pierce', avatarUrl: 'https://github.com/lukas-pierce.png' }

  // ============================ State =======================================
  const messages = ref<Message[]>([
    { id: 1, user: john, datetime: '2027-01-01T12:45:00.000Z', content: 'Hello everyone!' },
    { id: 2, user: emma, datetime: '2027-01-01T12:46:00.000Z', content: 'Hey John! How is it going?' },
    { id: 3, user: alex, datetime: '2027-01-01T12:48:00.000Z', content: 'I was just exploring the map. Looks great!' },
    { id: 4, user: john, datetime: '2027-01-01T12:50:00.000Z', content: 'Thanks! Have you tried searching for a city yet?' },
    { id: 5, user: alex, datetime: '2027-01-01T12:51:00.000Z', content: 'Yes, I found all the locations I was looking for.' },
    { id: 6, user: sarah, datetime: '2027-01-01T12:54:00.000Z', content: 'Hi everyone! Just joined the chat.' },
    { id: 7, user: emma, datetime: '2027-01-01T12:55:00.000Z', content: 'Welcome, Sarah!' },
    { id: 8, user: sarah, datetime: '2027-01-01T12:56:00.000Z', content: 'Thanks! It is nice to meet you all.' },
    { id: 9, user: john, datetime: '2027-01-01T12:58:00.000Z', content: 'Feel free to share your feedback here.' },
  ])
  
  return {
    // state
    currentUser,
    messages,
  }
})
