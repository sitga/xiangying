<script setup lang="ts">
defineProps<{
  type?: 'card' | 'text' | 'image' | 'banner'
  count?: number
}>()
</script>

<template>
  <div class="animate-pulse">
    <div v-if="type === 'card'" class="bg-white rounded-2xl overflow-hidden shadow-lg">
      <div class="h-48 bg-brand-200"></div>
      <div class="p-6 space-y-4">
        <div class="h-6 bg-brand-200 rounded w-3/4"></div>
        <div class="h-4 bg-brand-200 rounded w-full"></div>
        <div class="h-4 bg-brand-200 rounded w-5/6"></div>
        <div class="h-10 bg-brand-200 rounded-lg w-1/3"></div>
      </div>
    </div>

    <div v-else-if="type === 'image'" class="aspect-video bg-brand-200 rounded-xl"></div>

    <div v-else-if="type === 'banner'" class="relative w-full aspect-[21/9] md:aspect-[3/1] bg-brand-200 rounded-2xl overflow-hidden"></div>

    <div v-else class="space-y-3">
      <div v-for="i in count || 3" :key="i" class="h-4 bg-brand-200 rounded" :class="i === 3 ? 'w-2/3' : 'w-full'"></div>
    </div>
  </div>
</template>
