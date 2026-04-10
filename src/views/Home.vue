<template>
  <div>
    <Carousel />

    <section class="py-16 md:py-24 bg-gray-50">
      <div class="container-custom">
        <h2 class="section-title">我们的优势</h2>
        <p class="section-subtitle">专业团队，优质服务，值得信赖</p>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div 
            v-for="(feature, index) in features" 
            :key="index"
            class="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
          >
            <div class="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <component :is="feature.icon" class="w-8 h-8 text-primary-600" />
            </div>
            <h3 class="text-xl font-semibold mb-2">{{ feature.title }}</h3>
            <p class="text-gray-600">{{ feature.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="py-16 md:py-24">
      <div class="container-custom">
        <h2 class="section-title">热门产品</h2>
        <p class="section-subtitle">精选优质产品，满足您的各种需求</p>
        
        <div v-if="loading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <SkeletonCard v-for="i in 4" :key="i" />
        </div>
        
        <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <ProductCard
            v-for="product in hotProducts"
            :key="product.id"
            :image="product.image"
            :title="product.name"
            :description="product.description"
            :price="product.price"
            :badge="product.category"
          >
            <template #action>
              <router-link 
                to="/products"
                class="text-primary-600 hover:text-primary-700 font-medium text-sm"
              >
                查看详情 →
              </router-link>
            </template>
          </ProductCard>
        </div>
        
        <div class="text-center mt-12">
          <router-link to="/products" class="btn-primary">
            查看全部产品
          </router-link>
        </div>
      </div>
    </section>

    <section class="py-16 md:py-24 bg-gray-50">
      <div class="container-custom">
        <h2 class="section-title">最新资讯</h2>
        <p class="section-subtitle">了解公司最新动态和行业资讯</p>
        
        <div v-if="loading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <SkeletonCard v-for="i in 3" :key="i" />
        </div>
        
        <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <NewsCard
            v-for="news in latestNews"
            :key="news.id"
            :image="news.image"
            :title="news.title"
            :summary="news.summary"
            :date="news.date"
            :category="news.category"
          />
        </div>
        
        <div class="text-center mt-12">
          <router-link to="/news" class="btn-secondary">
            查看全部资讯
          </router-link>
        </div>
      </div>
    </section>

    <section class="py-16 md:py-24 bg-primary-600 text-white">
      <div class="container-custom text-center">
        <h2 class="text-3xl md:text-4xl font-bold mb-6">
          准备好开始合作了吗？
        </h2>
        <p class="text-xl mb-8 text-primary-100 max-w-2xl mx-auto">
          我们期待与您携手，共创美好未来
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <router-link to="/contact" class="bg-white text-primary-600 px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors">
            联系我们
          </router-link>
          <router-link to="/message" class="border-2 border-white text-white px-8 py-3 rounded-lg font-medium hover:bg-white hover:text-primary-600 transition-colors">
            在线留言
          </router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed, h } from 'vue'
import Carousel from '@/components/Carousel.vue'
import ProductCard from '@/components/ProductCard.vue'
import NewsCard from '@/components/NewsCard.vue'
import SkeletonCard from '@/components/SkeletonCard.vue'
import { useProductStore } from '@/stores/product'
import { useNewsStore } from '@/stores/news'

const productStore = useProductStore()
const newsStore = useNewsStore()

const loading = ref(true)

const hotProducts = computed(() => productStore.products.slice(0, 4))
const latestNews = computed(() => newsStore.allNews.slice(0, 3))

const InnovationIcon = {
  render() {
    return h('svg', { 
      fill: 'none', 
      stroke: 'currentColor', 
      viewBox: '0 0 24 24' 
    }, [
      h('path', { 
        'stroke-linecap': 'round', 
        'stroke-linejoin': 'round', 
        'stroke-width': '2', 
        d: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z' 
      })
    ])
  }
}

const QualityIcon = {
  render() {
    return h('svg', { 
      fill: 'none', 
      stroke: 'currentColor', 
      viewBox: '0 0 24 24' 
    }, [
      h('path', { 
        'stroke-linecap': 'round', 
        'stroke-linejoin': 'round', 
        'stroke-width': '2', 
        d: 'M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z' 
      })
    ])
  }
}

const ServiceIcon = {
  render() {
    return h('svg', { 
      fill: 'none', 
      stroke: 'currentColor', 
      viewBox: '0 0 24 24' 
    }, [
      h('path', { 
        'stroke-linecap': 'round', 
        'stroke-linejoin': 'round', 
        'stroke-width': '2', 
        d: 'M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z' 
      })
    ])
  }
}

const TeamIcon = {
  render() {
    return h('svg', { 
      fill: 'none', 
      stroke: 'currentColor', 
      viewBox: '0 0 24 24' 
    }, [
      h('path', { 
        'stroke-linecap': 'round', 
        'stroke-linejoin': 'round', 
        'stroke-width': '2', 
        d: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z' 
      })
    ])
  }
}

const features = [
  {
    icon: InnovationIcon,
    title: '技术创新',
    description: '持续研发投入，引领行业技术发展'
  },
  {
    icon: QualityIcon,
    title: '品质保证',
    description: '严格质量控制，确保产品卓越品质'
  },
  {
    icon: ServiceIcon,
    title: '优质服务',
    description: '专业服务团队，提供全方位支持'
  },
  {
    icon: TeamIcon,
    title: '专业团队',
    description: '经验丰富团队，助力业务成功'
  }
]

onMounted(() => {
  setTimeout(() => {
    loading.value = false
  }, 800)
})
</script>
