<template>
  <div>
    <!-- Hero Section -->
    <HeroSection />
    
    <!-- Features Section -->
    <FeaturesSection />
    
    <!-- Products Preview -->
    <ProductsPreview />
    
    <!-- News Preview -->
    <NewsPreview />
    
    <!-- CTA Section -->
    <CTASection />
  </div>
</template>

<script setup lang="ts">
import HeroSection from '@/components/HeroSection.vue'
import FeaturesSection from '@/components/FeaturesSection.vue'
import ProductsPreview from '@/components/ProductsPreview.vue'
import NewsPreview from '@/components/NewsPreview.vue'
import CTASection from '@/components/CTASection.vue'
</script>
