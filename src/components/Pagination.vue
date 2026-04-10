<template>
  <div class="flex items-center justify-center space-x-2">
    <button
      @click="goToPage(1)"
      :disabled="currentPage === 1"
      class="px-3 py-2 rounded-lg border transition-colors"
      :class="currentPage === 1 
        ? 'border-gray-200 text-gray-400 cursor-not-allowed' 
        : 'border-gray-300 text-gray-700 hover:bg-gray-50'"
    >
      首页
    </button>
    
    <button
      @click="goToPage(currentPage - 1)"
      :disabled="currentPage === 1"
      class="px-3 py-2 rounded-lg border transition-colors"
      :class="currentPage === 1 
        ? 'border-gray-200 text-gray-400 cursor-not-allowed' 
        : 'border-gray-300 text-gray-700 hover:bg-gray-50'"
    >
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
      </svg>
    </button>

    <div class="flex space-x-1">
      <button
        v-for="page in visiblePages"
        :key="page"
        @click="goToPage(page)"
        class="w-10 h-10 rounded-lg border transition-colors"
        :class="currentPage === page 
          ? 'bg-primary-600 text-white border-primary-600' 
          : 'border-gray-300 text-gray-700 hover:bg-gray-50'"
      >
        {{ page }}
      </button>
    </div>

    <button
      @click="goToPage(currentPage + 1)"
      :disabled="currentPage === totalPages"
      class="px-3 py-2 rounded-lg border transition-colors"
      :class="currentPage === totalPages 
        ? 'border-gray-200 text-gray-400 cursor-not-allowed' 
        : 'border-gray-300 text-gray-700 hover:bg-gray-50'"
    >
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
      </svg>
    </button>

    <button
      @click="goToPage(totalPages)"
      :disabled="currentPage === totalPages"
      class="px-3 py-2 rounded-lg border transition-colors"
      :class="currentPage === totalPages 
        ? 'border-gray-200 text-gray-400 cursor-not-allowed' 
        : 'border-gray-300 text-gray-700 hover:bg-gray-50'"
    >
      末页
    </button>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  currentPage: number
  totalPages: number
}

const props = defineProps<Props>()

const emit = defineEmits<{
  (e: 'update:currentPage', page: number): void
}>()

const visiblePages = computed(() => {
  const pages: number[] = []
  const start = Math.max(1, props.currentPage - 2)
  const end = Math.min(props.totalPages, props.currentPage + 2)
  
  for (let i = start; i <= end; i++) {
    pages.push(i)
  }
  
  return pages
})

const goToPage = (page: number) => {
  if (page >= 1 && page <= props.totalPages) {
    emit('update:currentPage', page)
  }
}
</script>
