<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useWebsiteStore } from '@/stores/useWebsiteStore'
import Carousel from '@/components/Carousel.vue'
import LazyImage from '@/components/LazyImage.vue'

const store = useWebsiteStore()
const router = useRouter()

const isLoaded = ref(false)

const banners = [
  {
    url: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20corporate%20office%20building%20sunset%20professional%20business%20architecture&image_size=landscape_16_9',
    title: '引领数字化转型 共创智能未来',
    subtitle: '专业的企业级解决方案，助力您的业务实现跨越式发展'
  },
  {
    url: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=technology%20innovation%20digital%20transformation%20abstract%20blue%20background%20future&image_size=landscape_16_9',
    title: '科技创新 驱动发展',
    subtitle: '持续投入研发，为您提供最前沿的技术产品与服务'
  },
  {
    url: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=global%20business%20network%20connection%20world%20map%20digital%20partnership&image_size=landscape_16_9',
    title: '全球化服务 本地化支持',
    subtitle: '覆盖全国的服务网络，7x24小时专业技术支持'
  }
]

const stats = [
  { value: '200+', label: '专业员工' },
  { value: '500+', label: '服务客户' },
  { value: '15年', label: '行业经验' },
  { value: '99.9%', label: '客户满意度' }
]

const features = [
  { icon: '🚀', title: '高效交付', description: '敏捷开发流程，确保项目按时高质量交付' },
  { icon: '🔒', title: '安全可靠', description: '银行级安全标准，全方位保障数据安全' },
  { icon: '💡', title: '创新驱动', description: '持续技术创新，保持行业领先地位' },
  { icon: '🎯', title: '客户至上', description: '以客户为中心，提供专属定制化服务' }
]

onMounted(() => {
  setTimeout(() => {
    isLoaded.value = true
  }, 100)
})
</script>

<template>
  <div class="fade-enter-active" :class="{ 'opacity-100': isLoaded, 'opacity-0': !isLoaded }">
    <Carousel :images="banners" :auto-play="true" :interval="5000" />

    <section class="section-padding bg-gradient-to-b from-primary-50 to-white">
      <div class="container-custom">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div 
            v-for="(stat, index) in stats" 
            :key="index"
            class="text-center animate-slide-up"
            :style="{ animationDelay: `${index * 0.1}s` }"
          >
            <div class="text-4xl md:text-5xl font-bold text-primary-600 mb-2">
              {{ stat.value }}
            </div>
            <div class="text-brand-600 font-medium">
              {{ stat.label }}
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section-padding">
      <div class="container-custom">
        <h2 class="section-title">我们的优势</h2>
        <p class="section-subtitle">
          凭借多年的行业经验与技术积累，为客户提供卓越的产品与服务
        </p>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div 
            v-for="(feature, index) in features" 
            :key="index"
            class="bg-white p-8 rounded-2xl shadow-lg card-hover text-center"
          >
            <div class="text-5xl mb-6">{{ feature.icon }}</div>
            <h3 class="text-xl font-bold mb-4">{{ feature.title }}</h3>
            <p class="text-brand-500">{{ feature.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section-padding bg-brand-50">
      <div class="container-custom">
        <h2 class="section-title">核心产品</h2>
        <p class="section-subtitle">
          多元化的产品矩阵，满足不同行业客户的数字化需求
        </p>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div 
            v-for="(product, index) in store.products.slice(0, 3)" 
            :key="product.id"
            class="bg-white rounded-2xl overflow-hidden card-hover group"
          >
            <div class="relative overflow-hidden h-56">
              <LazyImage 
                :src="product.image" 
                :alt="product.name"
                class="w-full h-full transform group-hover:scale-110 transition-transform duration-500"
              />
              <div class="absolute top-4 left-4 flex gap-2">
                <span 
                  v-for="tag in product.tags" 
                  :key="tag"
                  class="px-3 py-1 bg-primary-600 text-white text-sm rounded-full"
                >
                  {{ tag }}
                </span>
              </div>
            </div>
            <div class="p-6">
              <h3 class="text-xl font-bold mb-3">{{ product.name }}</h3>
              <p class="text-brand-500 mb-4 line-clamp-2">{{ product.description }}</p>
              <div class="flex items-center justify-between">
                <span class="text-2xl font-bold text-primary-600">¥{{ product.price }}</span>
                <button 
                  @click="router.push('/products')"
                  class="text-primary-600 font-medium hover:underline"
                >
                  了解详情 →
                </button>
              </div>
            </div>
          </div>
        </div>
        <div class="text-center mt-12">
          <button 
            @click="router.push('/products')"
            class="btn-secondary"
          >
            查看全部产品
          </button>
        </div>
      </div>
    </section>

    <section class="section-padding">
      <div class="container-custom">
        <h2 class="section-title">新闻资讯</h2>
        <p class="section-subtitle">
          了解公司最新动态与行业前沿资讯
        </p>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div 
            v-for="(news, index) in store.news.slice(0, 3)" 
            :key="news.id"
            class="bg-white rounded-2xl overflow-hidden card-hover group cursor-pointer"
            @click="router.push('/news')"
          >
            <div class="relative overflow-hidden h-48">
              <LazyImage 
                :src="news.image" 
                :alt="news.title"
                class="w-full h-full transform group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div class="p-6">
              <div class="flex items-center text-sm text-brand-500 mb-3">
                <span>{{ news.date }}</span>
                <span class="mx-2">•</span>
                <span>{{ news.views }} 阅读</span>
              </div>
              <h3 class="text-lg font-bold mb-3 line-clamp-2 group-hover:text-primary-600 transition-colors">
                {{ news.title }}
              </h3>
              <p class="text-brand-500 line-clamp-2">{{ news.summary }}</p>
            </div>
          </div>
        </div>
        <div class="text-center mt-12">
          <button 
            @click="router.push('/news')"
            class="btn-secondary"
          >
            查看全部新闻
          </button>
        </div>
      </div>
    </section>

    <section class="py-20 bg-gradient-to-r from-primary-600 to-primary-800">
      <div class="container-custom text-center">
        <h2 class="text-3xl md:text-4xl font-bold text-white mb-6">
          准备好开启数字化转型之旅了吗？
        </h2>
        <p class="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
          立即联系我们的专业顾问，获取免费的咨询服务和定制化解决方案
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            @click="router.push('/message')"
            class="bg-white text-primary-600 px-8 py-4 rounded-lg font-bold hover:bg-brand-100 transition-all transform hover:scale-105"
          >
            免费咨询
          </button>
          <button 
            @click="router.push('/contact')"
            class="border-2 border-white text-white px-8 py-4 rounded-lg font-bold hover:bg-white/10 transition-all"
          >
            联系方式
          </button>
        </div>
      </div>
    </section>
  </div>
</template>
