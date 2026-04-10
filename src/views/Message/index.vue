<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import type { MessageForm, FormErrors } from '@/types'

const isLoaded = ref(false)
const isSubmitting = ref(false)
const showSuccess = ref(false)

const form = reactive<MessageForm>({
  name: '',
  phone: '',
  email: '',
  company: '',
  subject: '',
  content: ''
})

const errors = reactive<FormErrors>({})

const validateForm = (): boolean => {
  let isValid = true
  Object.keys(errors).forEach(key => {
    errors[key as keyof FormErrors] = undefined
  })

  if (!form.name.trim()) {
    errors.name = '请输入您的姓名'
    isValid = false
  } else if (form.name.length < 2) {
    errors.name = '姓名至少2个字符'
    isValid = false
  }

  if (!form.phone.trim()) {
    errors.phone = '请输入您的电话'
    isValid = false
  } else if (!/^1[3-9]\d{9}$/.test(form.phone)) {
    errors.phone = '请输入有效的手机号码'
    isValid = false
  }

  if (!form.email.trim()) {
    errors.email = '请输入您的邮箱'
    isValid = false
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = '请输入有效的邮箱地址'
    isValid = false
  }

  if (!form.subject.trim()) {
    errors.subject = '请输入留言主题'
    isValid = false
  }

  if (!form.content.trim()) {
    errors.content = '请输入留言内容'
    isValid = false
  } else if (form.content.length < 10) {
    errors.content = '留言内容至少10个字符'
    isValid = false
  }

  return isValid
}

const handleSubmit = async () => {
  if (!validateForm()) return

  isSubmitting.value = true

  await new Promise(resolve => setTimeout(resolve, 1500))

  isSubmitting.value = false
  showSuccess.value = true

  Object.keys(form).forEach(key => {
    form[key as keyof MessageForm] = ''
  })

  setTimeout(() => {
    showSuccess.value = false
  }, 5000)
}

onMounted(() => {
  setTimeout(() => {
    isLoaded.value = true
  }, 100)
})
</script>

