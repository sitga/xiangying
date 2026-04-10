<template>
  <section class="relative min-h-screen flex items-center justify-center overflow-hidden">
    <!-- Background Image -->
    <div class="absolute inset-0">
      <img
        src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&h=1080&fit=crop"
        alt="Hero Background"
        class="w-full h-full object-cover"
      />
      <div class="absolute inset-0 bg-gradient-to-r from-gray-900/90 to-gray-900/50"></div>
    </div>

    <!-- Content -->
    <div class="relative z-10 container-custom text-center md:text-left">
      <div class="max-w-3xl animate-fade-in">
        <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
          引领数字化未来
          <span class="block text-primary-400">驱动业务创新</span>
        </h1>
        <p class="text-lg md:text-xl text-gray-300 mb-8 leading-relaxed">
          我们致力于为企业提供全方位的数字化转型解决方案，从云计算到人工智能，助力您的企业在数字时代保持领先地位。
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
          <router-link to="/products" class="btn-primary text-lg px-8 py-4">
            了解产品
            <svg class="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </router-link>
          <router-link to="/contact" class="btn-secondary text-lg px-8 py-4">
            联系我们
          </router-link>
        </div>
      </div>
    </div>

    <!-- Scroll Indicator -->
    <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
      <svg class="w-6 h-6 text-white/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
      </svg>
    </div>
  </section>
</template>

<script setup lang="ts">
</script>
