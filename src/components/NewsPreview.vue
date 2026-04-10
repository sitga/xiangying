<template>
  <section class="py-20 md:py-32 bg-gray-50">
    <div class="container-custom">
      <div class="text-center mb-16">
        <h2 class="section-title">新闻资讯</h2>
        <p class="section-subtitle">
          了解最新行业动态与公司发展
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <article
          v-for="news in store.news.slice(0, 3)"
          :key="news.id"
          class="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300"
        >
          <div class="relative h-48 overflow-hidden">
            <img
              :src="news.image"
              :alt="news.title"
              class="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div class="p-6">
            <div class="flex items-center gap-3 mb-3">
              <span class="px-2 py-1 bg-primary-100 text-primary-700 text-xs font-medium rounded">
                {{ news.category }}
              </span>
              <span class="text-gray-500 text-sm">{{ news.date }}</span>
            </div>
            <h3 class="text-lg font-semibold text-gray-900 mb-2 line-clamp-2 hover:text-primary-600 transition-colors">
              <router-link to="/news">{{ news.title }}</router-link>
            </h3>
            <p class="text-gray-600 text-sm line-clamp-2">{{ news.summary }}</p>
          </div>
        </article>
      </div>

      <div class="text-center mt-12">
        <router-link to="/news" class="btn-secondary">
          查看更多资讯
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
