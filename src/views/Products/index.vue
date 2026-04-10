<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useWebsiteStore } from '@/stores/useWebsiteStore'
import LazyImage from '@/components/LazyImage.vue'
import FadeTransition from '@/components/FadeTransition.vue'

const store = useWebsiteStore()
const isLoaded = ref(false)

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
        <h1 class="text-4xl md:text-5xl font-bold text-white mb-4 animate-slide-up">产品中心</h1>
        <p class="text-white/70 text-lg max-w-2xl mx-auto animate-slide-up" style="animation-delay: 0.1s">
          多元化的产品矩阵，满足您的数字化需求
        </p>
      </div>
    </div>

    <section class="section-padding">
      <div class="container-custom">
        <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-12">
          <div class="flex flex-wrap gap-3">
            <button 
              v-for="cat in store.categories" 
              :key="cat.id"
              @click="store.setCategory(cat.id)"
              class="px-5 py-2.5 rounded-full font-medium transition-all duration-300"
              :class="[
                store.selectedCategory === cat.id 
                  ? 'bg-primary-600 text-white shadow-lg shadow-primary-600/30' 
                  : 'bg-brand-100 text-brand-600 hover:bg-brand-200'
              ]"
            >
              {{ cat.name }}
            </button>
          </div>
          <div class="relative">
            <input 
              v-model="store.searchKeyword"
              type="text"
              placeholder="搜索产品..."
              class="w-full md:w-80 pl-12 pr-4 py-3 border border-brand-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
            />
            <svg class="w-5 h-5 text-brand-400 absolute left-4 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        <FadeTransition>
          <div key="products">
            <div v-if="store.filteredProducts.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div 
                v-for="product in store.filteredProducts" 
                :key="product.id"
                class="bg-white rounded-2xl overflow-hidden shadow-lg card-hover group"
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
                  <p class="text-brand-500 mb-4">{{ product.description }}</p>
                  <div class="flex items-center justify-between">
                    <span class="text-2xl font-bold text-primary-600">¥{{ product.price }}</span>
                    <button class="btn-primary text-sm py-2 px-4">
                      咨询详情
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div v-else class="text-center py-20">
              <div class="text-6xl mb-4">🔍</div>
              <p class="text-xl text-brand-500">未找到符合条件的产品</p>
            </div>
          </div>
        </FadeTransition>
      </div>
    </section>

    <section class="py-20 bg-gradient-to-r from-primary-600 to-primary-800">
      <div class="container-custom text-center">
        <h2 class="text-3xl md:text-4xl font-bold text-white mb-6">
          需要定制化解决方案？
        </h2>
        <p class="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
          我们的专业团队将根据您的具体需求，为您量身定制最适合的方案
        </p>
        <button class="bg-white text-primary-600 px-8 py-4 rounded-lg font-bold hover:bg-brand-100 transition-all transform hover:scale-105">
          联系我们获取方案
        </button>
      </div>
    </section>
  </div>
</template>
