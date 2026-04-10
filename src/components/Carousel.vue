<template>
  <div class="relative w-full h-[500px] md:h-[600px] lg:h-[700px] overflow-hidden">
    <div 
      v-for="(slide, index) in slides" 
      :key="index"
      class="absolute inset-0 transition-opacity duration-1000"
      :class="currentIndex === index ? 'opacity-100' : 'opacity-0'"
    >
      <img 
        :src="slide.image" 
        :alt="slide.title"
        class="w-full h-full object-cover"
      />
      <div class="absolute inset-0 bg-black/40"></div>
      <div class="absolute inset-0 flex items-center justify-center">
        <div class="text-center text-white px-4 max-w-4xl">
          <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 animate-fade-in">
            {{ slide.title }}
          </h1>
          <p class="text-lg md:text-xl lg:text-2xl mb-8 animate-slide-up">
            {{ slide.subtitle }}
          </p>
          <router-link 
            :to="slide.link"
            class="btn-primary inline-block"
          >
            {{ slide.buttonText }}
          </router-link>
        </div>
      </div>
    </div>

    <button 
      @click="prevSlide"
      class="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-custom rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
    >
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
      </svg>
    </button>

    <button 
      @click="nextSlide"
      class="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-custom rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
    >
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
      </svg>
    </button>

    <div class="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-2">
      <button
        v-for="(slide, index) in slides"
        :key="index"
        @click="goToSlide(index)"
        class="w-3 h-3 rounded-full transition-all duration-300"
        :class="currentIndex === index ? 'bg-white w-8' : 'bg-white/50'"
      ></button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

interface Slide {
  image: string
  title: string
  subtitle: string
  buttonText: string
  link: string
}

const slides: Slide[] = [
  {
    image: 'https://picsum.photos/1920/1080?random=20',
    title: '科技创新 智享未来',
    subtitle: '专注智能硬件研发，为用户提供优质产品和服务',
    buttonText: '了解更多',
    link: '/about'
  },
  {
    image: 'https://picsum.photos/1920/1080?random=21',
    title: '品质至上 追求卓越',
    subtitle: '严格的质量控制体系，确保每一件产品都值得信赖',
    buttonText: '查看产品',
    link: '/products'
  },
  {
    image: 'https://picsum.photos/1920/1080?random=22',
    title: '携手共进 合作共赢',
    subtitle: '期待与您建立长期稳定的合作关系',
    buttonText: '联系我们',
    link: '/contact'
  }
]

const currentIndex = ref(0)
let interval: number | null = null

const nextSlide = () => {
  currentIndex.value = (currentIndex.value + 1) % slides.length
}

const prevSlide = () => {
  currentIndex.value = (currentIndex.value - 1 + slides.length) % slides.length
}

const goToSlide = (index: number) => {
  currentIndex.value = index
}

const startAutoPlay = () => {
  interval = window.setInterval(nextSlide, 5000)
}

const stopAutoPlay = () => {
  if (interval) {
    clearInterval(interval)
    interval = null
  }
}

onMounted(() => {
  startAutoPlay()
})

onUnmounted(() => {
  stopAutoPlay()
})
</script>
