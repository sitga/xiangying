<template>
  <header 
    class="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
    :class="isScrolled ? 'bg-white shadow-lg' : 'bg-transparent'"
  >
    <nav class="container-custom">
      <div class="flex items-center justify-between h-16 md:h-20">
        <router-link to="/" class="flex items-center space-x-2">
          <div class="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
            <span class="text-white font-bold text-xl">C</span>
          </div>
          <span 
            class="text-xl font-bold hidden sm:block"
            :class="isScrolled ? 'text-gray-900' : 'text-white'"
          >
            创新科技
          </span>
        </router-link>

        <div class="hidden md:flex items-center space-x-8">
          <router-link
            v-for="item in navItems"
            :key="item.path"
            :to="item.path"
            class="font-medium transition-colors duration-300 hover:text-primary-600"
            :class="[
              isActive(item.path) 
                ? 'text-primary-600' 
                : isScrolled ? 'text-gray-700' : 'text-white'
            ]"
          >
            {{ item.name }}
          </router-link>
        </div>

        <button
          @click="toggleMenu"
          class="md:hidden p-2 rounded-lg transition-colors"
          :class="isScrolled ? 'text-gray-700 hover:bg-gray-100' : 'text-white hover:bg-white/10'"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path 
              v-if="!isMenuOpen"
              stroke-linecap="round" 
              stroke-linejoin="round" 
              stroke-width="2" 
              d="M4 6h16M4 12h16M4 18h16"
            />
            <path 
              v-else
              stroke-linecap="round" 
              stroke-linejoin="round" 
              stroke-width="2" 
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>

      <transition name="slide-down">
        <div 
          v-if="isMenuOpen"
          class="md:hidden absolute top-full left-0 right-0 bg-white shadow-lg"
        >
          <div class="container-custom py-4 space-y-2">
            <router-link
              v-for="item in navItems"
              :key="item.path"
              :to="item.path"
              @click="closeMenu"
              class="block px-4 py-3 rounded-lg font-medium transition-colors"
              :class="isActive(item.path) 
                ? 'bg-primary-50 text-primary-600' 
                : 'text-gray-700 hover:bg-gray-50'"
            >
              {{ item.name }}
            </router-link>
          </div>
        </div>
      </transition>
    </nav>
  </header>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { useAppStore } from '@/stores/app'

const route = useRoute()
const appStore = useAppStore()

const isScrolled = ref(false)
const isMenuOpen = ref(false)

const navItems = [
  { name: '首页', path: '/' },
  { name: '公司简介', path: '/about' },
  { name: '产品中心', path: '/products' },
  { name: '新闻资讯', path: '/news' },
  { name: '联系我们', path: '/contact' },
  { name: '在线留言', path: '/message' }
]

const isActive = (path: string) => {
  return route.path === path
}

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
}

const closeMenu = () => {
  isMenuOpen.value = false
}

const handleScroll = () => {
  isScrolled.value = window.scrollY > 50
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
  handleScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
.slide-down-enter-active,
.slide-down-leave-active {
  transition: all 0.3s ease;
}

.slide-down-enter-from,
.slide-down-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
