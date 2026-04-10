<template>
  <div>
    <!-- Page Header -->
    <div class="bg-gray-900 py-20 md:py-32">
      <div class="container-custom text-center">
        <h1 class="text-4xl md:text-5xl font-bold text-white mb-4">产品中心</h1>
        <p class="text-xl text-gray-400">全面的产品线，满足企业多样化需求</p>
      </div>
    </div>

    <!-- Products Section -->
    <section class="py-20 md:py-32">
      <div class="container-custom">
        <!-- Search and Filter -->
        <div class="mb-12 space-y-6">
          <!-- Search -->
          <div class="max-w-xl mx-auto">
            <div class="relative">
              <input
                v-model="searchQuery"
                type="text"
                placeholder="搜索产品..."
                class="w-full px-6 py-4 pl-14 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                @input="handleSearch"
              />
              <svg class="absolute left-5 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>

          <!-- Category Filter -->
          <div class="flex flex-wrap justify-center gap-3">
            <button
              v-for="category in store.categories"
              :key="category"
              @click="selectCategory(category)"
              :class="[
                'px-6 py-2 rounded-full text-sm font-medium transition-all duration-200',
                selectedCategory === category
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              ]"
            >
              {{ category }}
            </button>
          </div>
        </div>

        <!-- Products Grid -->
        <div v-if="filteredProducts.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div
            v-for="product in filteredProducts"
            :key="product.id"
            class="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group"
          >
            <div class="relative h-56 overflow-hidden">
              <img
                :src="product.image"
                :alt="product.name"
                class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div class="absolute top-4 left-4">
                <span class="px-3 py-1 bg-primary-600 text-white text-xs font-medium rounded-full">
                  {{ product.category }}
                </span>
              </div>
            </div>
            <div class="p-6">
              <h3 class="text-xl font-semibold text-gray-900 mb-2">{{ product.name }}</h3>
              <p class="text-gray-600 mb-4">{{ product.description }}</p>
              <div class="flex items-center justify-between pt-4 border-t border-gray-100">
                <span class="text-2xl font-bold text-primary-600">{{ product.price }}</span>
                <button class="px-4 py-2 bg-primary-50 text-primary-600 rounded-lg hover:bg-primary-100 transition-colors font-medium text-sm">
                  了解详情
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Empty State -->
        <div v-else class="text-center py-16">
          <svg class="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
          </svg>
          <h3 class="text-lg font-medium text-gray-900 mb-2">未找到相关产品</h3>
          <p class="text-gray-500">请尝试其他搜索词或筛选条件</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useMainStore } from '@/stores'

const store = useMainStore()
const searchQuery = ref('')
const selectedCategory = ref('全部')

const filteredProducts = computed(() => {
  let result = store.products
  
  if (selectedCategory.value !== '全部') {
    result = result.filter(p => p.category === selectedCategory.value)
  }
  
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(p => 
      p.name.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query)
    )
  }
  
  return result
})

const handleSearch = () => {
  // 搜索逻辑已通过计算属性实现
}

const selectCategory = (category: string) => {
  selectedCategory.value = category
}

// 同步 store 中的筛选状态
watch(selectedCategory, (val) => {
  store.setSelectedCategory(val)
})

watch(searchQuery, (val) => {
  store.setSearchQuery(val)
})
</script>
