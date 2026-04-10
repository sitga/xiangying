<template>
  <div>
    <div class="relative h-[400px] bg-gradient-to-r from-primary-600 to-primary-800">
      <div class="absolute inset-0 bg-black/20"></div>
      <div class="container-custom relative h-full flex items-center">
        <div class="text-white">
          <h1 class="text-4xl md:text-5xl font-bold mb-4">在线留言</h1>
          <p class="text-xl text-primary-100">您的意见是我们前进的动力</p>
        </div>
      </div>
    </div>

    <section class="py-16 md:py-24">
      <div class="container-custom">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h2 class="text-3xl font-bold mb-8">留言表单</h2>
            
            <form @submit.prevent="handleSubmit" class="space-y-6">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">姓名 *</label>
                  <input
                    v-model="form.name"
                    type="text"
                    required
                    class="input-field"
                    :class="{ 'border-red-500': errors.name }"
                    placeholder="请输入您的姓名"
                    @blur="validateField('name')"
                  />
                  <p v-if="errors.name" class="text-red-500 text-sm mt-1">{{ errors.name }}</p>
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">电话 *</label>
                  <input
                    v-model="form.phone"
                    type="tel"
                    required
                    class="input-field"
                    :class="{ 'border-red-500': errors.phone }"
                    placeholder="请输入联系电话"
                    @blur="validateField('phone')"
                  />
                  <p v-if="errors.phone" class="text-red-500 text-sm mt-1">{{ errors.phone }}</p>
                </div>
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">邮箱 *</label>
                <input
                  v-model="form.email"
                  type="email"
                  required
                  class="input-field"
                  :class="{ 'border-red-500': errors.email }"
                  placeholder="请输入电子邮箱"
                  @blur="validateField('email')"
                />
                <p v-if="errors.email" class="text-red-500 text-sm mt-1">{{ errors.email }}</p>
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">留言内容 *</label>
                <textarea
                  v-model="form.content"
                  required
                  rows="6"
                  class="input-field resize-none"
                  :class="{ 'border-red-500': errors.content }"
                  placeholder="请输入您的留言内容..."
                  @blur="validateField('content')"
                ></textarea>
                <p v-if="errors.content" class="text-red-500 text-sm mt-1">{{ errors.content }}</p>
                <p class="text-gray-500 text-sm mt-1">还可输入 {{ 500 - form.content.length }} 字</p>
              </div>

              <button 
                type="submit" 
                class="btn-primary w-full flex items-center justify-center"
                :disabled="submitting || !isFormValid"
              >
                <svg v-if="submitting" class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                {{ submitting ? '提交中...' : '提交留言' }}
              </button>
            </form>

            <transition name="fade">
              <div 
                v-if="showSuccess" 
                class="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center"
              >
                <svg class="w-5 h-5 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                </svg>
                <span class="text-green-700">留言提交成功！我们会尽快回复您。</span>
              </div>
            </transition>
          </div>

          <div>
            <h2 class="text-3xl font-bold mb-8">最新留言</h2>
            
            <div v-if="messages.length === 0" class="text-center py-12 bg-gray-50 rounded-xl">
              <svg class="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              <p class="text-gray-500">暂无留言</p>
            </div>

            <div v-else class="space-y-4 max-h-[600px] overflow-y-auto">
              <div 
                v-for="message in messages" 
                :key="message.id"
                class="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow"
              >
                <div class="flex items-start justify-between mb-3">
                  <div class="flex items-center">
                    <div class="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center mr-3">
                      <span class="text-primary-600 font-semibold">{{ message.name.charAt(0) }}</span>
                    </div>
                    <div>
                      <h4 class="font-semibold">{{ message.name }}</h4>
                      <p class="text-gray-500 text-sm">{{ message.createdAt }}</p>
                    </div>
                  </div>
                </div>
                <p class="text-gray-600">{{ message.content }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useMessageStore } from '@/stores/message'

const messageStore = useMessageStore()

const form = ref({
  name: '',
  phone: '',
  email: '',
  content: ''
})

const errors = ref<Record<string, string>>({})
const submitting = ref(false)
const showSuccess = ref(false)

const messages = computed(() => messageStore.messages)

const isFormValid = computed(() => {
  return form.value.name && 
         form.value.phone && 
         form.value.email && 
         form.value.content &&
         Object.keys(errors.value).length === 0
})

const validateField = (field: string) => {
  switch (field) {
    case 'name':
      if (!form.value.name.trim()) {
        errors.value.name = '请输入姓名'
      } else if (form.value.name.length < 2) {
        errors.value.name = '姓名至少2个字符'
      } else {
        delete errors.value.name
      }
      break
    case 'phone':
      const phoneRegex = /^1[3-9]\d{9}$/
      if (!form.value.phone.trim()) {
        errors.value.phone = '请输入电话'
      } else if (!phoneRegex.test(form.value.phone)) {
        errors.value.phone = '请输入正确的手机号码'
      } else {
        delete errors.value.phone
      }
      break
    case 'email':
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!form.value.email.trim()) {
        errors.value.email = '请输入邮箱'
      } else if (!emailRegex.test(form.value.email)) {
        errors.value.email = '请输入正确的邮箱格式'
      } else {
        delete errors.value.email
      }
      break
    case 'content':
      if (!form.value.content.trim()) {
        errors.value.content = '请输入留言内容'
      } else if (form.value.content.length < 10) {
        errors.value.content = '留言内容至少10个字符'
      } else if (form.value.content.length > 500) {
        errors.value.content = '留言内容不能超过500字'
      } else {
        delete errors.value.content
      }
      break
  }
}

const handleSubmit = async () => {
  validateField('name')
  validateField('phone')
  validateField('email')
  validateField('content')

  if (!isFormValid.value) return

  submitting.value = true

  setTimeout(() => {
    messageStore.addMessage({
      name: form.value.name,
      phone: form.value.phone,
      email: form.value.email,
      content: form.value.content
    })

    form.value = {
      name: '',
      phone: '',
      email: '',
      content: ''
    }

    submitting.value = false
    showSuccess.value = true

    setTimeout(() => {
      showSuccess.value = false
    }, 3000)
  }, 1000)
}
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
