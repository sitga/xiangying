<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'

const props = defineProps<{
  src: string
  alt: string
  class?: string
}>()

const isLoaded = ref(false)
const isInView = ref(false)
const imgRef = ref<HTMLImageElement | null>(null)

const loadImage = () => {
  if (!isInView.value) return
  
  const img = new Image()
  img.src = props.src
  img.onload = () => {
    isLoaded.value = true
  }
}

onMounted(() => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        isInView.value = true
        observer.disconnect()
      }
    })
  }, {
    rootMargin: '100px'
  })

  if (imgRef.value) {
    observer.observe(imgRef.value)
  }
})

watch(isInView, loadImage)
</script>

<template>
  <div ref="imgRef" class="relative overflow-hidden" :class="class">
    <div 
      v-if="!isLoaded"
      class="absolute inset-0 bg-brand-200 animate-pulse"
    ></div>
    <img 
      :src="isLoaded ? src : ''"
      :alt="alt"
      class="w-full h-full object-cover transition-opacity duration-500"
      :class="{ 'opacity-0': !isLoaded, 'opacity-100': isLoaded }"
    />
  </div>
</template>
