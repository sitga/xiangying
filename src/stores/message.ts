import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Message } from '@/types'

export const useMessageStore = defineStore('message', () => {
  const messages = ref<Message[]>([
    {
      id: 1,
      name: '张先生',
      email: 'zhang@example.com',
      phone: '13800138001',
      content: '产品质量很好，服务也很到位，希望能继续保持！',
      createdAt: '2024-01-15 10:30:00'
    },
    {
      id: 2,
      name: '李女士',
      email: 'li@example.com',
      phone: '13900139002',
      content: '咨询一下产品的售后服务政策，期待回复。',
      createdAt: '2024-01-14 15:20:00'
    }
  ])

  const addMessage = (message: Omit<Message, 'id' | 'createdAt'>) => {
    const newMessage: Message = {
      ...message,
      id: Date.now(),
      createdAt: new Date().toLocaleString('zh-CN')
    }
    messages.value.unshift(newMessage)
    return true
  }

  return {
    messages,
    addMessage
  }
})
