<template>
  <div>
    <div class="relative h-[400px] bg-gradient-to-r from-primary-600 to-primary-800">
      <div class="absolute inset-0 bg-black/20"></div>
      <div class="container-custom relative h-full flex items-center">
        <div class="text-white">
          <h1 class="text-4xl md:text-5xl font-bold mb-4">新闻资讯</h1>
          <p class="text-xl text-primary-100">了解公司最新动态和行业资讯</p>
        </div>
      </div>
    </div>

    <section class="py-16 md:py-24">
      <div class="container-custom">
        <div class="flex flex-wrap gap-4 mb-8">
          <button
            v-for="cat in categories"
            :key="cat"
            @click="selectedCategory = cat"
            class="px-6 py-2 rounded-full font-medium transition-colors"
            :class="selectedCategory === cat 
              ? 'bg-primary-600 text-white' 
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'"
          >
            {{ cat }}
          </button>
        </div>

        <div v-if="loading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <SkeletonCard v-for="i in 6" :key="i" />
        </div>

        <div v-else>
          <div v-if="filteredNews.length === 0" class="text-center py-16">
            <svg class="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
            </svg>
            <p class="text-gray-500 text-lg">暂无相关资讯</p>
          </div>

          <div v-else>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              <NewsCard
                v-for="news in paginatedNews"
                :key="news.id"
                :image="news.image"
                :title="news.title"
                :summary="news.summary"
                :date="news.date"
                :category="news.category"
              />
            </div>

            <Pagination
              :current-page="currentPage"
              :total-pages="totalPages"
              @update:currentPage="handlePageChange"
            />
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import NewsCard from '@/components/NewsCard.vue'
import SkeletonCard from '@/components/SkeletonCard.vue'
import Pagination from '@/components/Pagination.vue'
import { useNewsStore } from '@/stores/news'

const newsStore = useNewsStore()

const loading = ref(true)
const selectedCategory = ref('全部')
const currentPage = ref(1)
const pageSize = ref(6)

const categories = ['全部', '公司动态', '产品发布', '技术动态']

const filteredNews = computed(() => {
  if (selectedCategory.value === '全部') {
    return newsStore.allNews
  }
  return newsStore.allNews.filter(n => n.category === selectedCategory.value)
})

const totalPages = computed(() => Math.ceil(filteredNews.value.length / pageSize.value))

const paginatedNews = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  const end = start + pageSize.value
  return filteredNews.value.slice(start, end)
})

const handlePageChange = (page: number) => {
  currentPage.value = page
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

watch(selectedCategory, () => {
  currentPage.value = 1
})

onMounted(() => {
  setTimeout(() => {
    loading.value = false
  }, 600)
})
</script>
