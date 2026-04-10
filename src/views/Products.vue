<template>
  <div>
    <div class="relative h-[400px] bg-gradient-to-r from-primary-600 to-primary-800">
      <div class="absolute inset-0 bg-black/20"></div>
      <div class="container-custom relative h-full flex items-center">
        <div class="text-white">
          <h1 class="text-4xl md:text-5xl font-bold mb-4">产品中心</h1>
          <p class="text-xl text-primary-100">优质产品，满足您的各种需求</p>
        </div>
      </div>
    </div>

    <section class="py-16 md:py-24">
      <div class="container-custom">
        <div class="flex flex-col lg:flex-row gap-8">
          <div class="lg:w-64 flex-shrink-0">
            <div class="sticky top-24 space-y-6">
              <div>
                <h3 class="font-semibold mb-4 text-gray-900">产品分类</h3>
                <div class="space-y-2">
                  <button
                    v-for="category in categories"
                    :key="category"
                    @click="setCategory(category)"
                    class="w-full text-left px-4 py-2 rounded-lg transition-colors"
                    :class="selectedCategory === category 
                      ? 'bg-primary-600 text-white' 
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'"
                  >
                    {{ category }}
                  </button>
                </div>
              </div>

              <div>
                <h3 class="font-semibold mb-4 text-gray-900">搜索产品</h3>
                <div class="relative">
                  <input
                    v-model="searchInput"
                    type="text"
                    placeholder="输入关键词..."
                    class="input-field pl-10"
                    @input="handleSearch"
                  />
                  <svg class="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          <div class="flex-1">
            <div class="flex items-center justify-between mb-6">
              <p class="text-gray-600">
                共 <span class="font-semibold text-primary-600">{{ filteredProducts.length }}</span> 件产品
              </p>
              <div class="flex items-center space-x-2">
                <span class="text-gray-600 text-sm">排序：</span>
                <select 
                  v-model="sortBy"
                  class="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                >
                  <option value="default">默认</option>
                  <option value="price-asc">价格从低到高</option>
                  <option value="price-desc">价格从高到低</option>
                  <option value="name">名称</option>
                </select>
              </div>
            </div>

            <div v-if="loading" class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              <SkeletonCard v-for="i in 6" :key="i" />
            </div>

            <div v-else-if="sortedProducts.length === 0" class="text-center py-16">
              <svg class="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p class="text-gray-500 text-lg">暂无相关产品</p>
            </div>

            <div v-else class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              <ProductCard
                v-for="product in sortedProducts"
                :key="product.id"
                :image="product.image"
                :title="product.name"
                :description="product.description"
                :price="product.price"
                :badge="product.category"
              >
                <template #action>
                  <button class="text-primary-600 hover:text-primary-700 font-medium text-sm">
                    查看详情 →
                  </button>
                </template>
              </ProductCard>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import ProductCard from '@/components/ProductCard.vue'
import SkeletonCard from '@/components/SkeletonCard.vue'
import { useProductStore } from '@/stores/product'

const productStore = useProductStore()

const loading = ref(true)
const searchInput = ref('')
const sortBy = ref('default')

const categories = computed(() => productStore.categories)
const selectedCategory = computed(() => productStore.selectedCategory)
const filteredProducts = computed(() => productStore.filteredProducts)

const sortedProducts = computed(() => {
  const products = [...filteredProducts.value]
  
  switch (sortBy.value) {
    case 'price-asc':
      return products.sort((a, b) => a.price - b.price)
    case 'price-desc':
      return products.sort((a, b) => b.price - a.price)
    case 'name':
      return products.sort((a, b) => a.name.localeCompare(b.name, 'zh'))
    default:
      return products
  }
})

const setCategory = (category: string) => {
  productStore.setCategory(category)
}

const handleSearch = () => {
  productStore.setSearchQuery(searchInput.value)
}

onMounted(() => {
  setTimeout(() => {
    loading.value = false
  }, 600)
})
</script>
