<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const props = defineProps<{
  images: { url: string; title: string; subtitle: string }[]
  autoPlay?: boolean
  interval?: number
}>()

const currentIndex = ref(0)
let timer: NodeJS.Timeout | null = null

const goToSlide = (index: number) => {
  currentIndex.value = index
}

const nextSlide = () => {
  currentIndex.value = (currentIndex.value + 1) % props.images.length
}

const prevSlide = () => {
  currentIndex.value = (currentIndex.value - 1 + props.images.length) % props.images.length
}

const startAutoPlay = () => {
  if (props.autoPlay !== false) {
    timer = setInterval(nextSlide, props.interval || 5000)
  }
}

const stopAutoPlay = () => {
  if (timer) {
    clearInterval(timer)
    timer = null
  }
}

onMounted(() => {
  startAutoPlay()
})

onUnmounted(() => {
  stopAutoPlay()
})
</script>

<template>
  <div 
    class="relative w-full overflow-hidden"
    @mouseenter="stopAutoPlay"
    @mouseleave="startAutoPlay"
  >
    <div 
      class="flex transition-transform duration-700 ease-in-out"
      :style="{ transform: `translateX(-${currentIndex * 100}%)` }"
    >
      <div 
        v-for="(image, index) in images" 
        :key="index"
        class="w-full flex-shrink-0 relative"
      >
        <div class="relative w-full aspect-[21/9] md:aspect-[3/1] min-h-[400px] md:min-h-[600px]">
          <img 
            :src="image.url" 
            :alt="image.title"
            class="w-full h-full object-cover"
          />
          <div class="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent flex items-center">
            <div class="container-custom">
              <div class="max-w-2xl animate-slide-up">
                <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                  {{ image.title }}
                </h1>
                <p class="text-xl md:text-2xl text-white/80 mb-8">
                  {{ image.subtitle }}
                </p>
                <div class="flex flex-wrap gap-4">
                  <button class="btn-primary text-lg px-8">
                    了解更多
                  </button>
                  <button class="btn-secondary border-white text-white hover:bg-white hover:text-brand-900 text-lg px-8">
                    联系我们
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <button 
      @click="prevSlide"
      class="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all"
    >
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
      </svg>
    </button>
    <button 
      @click="nextSlide"
      class="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all"
    >
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
      </svg>
    </button>

    <div class="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-3">
      <button 
        v-for="(_, index) in images" 
        :key="index"
        @click="goToSlide(index)"
        class="transition-all duration-300 rounded-full"
        :class="[
          index === currentIndex ? 'w-8 h-3 bg-white' : 'w-3 h-3 bg-white/50 hover:bg-white/80'
        ]"
      ></button>
    </div>
  </div>
</template>