<template>
  <div class="fade-enter-active" :class="{ 'opacity-100': isLoaded, 'opacity-0': !isLoaded }">
    <div class="relative h-80 md:h-96 bg-gradient-to-r from-brand-900 to-brand-700 flex items-center">
      <div class="container-custom text-center">
        <h1 class="text-4xl md:text-5xl font-bold text-white mb-4 animate-slide-up">在线留言</h1>
        <p class="text-white/70 text-lg max-w-2xl mx-auto animate-slide-up" style="animation-delay: 0.1s">
          您的每一条建议都是我们进步的动力
        </p>
      </div>
    </div>

    <section class="section-padding">
      <div class="container-custom">
        <div class="max-w-4xl mx-auto">
          <div class="bg-white rounded-3xl shadow-2xl overflow-hidden">
            <div class="grid grid-cols-1 lg:grid-cols-5">
              <div class="lg:col-span-2 bg-gradient-to-br from-primary-600 to-primary-800 p-8 lg:p-12 text-white">
                <h2 class="text-2xl font-bold mb-8">温馨提示</h2>
                <div class="space-y-6">
                  <div class="flex items-start space-x-4">
                    <div class="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <h3 class="font-bold mb-1">快速响应</h3>
                      <p class="text-white/70 text-sm">我们将在24小时内回复您的留言</p>
                    </div>
                  </div>
                  <div class="flex items-start space-x-4">
                    <div class="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    </div>
                    <div>
                      <h3 class="font-bold mb-1">信息安全</h3>
                      <p class="text-white/70 text-sm">您的个人信息将被严格保密</p>
                    </div>
                  </div>
                  <div class="flex items-start space-x-4">
                    <div class="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                      </svg>
                    </div>
                    <div>
                      <h3 class="font-bold mb-1">专业服务</h3>
                      <p class="text-white/70 text-sm">资深顾问一对一为您解答问题</p>
                    </div>
                  </div>
                </div>

                <div class="mt-12 pt-8 border-t border-white/20">
                  <h3 class="font-bold mb-4">其他联系方式</h3>
                  <p class="text-white/70 text-sm mb-2">📞 400-888-8888</p>
                  <p class="text-white/70 text-sm mb-2">📧 contact@brand.com</p>
                  <p class="text-white/70 text-sm">📍 北京市海淀区中关村科技园</p>
                </div>
              </div>

              <div class="lg:col-span-3 p-8 lg:p-12">
                <div v-if="showSuccess" class="mb-8 p-6 bg-green-50 border border-green-200 rounded-xl text-center animate-scale-in">
                  <div class="text-5xl mb-4">✅</div>
                  <h3 class="text-xl font-bold text-green-700 mb-2">留言提交成功！</h3>
                  <p class="text-green-600">感谢您的留言，我们将尽快与您联系。</p>
                </div>

                <h2 class="text-2xl font-bold mb-8">填写留言信息</h2>

                <form @submit.prevent="handleSubmit" class="space-y-6">
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label class="block text-sm font-medium text-brand-700 mb-2">姓名 <span class="text-red-500">*</span></label>
                      <input 
                        v-model="form.name"
                        type="text"
                        placeholder="请输入您的姓名"
                        class="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                        :class="errors.name ? 'border-red-500' : 'border-brand-200'"
                      />
                      <p v-if="errors.name" class="text-red-500 text-sm mt-1">{{ errors.name }}</p>
                    </div>
                    <div>
                      <label class="block text-sm font-medium text-brand-700 mb-2">电话 <span class="text-red-500">*</span></label>
                      <input 
                        v-model="form.phone"
                        type="tel"
                        placeholder="请输入您的电话"
                        class="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                        :class="errors.phone ? 'border-red-500' : 'border-brand-200'"
                      />
                      <p v-if="errors.phone" class="text-red-500 text-sm mt-1">{{ errors.phone }}</p>
                    </div>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label class="block text-sm font-medium text-brand-700 mb-2">邮箱 <span class="text-red-500">*</span></label>
                      <input 
                        v-model="form.email"
                        type="email"
                        placeholder="请输入您的邮箱"
                        class="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                        :class="errors.email ? 'border-red-500' : 'border-brand-200'"
                      />
                      <p v-if="errors.email" class="text-red-500 text-sm mt-1">{{ errors.email }}</p>
                    </div>
                    <div>
                      <label class="block text-sm font-medium text-brand-700 mb-2">公司名称</label>
                      <input 
                        v-model="form.company"
                        type="text"
                        placeholder="请输入公司名称（选填）"
                        class="w-full px-4 py-3 border border-brand-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label class="block text-sm font-medium text-brand-700 mb-2">留言主题 <span class="text-red-500">*</span></label>
                    <input 
                      v-model="form.subject"
                      type="text"
                      placeholder="请输入留言主题"
                      class="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                      :class="errors.subject ? 'border-red-500' : 'border-brand-200'"
                    />
                    <p v-if="errors.subject" class="text-red-500 text-sm mt-1">{{ errors.subject }}</p>
                  </div>

                  <div>
                    <label class="block text-sm font-medium text-brand-700 mb-2">留言内容 <span class="text-red-500">*</span></label>
                    <textarea 
                      v-model="form.content"
                      rows="5"
                      placeholder="请详细描述您的需求或问题..."
                      class="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all resize-none"
                      :class="errors.content ? 'border-red-500' : 'border-brand-200'"
                    ></textarea>
                    <p v-if="errors.content" class="text-red-500 text-sm mt-1">{{ errors.content }}</p>
                  </div>

                  <button 
                    type="submit"
                    :disabled="isSubmitting"
                    class="w-full btn-primary py-4 text-lg font-medium disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center"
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
        </div>
      </div>
    </section>
  </div>
</template>
