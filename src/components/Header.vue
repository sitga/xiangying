<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useWebsiteStore } from '@/stores/useWebsiteStore'

const store = useWebsiteStore()
const router = useRouter()
const route = useRoute()

const scrollY = ref(0)
const isScrolled = ref(false)

const handleScroll = () => {
  scrollY.value = window.scrollY
  isScrolled.value = scrollY.value > 50
}

const handleNavClick = (path: string) => {
  store.isMobileMenuOpen = false
  router.push(path)
}

const navItems = [
  { path: '/', name: '首页' },
  { path: '/about', name: '公司简介' },
  { path: '/products', name: '产品中心' },
  { path: '/news', name: '新闻资讯' },
  { path: '/contact', name: '联系我们' },
  { path: '/message', name: '在线留言' }
]

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <header 
    class="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
    :class="[
      isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg py-2' : 'bg-transparent py-4'
    ]"
  >
    <div class="container-custom">
      <div class="flex items-center justify-between">
        <a href="/" class="flex items-center space-x-2">
          <div class="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center">
            <span class="text-white font-bold text-xl">B</span>
          </div>
          <span class="text-xl font-bold" :class="isScrolled ? 'text-brand-800' : 'text-white'">
            BRAND
          </span>
        </a>

        <nav class="hidden lg:flex items-center space-x-8">
          <a 
            v-for="item in navItems" 
            :key="item.path"
            @click="handleNavClick(item.path)"
            class="cursor-pointer font-medium transition-all duration-300 hover:text-primary-600"
            :class="[
              route.path === item.path ? 'text-primary-600' : '',
              isScrolled ? 'text-brand-700' : 'text-white/90'
            ]"
          >
            {{ item.name }}
          </a>
        </nav>

        <div class="hidden lg:block">
          <button 
            @click="handleNavClick('/message')"
            class="btn-primary text-sm px-5 py-2.5"
            :class="[!isScrolled && 'bg-white text-primary-600 hover:bg-white/90']"
          >
            立即咨询
          </button>
        </div>

        <button 
          class="lg:hidden p-2 rounded-lg"
          :class="isScrolled ? 'text-brand-800' : 'text-white'"
          @click="store.toggleMobileMenu"
        >
          <svg v-if="!store.isMobileMenuOpen" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div 
        v-if="store.isMobileMenuOpen"
        class="lg:hidden mt-4 py-4 bg-white rounded-2xl shadow-xl animate-slide-down"
      >
        <nav class="flex flex-col space-y-2 px-4">
          <a 
            v-for="item in navItems" 
            :key="item.path"
            @click="handleNavClick(item.path)"
            class="cursor-pointer py-3 px-4 rounded-lg font-medium text-brand-700 hover:bg-primary-50 hover:text-primary-600 transition-all"
            :class="route.path === item.path ? 'bg-primary-50 text-primary-600' : ''"
          >
            {{ item.name }}
          </a>
        </nav>
      </div>
    </div>
  </header>
</template>
