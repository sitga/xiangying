<template>
  <section class="py-20 md:py-32 bg-gray-50">
    <div class="container-custom">
      <div class="text-center mb-16">
        <h2 class="section-title">为什么选择我们</h2>
        <p class="section-subtitle">
          多年行业经验积累，为数千家企业提供专业服务
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div
          v-for="(feature, index) in features"
          :key="index"
          class="bg-white rounded-xl p-8 shadow-sm hover:shadow-lg transition-shadow duration-300 group"
        >
          <div class="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary-600 transition-colors duration-300">
            <component
              :is="feature.icon"
              class="w-7 h-7 text-primary-600 group-hover:text-white transition-colors duration-300"
            />
          </div>
          <h3 class="text-xl font-semibold text-gray-900 mb-3">{{ feature.title }}</h3>
          <p class="text-gray-600 leading-relaxed">{{ feature.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { h } from 'vue'

const CloudIcon = () => h('svg', { 
  class: 'w-7 h-7', 
  fill: 'none', 
  stroke: 'currentColor', 
  viewBox: '0 0 24 24' 
}, [
  h('path', { 
    'stroke-linecap': 'round', 
    'stroke-linejoin': 'round', 
    'stroke-width': '2', 
    d: 'M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z' 
  })
])

const ShieldIcon = () => h('svg', { 
  class: 'w-7 h-7', 
  fill: 'none', 
  stroke: 'currentColor', 
  viewBox: '0 0 24 24' 
}, [
  h('path', { 
    'stroke-linecap': 'round', 
    'stroke-linejoin': 'round', 
    'stroke-width': '2', 
    d: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z' 
  })
])

const SupportIcon = () => h('svg', { 
  class: 'w-7 h-7', 
  fill: 'none', 
  stroke: 'currentColor', 
  viewBox: '0 0 24 24' 
}, [
  h('path', { 
    'stroke-linecap': 'round', 
    'stroke-linejoin': 'round', 
    'stroke-width': '2', 
    d: 'M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z' 
  })
])

const ChartIcon = () => h('svg', { 
  class: 'w-7 h-7', 
  fill: 'none', 
  stroke: 'currentColor', 
  viewBox: '0 0 24 24' 
}, [
  h('path', { 
    'stroke-linecap': 'round', 
    'stroke-linejoin': 'round', 
    'stroke-width': '2', 
    d: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' 
  })
])

const features = [
  {
    icon: CloudIcon,
    title: '云端架构',
    description: '基于云原生技术构建，支持弹性扩展，确保业务高可用性。'
  },
  {
    icon: ShieldIcon,
    title: '安全可靠',
    description: '企业级安全防护，多重加密机制，保障数据安全。'
  },
  {
    icon: SupportIcon,
    title: '专业支持',
    description: '7×24小时技术支持团队，快速响应，专业服务。'
  },
  {
    icon: ChartIcon,
    title: '数据驱动',
    description: '强大的数据分析能力，助力企业科学决策。'
  }
]
</script>
