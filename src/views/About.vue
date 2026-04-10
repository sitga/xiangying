<template>
  <div>
    <!-- Page Header -->
    <div class="bg-gray-900 py-20 md:py-32">
      <div class="container-custom text-center">
        <h1 class="text-4xl md:text-5xl font-bold text-white mb-4">公司简介</h1>
        <p class="text-xl text-gray-400">了解创新科技的发展历程与企业文化</p>
      </div>
    </div>

    <!-- About Content -->
    <section class="py-20 md:py-32">
      <div class="container-custom">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 class="text-3xl font-bold text-gray-900 mb-6">关于创新科技</h2>
            <p class="text-gray-600 leading-relaxed mb-6">
              创新科技有限公司成立于2010年，是一家专注于企业数字化转型的高新技术企业。我们致力于为客户提供全方位的数字化解决方案，帮助企业提升运营效率、降低运营成本、增强市场竞争力。
            </p>
            <p class="text-gray-600 leading-relaxed mb-6">
              经过十余年的发展，我们已服务超过5000家企业客户，涵盖金融、制造、零售、医疗等多个行业领域。我们的团队由来自国内外顶尖科技企业的专业人才组成，拥有丰富的行业经验和技术实力。
            </p>
            <p class="text-gray-600 leading-relaxed">
              未来，我们将继续秉承"创新驱动、科技赋能"的理念，不断探索前沿技术，为客户创造更大价值。
            </p>
          </div>
          <div class="relative">
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop"
              alt="Company Team"
              class="rounded-2xl shadow-2xl"
            />
            <div class="absolute -bottom-6 -left-6 bg-primary-600 text-white p-6 rounded-xl">
              <div class="text-4xl font-bold">10+</div>
              <div class="text-sm">年行业经验</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Stats Section -->
    <section class="py-20 bg-primary-600">
      <div class="container-custom">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div v-for="stat in stats" :key="stat.label" class="text-white">
            <div class="text-4xl md:text-5xl font-bold mb-2">{{ stat.value }}</div>
            <div class="text-primary-100">{{ stat.label }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Values Section -->
    <section class="py-20 md:py-32 bg-gray-50">
      <div class="container-custom">
        <div class="text-center mb-16">
          <h2 class="section-title">企业价值观</h2>
          <p class="section-subtitle">指引我们前行的核心理念</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div
            v-for="value in values"
            :key="value.title"
            class="bg-white rounded-xl p-8 text-center shadow-sm hover:shadow-lg transition-shadow"
          >
            <div class="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <component :is="value.icon" class="w-8 h-8 text-primary-600" />
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-3">{{ value.title }}</h3>
            <p class="text-gray-600">{{ value.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Team Section -->
    <section class="py-20 md:py-32">
      <div class="container-custom">
        <div class="text-center mb-16">
          <h2 class="section-title">核心团队</h2>
          <p class="section-subtitle">由行业专家组成的领导团队</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div
            v-for="member in team"
            :key="member.name"
            class="text-center"
          >
            <div class="relative mb-4 overflow-hidden rounded-xl">
              <img
                :src="member.image"
                :alt="member.name"
                class="w-full h-64 object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <h3 class="text-lg font-semibold text-gray-900">{{ member.name }}</h3>
            <p class="text-primary-600 text-sm mb-2">{{ member.position }}</p>
            <p class="text-gray-500 text-sm">{{ member.description }}</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { h } from 'vue'

const LightBulbIcon = () => h('svg', { class: 'w-8 h-8', fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24' }, [
  h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z' })
])

const HeartIcon = () => h('svg', { class: 'w-8 h-8', fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24' }, [
  h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z' })
])

const UsersIcon = () => h('svg', { class: 'w-8 h-8', fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24' }, [
  h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z' })
])

const stats = [
  { value: '5000+', label: '服务企业' },
  { value: '200+', label: '技术专家' },
  { value: '50+', label: '核心专利' },
  { value: '99%', label: '客户满意度' },
]

const values = [
  {
    icon: LightBulbIcon,
    title: '创新驱动',
    description: '持续探索前沿技术，推动行业创新发展'
  },
  {
    icon: HeartIcon,
    title: '客户至上',
    description: '以客户需求为中心，提供优质服务体验'
  },
  {
    icon: UsersIcon,
    title: '团队协作',
    description: '凝聚团队力量，共创卓越成就'
  }
]

const team = [
  {
    name: '张明',
    position: '创始人 & CEO',
    description: '20年科技行业经验，前硅谷科技公司高管',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=400&fit=crop'
  },
  {
    name: '李华',
    position: '技术总监',
    description: '云计算与AI领域专家，多项技术专利持有者',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop'
  },
  {
    name: '王芳',
    position: '产品总监',
    description: '10年产品管理经验，专注企业级产品设计',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=400&fit=crop'
  },
  {
    name: '陈伟',
    position: '运营总监',
    description: '资深运营专家，擅长企业市场拓展',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=400&fit=crop'
  }
]
</script>
