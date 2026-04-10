<template>
  <section class="py-20 md:py-32">
    <div class="container-custom">
      <div class="text-center mb-16">
        <h2 class="section-title">产品中心</h2>
        <p class="section-subtitle">
          全面的产品线，满足企业多样化需求
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div
          v-for="product in store.products.slice(0, 6)"
          :key="product.id"
          class="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group"
        >
          <div class="relative h-48 overflow-hidden">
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
            <p class="text-gray-600 text-sm mb-4 line-clamp-2">{{ product.description }}</p>
            <div class="flex items-center justify-between">
              <span class="text-primary-600 font-bold text-lg">{{ product.price }}</span>
              <router-link
                to="/products"
                class="text-primary-600 hover:text-primary-700 font-medium text-sm flex items-center"
              >
                了解详情
                <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                </svg>
              </router-link>
            </div>
          </div>
        </div>
      </div>

      <div class="text-center mt-12">
        <router-link to="/products" class="btn-primary">
          查看全部产品
          <svg class="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </router-link>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useMainStore } from '@/stores'

const store = useMainStore()
</script>
