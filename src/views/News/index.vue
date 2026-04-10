<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useWebsiteStore } from '@/stores/useWebsiteStore'
import LazyImage from '@/components/LazyImage.vue'
import FadeTransition from '@/components/FadeTransition.vue'

const store = useWebsiteStore()
const isLoaded = ref(false)
const currentPage = ref(1)
const pageSize = 6
const selectedCategory = ref('all')

const categories = [
  { id: 'all', name: '全部' },
  { id: 'company', name: '公司动态' },
  { id: 'product', name: '产品发布' },
  { id: 'tech', name: '技术前沿' },
  { id: 'service', name: '客户服务' }
]

const filteredNews = computed(() => {
  if (selectedCategory.value === 'all') {
    return store.news
  }
  return store.news.filter(n => n.category === selectedCategory.value)
})

const paginatedNews = computed(() => {
  const start = (currentPage.value - 1) * pageSize
  return filteredNews.value.slice(start, start + pageSize)
})

const totalPages = computed(() => Math.ceil(filteredNews.value.length / pageSize))

const changePage = (page: number) => {
  currentPage.value = page
  window.scrollTo({ top: 400, behavior: 'smooth' })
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
        <h1 class="text-4xl md:text-5xl font-bold text-white mb-4 animate-slide-up">新闻资讯</h1>
        <p class="text-white/70 text-lg max-w-2xl mx-auto animate-slide-up" style="animation-delay: 0.1s">
          了解公司最新动态与行业前沿资讯
        </p>
      </div>
    </div>

    <section class="section-padding">
      <div class="container-custom">
        <div class="flex flex-wrap justify-center gap-3 mb-12">
          <button 
            v-for="cat in categories" 
            :key="cat.id"
            @click="selectedCategory = cat.id; currentPage = 1"
            class="px-5 py-2.5 rounded-full font-medium transition-all duration-300"
            :class="[
              selectedCategory === cat.id 
                ? 'bg-primary-600 text-white shadow-lg shadow-primary-600/30' 
                : 'bg-brand-100 text-brand-600 hover:bg-brand-200'
            ]"
          >
            {{ cat.name }}
          </button>
        </div>

        <FadeTransition>
          <div :key="selectedCategory + '-' + currentPage" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div 
              v-for="news in paginatedNews" 
              :key="news.id"
              class="bg-white rounded-2xl overflow-hidden shadow-lg card-hover group cursor-pointer"
            >
              <div class="relative overflow-hidden h-48">
                <LazyImage 
                  :src="news.image" 
                  :alt="news.title"
                  class="w-full h-full transform group-hover:scale-110 transition-transform duration-500"
                />
                <div class="absolute top-4 left-4">
                  <span class="px-3 py-1 bg-white/90 backdrop-blur-sm text-primary-600 text-sm rounded-full font-medium">
                    {{ categories.find(c => c.id === news.category)?.name }}
                  </span>
                </div>
              </div>
              <div class="p-6">
                <div class="flex items-center text-sm text-brand-500 mb-3">
                  <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span>{{ news.date }}</span>
                  <span class="mx-2">•</span>
                  <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                  <span>{{ news.views }}</span>
                </div>
                <h3 class="text-lg font-bold mb-3 line-clamp-2 group-hover:text-primary-600 transition-colors">
                  {{ news.title }}
                </h3>
                <p class="text-brand-500 line-clamp-2 mb-4">{{ news.summary }}</p>
                <span class="text-primary-600 font-medium group-hover:underline">
                  阅读全文 →
                </span>
              </div>
            </div>
          </div>
        </FadeTransition>

        <div v-if="totalPages > 1" class="flex justify-center items-center space-x-2 mt-12">
          <button 
            @click="changePage(currentPage - 1)"
            :disabled="currentPage === 1"
            class="w-10 h-10 rounded-lg flex items-center justify-center transition-all"
            :class="currentPage === 1 ? 'bg-brand-100 text-brand-400 cursor-not-allowed' : 'bg-brand-100 text-brand-600 hover:bg-primary-600 hover:text-white'"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button 
            v-for="page in totalPages" 
            :key="page"
            @click="changePage(page)"
            class="w-10 h-10 rounded-lg flex items-center justify-center font-medium transition-all"
            :class="currentPage === page ? 'bg-primary-600 text-white' : 'bg-brand-100 text-brand-600 hover:bg-primary-600 hover:text-white'"
          >
            {{ page }}
          </button>
          <button 
            @click="changePage(currentPage + 1)"
            :disabled="currentPage === totalPages"
            class="w-10 h-10 rounded-lg flex items-center justify-center transition-all"
            :class="currentPage === totalPages ? 'bg-brand-100 text-brand-400 cursor-not-allowed' : 'bg-brand-100 text-brand-600 hover:bg-primary-600 hover:text-white'"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  </div>
</template>
