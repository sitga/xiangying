<template>
  <div class="card">
    <div class="relative overflow-hidden">
      <img 
        v-if="!imageError"
        :src="image" 
        :alt="title"
        class="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
        @error="handleImageError"
        loading="lazy"
      />
      <div 
        v-else 
        class="w-full h-48 bg-gray-200 flex items-center justify-center"
      >
        <svg class="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      </div>
      <div 
        v-if="badge"
        class="absolute top-4 right-4 bg-primary-600 text-white px-3 py-1 rounded-full text-sm font-medium"
      >
        {{ badge }}
      </div>
    </div>
    <div class="p-6">
      <h3 class="text-lg font-semibold mb-2 line-clamp-1">{{ title }}</h3>
      <p class="text-gray-600 text-sm mb-4 line-clamp-2">{{ description }}</p>
      <div class="flex items-center justify-between">
        <span v-if="price" class="text-primary-600 font-bold text-lg">
          ¥{{ price.toLocaleString() }}
        </span>
        <span v-if="date" class="text-gray-500 text-sm">{{ date }}</span>
        <slot name="action"></slot>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

interface Props {
  image: string
  title: string
  description: string
  price?: number
  date?: string
  badge?: string
}

defineProps<Props>()

const imageError = ref(false)

const handleImageError = () => {
  imageError.value = true
}
</script>

<style scoped>
.line-clamp-1 {
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
