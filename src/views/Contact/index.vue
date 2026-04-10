<script setup lang="ts">
import { ref, onMounted } from 'vue'

const isLoaded = ref(false)

const contactInfo = {
  phone: '400-888-8888',
  hotline: '010-88888888',
  email: 'contact@brand.com',
  address: '北京市海淀区中关村科技园区88号',
  workTime: '周一至周五 9:00 - 18:00',
  fax: '010-88888889'
}

const branches = [
  { city: '北京总部', address: '北京市海淀区中关村科技园区88号', phone: '010-88888888' },
  { city: '上海分公司', address: '上海市浦东新区陆家嘴金融中心', phone: '021-66666666' },
  { city: '深圳分公司', address: '深圳市南山区科技园', phone: '0755-99999999' },
  { city: '成都分公司', address: '成都市高新区天府大道', phone: '028-77777777' }
]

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
        <h1 class="text-4xl md:text-5xl font-bold text-white mb-4 animate-slide-up">联系我们</h1>
        <p class="text-white/70 text-lg max-w-2xl mx-auto animate-slide-up" style="animation-delay: 0.1s">
          我们期待与您的每一次沟通
        </p>
      </div>
    </div>

    <section class="section-padding">
      <div class="container-custom">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h2 class="text-3xl font-bold mb-8">联系方式</h2>
            <div class="space-y-6">
              <div class="flex items-start space-x-4 p-6 bg-brand-50 rounded-2xl card-hover">
                <div class="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg class="w-7 h-7 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h3 class="font-bold text-lg mb-1">电话咨询</h3>
                  <p class="text-brand-500">全国服务热线：{{ contactInfo.phone }}</p>
                  <p class="text-brand-500">总机：{{ contactInfo.hotline }}</p>
                  <p class="text-brand-500">传真：{{ contactInfo.fax }}</p>
                </div>
              </div>

              <div class="flex items-start space-x-4 p-6 bg-brand-50 rounded-2xl card-hover">
                <div class="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg class="w-7 h-7 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h3 class="font-bold text-lg mb-1">电子邮件</h3>
                  <p class="text-brand-500">{{ contactInfo.email }}</p>
                  <p class="text-brand-500 text-sm mt-1">我们会在24小时内回复您的邮件</p>
                </div>
              </div>

              <div class="flex items-start space-x-4 p-6 bg-brand-50 rounded-2xl card-hover">
                <div class="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg class="w-7 h-7 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 class="font-bold text-lg mb-1">工作时间</h3>
                  <p class="text-brand-500">{{ contactInfo.workTime }}</p>
                  <p class="text-brand-500 text-sm mt-1">周末及法定节假日休息</p>
                </div>
              </div>

              <div class="flex items-start space-x-4 p-6 bg-brand-50 rounded-2xl card-hover">
                <div class="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg class="w-7 h-7 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h3 class="font-bold text-lg mb-1">公司地址</h3>
                  <p class="text-brand-500">{{ contactInfo.address }}</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h2 class="text-3xl font-bold mb-8">公司位置</h2>
            <div class="rounded-2xl overflow-hidden shadow-lg h-80 bg-brand-100 relative">
              <img 
                src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20city%20map%20navigation%20gps%20location%20pin%20beijing%20zhongguancun&image_size=landscape_4_3"
                alt="公司位置地图"
                class="w-full h-full object-cover"
              />
              <div class="absolute inset-0 flex items-center justify-center">
                <div class="bg-white/95 backdrop-blur-sm p-6 rounded-2xl shadow-xl text-center">
                  <div class="w-12 h-12 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-3 animate-bounce">
                    <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    </svg>
                  </div>
                  <p class="font-bold text-brand-800">BRAND 总部大厦</p>
                  <p class="text-sm text-brand-500 mt-1">{{ contactInfo.address }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section-padding bg-brand-50">
      <div class="container-custom">
        <h2 class="section-title">全国分支机构</h2>
        <p class="section-subtitle">服务网络覆盖全国，为您提供本地化支持</p>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div 
            v-for="branch in branches" 
            :key="branch.city"
            class="bg-white p-6 rounded-2xl shadow-lg card-hover text-center"
          >
            <div class="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <h3 class="text-xl font-bold mb-2">{{ branch.city }}</h3>
            <p class="text-brand-500 text-sm mb-2">{{ branch.address }}</p>
            <p class="text-primary-600 font-medium">{{ branch.phone }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="py-20 bg-gradient-to-r from-primary-600 to-primary-800">
      <div class="container-custom text-center">
        <h2 class="text-3xl md:text-4xl font-bold text-white mb-6">
          还有疑问？立即在线留言
        </h2>
        <p class="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
          我们的专业顾问将在第一时间为您提供解答
        </p>
        <button 
          @click="$router.push('/message')"
          class="bg-white text-primary-600 px-8 py-4 rounded-lg font-bold hover:bg-brand-100 transition-all transform hover:scale-105"
        >
          立即留言
        </button>
      </div>
    </section>
  </div>
</template>
