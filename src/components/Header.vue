<template>
  <header 
    :class="[
      'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
      isScrolled ? 'bg-white shadow-lg' : 'bg-transparent'
    ]"
  >
    <div class="container-custom">
      <div class="flex items-center justify-between h-16 md:h-20">
        <!-- Logo -->
        <router-link to="/" class="flex items-center space-x-2">
          <div class="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
            <span class="text-white font-bold text-xl">C</span>
          </div>
          <span :class="[
            'font-bold text-xl transition-colors duration-300',
            isScrolled ? 'text-gray-900' : 'text-white'
          ]">
            创新科技
          </span>
        </router-link>

        <!-- Desktop Navigation -->
        <nav class="hidden md:flex items-center space-x-8">
          <router-link
            v-for="item in navItems"
            :key="item.path"
            :to="item.path"
            :class="[
              'text-sm font-medium transition-colors duration-200 hover:text-primary-500',
              isScrolled ? 'text-gray-700' : 'text-white/90'
            ]"
            :active-class="isScrolled ? 'text-primary-600' : 'text-white'"
          >
            {{ item.name }}
          </router-link>
        </nav>

        <!-- CTA Button -->
        <div class="hidden md:block">
          <router-link
            to="/message"
            :class="[
              'px-5 py-2 rounded-full text-sm font-medium transition-all duration-200',
              isScrolled 
                ? 'bg-primary-600 text-white hover:bg-primary-700' 
                : 'bg-white text-primary-600 hover:bg-white/90'
            ]"
          >
            在线咨询
          </router-link>
        </div>

        <!-- Mobile Menu Button -->
        <button
          @click="isMobileMenuOpen = !isMobileMenuOpen"
          class="md:hidden p-2 rounded-md"
          :class="isScrolled ? 'text-gray-700' : 'text-white'"
        >
          <svg
            v-if="!isMobileMenuOpen"
            class="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <svg
            v-else
            class="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>

    <!-- Mobile Menu -->
    <transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="transform -translate-y-2 opacity-0"
      enter-to-class="transform translate-y-0 opacity-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="transform translate-y-0 opacity-100"
      leave-to-class="transform -translate-y-2 opacity-0"
    >
      <div
        v-if="isMobileMenuOpen"
        class="md:hidden bg-white border-t shadow-lg"
      >
        <nav class="container-custom py-4 space-y-2">
          <router-link
            v-for="item in navItems"
            :key="item.path"
            :to="item.path"
            @click="isMobileMenuOpen = false"
            class="block px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-primary-600 rounded-md transition-colors"
            active-class="bg-primary-50 text-primary-600"
          >
            {{ item.name }}
          </router-link>
          <router-link
            to="/message"
            @click="isMobileMenuOpen = false"
            class="block px-4 py-3 mt-4 text-center bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors"
          >
            在线咨询
          </router-link>
        </nav>
      </div>
    </transition>
  </header>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const isScrolled = ref(false)
const isMobileMenuOpen = ref(false)

const navItems = [
  { name: '首页', path: '/' },
  { name: '公司简介', path: '/about' },
  { name: '产品中心', path: '/products' },
  { name: '新闻资讯', path: '/news' },
  { name: '联系我们', path: '/contact' },
  { name: '在线留言', path: '/message' },
]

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
