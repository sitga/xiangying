<template>
  <div>
    <!-- Page Header -->
    <div class="bg-gray-900 py-20 md:py-32">
      <div class="container-custom text-center">
        <h1 class="text-4xl md:text-5xl font-bold text-white mb-4">在线留言</h1>
        <p class="text-xl text-gray-400">有任何问题或建议，欢迎给我们留言</p>
      </div>
    </div>

    <!-- Message Form Section -->
    <section class="py-20 md:py-32">
      <div class="container-custom">
        <div class="max-w-2xl mx-auto">
          <div class="bg-white rounded-2xl shadow-lg p-8 md:p-12">
            <h2 class="text-2xl font-bold text-gray-900 mb-2 text-center">留言板</h2>
            <p class="text-gray-600 text-center mb-8">填写以下表单，我们会尽快与您联系</p>

            <form @submit.prevent="handleSubmit" class="space-y-6">
              <!-- Name -->
              <div>
                <label for="name" class="block text-sm font-medium text-gray-700 mb-2">
                  您的姓名 <span class="text-red-500">*</span>
                </label>
                <input
                  id="name"
                  v-model="form.name"
                  type="text"
                  :class="[
                    'w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-colors',
                    errors.name 
                      ? 'border-red-300 focus:ring-red-200' 
                      : 'border-gray-300 focus:ring-primary-200 focus:border-primary-500'
                  ]"
                  placeholder="请输入您的姓名"
                />
                <p v-if="errors.name" class="mt-1 text-sm text-red-600">{{ errors.name }}</p>
              </div>

              <!-- Email -->
              <div>
                <label for="email" class="block text-sm font-medium text-gray-700 mb-2">
                  电子邮箱 <span class="text-red-500">*</span>
                </label>
                <input
                  id="email"
                  v-model="form.email"
                  type="email"
                  :class="[
                    'w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-colors',
                    errors.email 
                      ? 'border-red-300 focus:ring-red-200' 
                      : 'border-gray-300 focus:ring-primary-200 focus:border-primary-500'
                  ]"
                  placeholder="请输入您的邮箱"
                />
                <p v-if="errors.email" class="mt-1 text-sm text-red-600">{{ errors.email }}</p>
              </div>

              <!-- Phone -->
              <div>
                <label for="phone" class="block text-sm font-medium text-gray-700 mb-2">
                  联系电话
                </label>
                <input
                  id="phone"
                  v-model="form.phone"
                  type="tel"
                  :class="[
                    'w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-colors',
                    errors.phone 
                      ? 'border-red-300 focus:ring-red-200' 
                      : 'border-gray-300 focus:ring-primary-200 focus:border-primary-500'
                  ]"
                  placeholder="请输入您的电话（选填）"
                />
                <p v-if="errors.phone" class="mt-1 text-sm text-red-600">{{ errors.phone }}</p>
              </div>

              <!-- Subject -->
              <div>
                <label for="subject" class="block text-sm font-medium text-gray-700 mb-2">
                  留言主题 <span class="text-red-500">*</span>
                </label>
                <select
                  id="subject"
                  v-model="form.subject"
                  :class="[
                    'w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-colors',
                    errors.subject 
                      ? 'border-red-300 focus:ring-red-200' 
                      : 'border-gray-300 focus:ring-primary-200 focus:border-primary-500'
                  ]"
                >
                  <option value="">请选择留言主题</option>
                  <option value="product">产品咨询</option>
                  <option value="cooperation">商务合作</option>
                  <option value="support">技术支持</option>
                  <option value="suggestion">意见建议</option>
                  <option value="other">其他</option>
                </select>
                <p v-if="errors.subject" class="mt-1 text-sm text-red-600">{{ errors.subject }}</p>
              </div>

              <!-- Content -->
              <div>
                <label for="content" class="block text-sm font-medium text-gray-700 mb-2">
                  留言内容 <span class="text-red-500">*</span>
                </label>
                <textarea
                  id="content"
                  v-model="form.content"
                  rows="5"
                  :class="[
                    'w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-colors resize-none',
                    errors.content 
                      ? 'border-red-300 focus:ring-red-200' 
                      : 'border-gray-300 focus:ring-primary-200 focus:border-primary-500'
                  ]"
                  placeholder="请输入您的留言内容"
                ></textarea>
                <p v-if="errors.content" class="mt-1 text-sm text-red-600">{{ errors.content }}</p>
              </div>

              <!-- Submit Button -->
              <button
                type="submit"
                :disabled="isSubmitting"
                class="w-full py-4 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
              >
                <svg v-if="isSubmitting" class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                {{ isSubmitting ? '提交中...' : '提交留言' }}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>

    <!-- Success Modal -->
    <transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="transform scale-95 opacity-0"
      enter-to-class="transform scale-100 opacity-100"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="transform scale-100 opacity-100"
      leave-to-class="transform scale-95 opacity-0"
    >
      <div v-if="showSuccessModal" class="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div class="absolute inset-0 bg-black/50" @click="showSuccessModal = false"></div>
        <div class="relative bg-white rounded-2xl p-8 max-w-md w-full text-center shadow-2xl">
          <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg class="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 class="text-xl font-bold text-gray-900 mb-2">提交成功！</h3>
          <p class="text-gray-600 mb-6">感谢您的留言，我们会尽快与您联系。</p>
          <button
            @click="showSuccessModal = false"
            class="w-full py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors"
          >
            确定
          </button>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useMainStore } from '@/stores'

const store = useMainStore()

const form = reactive({
  name: '',
  email: '',
  phone: '',
  subject: '',
  content: ''
})

const errors = reactive<Record<string, string>>({})
const isSubmitting = ref(false)
const showSuccessModal = ref(false)

const validateForm = () => {
  const newErrors: Record<string, string> = {}

  if (!form.name.trim()) {
    newErrors.name = '请输入您的姓名'
  }

  if (!form.email.trim()) {
    newErrors.email = '请输入电子邮箱'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    newErrors.email = '请输入有效的邮箱地址'
  }

  if (form.phone && !/^1[3-9]\d{9}$/.test(form.phone)) {
    newErrors.phone = '请输入有效的手机号码'
  }

  if (!form.subject) {
    newErrors.subject = '请选择留言主题'
  }

  if (!form.content.trim()) {
    newErrors.content = '请输入留言内容'
  } else if (form.content.length < 10) {
    newErrors.content = '留言内容至少需要10个字符'
  }

  Object.assign(errors, newErrors)
  return Object.keys(newErrors).length === 0
}

const handleSubmit = async () => {
  // Clear previous errors
  Object.keys(errors).forEach(key => delete errors[key])

  if (!validateForm()) {
    return
  }

  isSubmitting.value = true

  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 1500))

  // Save to store
  store.addMessage({
    name: form.name,
    email: form.email,
    phone: form.phone,
    subject: form.subject,
    content: form.content
  })

  // Reset form
  form.name = ''
  form.email = ''
  form.phone = ''
  form.subject = ''
  form.content = ''

  isSubmitting.value = false
  showSuccessModal.value = true
}
</script>
