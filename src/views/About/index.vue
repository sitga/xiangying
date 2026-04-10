<script setup lang="ts">
import { ref, onMounted } from 'vue'
import LazyImage from '@/components/LazyImage.vue'

const isLoaded = ref(false)

const milestones = [
  { year: '2009', title: '公司成立', description: '在北京中关村科技园区正式成立' },
  { year: '2013', title: '技术突破', description: '获得首个国家级技术专利' },
  { year: '2017', title: '快速发展', description: '服务客户突破200家' },
  { year: '2020', title: '全国布局', description: '在上海、深圳、成都设立分公司' },
  { year: '2022', title: '国际化', description: '业务拓展至东南亚和欧洲市场' },
  { year: '2024', title: '持续创新', description: '发布新一代智能解决方案' }
]

const team = [
  { name: '张明', role: 'CEO & 创始人', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20asian%20businessman%20portrait%20CEO%20confident%20suit&image_size=square_hd' },
  { name: '李华', role: 'CTO & 联合创始人', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20asian%20technology%20director%20portrait%20tech%20leader&image_size=square_hd' },
  { name: '王芳', role: 'COO', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20asian%20businesswoman%20portrait%20operations%20manager&image_size=square_hd' },
  { name: '刘伟', role: '技术总监', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20asian%20software%20engineer%20portrait%20technical%20director&image_size=square_hd' }
]

onMounted(() => {
  setTimeout(() => {
    isLoaded.value = true
  }, 100)
})
</script>

<template>
  <div class="fade-enter-active" :class="{ 'opacity-100': isLoaded, 'opacity-0': !isLoaded }">
    <div class="relative h-80 md:h-96 bg-gradient-to-r from-brand-900 to-brand-700 flex items-center">
      <div class="container-custom text-center">
        <h1 class="text-4xl md:text-5xl font-bold text-white mb-4 animate-slide-up">公司简介</h1>
        <p class="text-white/70 text-lg max-w-2xl mx-auto animate-slide-up" style="animation-delay: 0.1s">
          关于我们的故事、愿景与使命
        </p>
      </div>
    </div>

    <section class="section-padding">
      <div class="container-custom">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 class="text-3xl md:text-4xl font-bold mb-6">我们是谁</h2>
            <p class="text-brand-600 text-lg leading-relaxed mb-6">
              BRAND 成立于2009年，是一家专注于企业数字化转型的高新技术企业。
              我们致力于为客户提供全方位的智能化解决方案，帮助企业实现业务流程的数字化、
              智能化升级。
            </p>
            <p class="text-brand-600 text-lg leading-relaxed mb-6">
              经过15年的发展，我们已经成长为行业领先的智能解决方案提供商，
              服务超过500家企业客户，涵盖金融、制造、零售、医疗等多个行业领域。
            </p>
            <div class="grid grid-cols-2 gap-6">
              <div class="p-4 bg-primary-50 rounded-xl">
                <div class="text-3xl font-bold text-primary-600">15+</div>
                <div class="text-brand-600">年行业经验</div>
              </div>
              <div class="p-4 bg-primary-50 rounded-xl">
                <div class="text-3xl font-bold text-primary-600">500+</div>
                <div class="text-brand-600">服务客户</div>
              </div>
            </div>
          </div>
          <div>
            <LazyImage 
              src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20corporate%20office%20interior%20team%20collaboration%20professional%20workspace&image_size=square_hd"
              alt="公司办公环境"
              class="rounded-2xl shadow-2xl aspect-square"
            />
          </div>
        </div>
      </div>
    </section>

    <section class="section-padding bg-brand-50">
      <div class="container-custom">
        <h2 class="section-title">发展历程</h2>
        <p class="section-subtitle">见证我们的成长与蜕变</p>
        <div class="relative">
          <div class="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-primary-200 -translate-x-1/2"></div>
          <div class="space-y-8 md:space-y-0">
            <div 
              v-for="(milestone, index) in milestones" 
              :key="milestone.year"
              class="md:flex items-center"
              :class="{ 'md:flex-row-reverse': index % 2 === 1 }"
            >
              <div class="md:w-1/2" :class="{ 'md:pr-12 md:text-right': index % 2 === 0, 'md:pl-12': index % 2 === 1 }">
                <div class="bg-white p-6 rounded-2xl shadow-lg card-hover">
                  <div class="text-2xl font-bold text-primary-600 mb-2">{{ milestone.year }}</div>
                  <h3 class="text-xl font-bold mb-2">{{ milestone.title }}</h3>
                  <p class="text-brand-500">{{ milestone.description }}</p>
                </div>
              </div>
              <div class="hidden md:flex w-12 h-12 bg-primary-600 rounded-full items-center justify-center text-white font-bold z-10 mx-auto my-4 md:my-0">
                {{ index + 1 }}
              </div>
              <div class="md:w-1/2"></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section-padding">
      <div class="container-custom">
        <h2 class="section-title">核心团队</h2>
        <p class="section-subtitle">专业、敬业、经验丰富的管理团队</p>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div 
            v-for="member in team" 
            :key="member.name"
            class="text-center group"
          >
            <div class="relative mb-6 overflow-hidden rounded-2xl">
              <LazyImage 
                :src="member.image" 
                :alt="member.name"
                class="w-full aspect-square transform group-hover:scale-110 transition-transform duration-500"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                <div class="flex space-x-4">
                  <a href="#" class="w-10 h-10 bg-white rounded-full flex items-center justify-center text-brand-800 hover:bg-primary-600 hover:text-white transition-colors">
                    <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
            <h3 class="text-xl font-bold mb-1">{{ member.name }}</h3>
            <p class="text-primary-600 font-medium">{{ member.role }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section-padding bg-brand-900 text-white">
      <div class="container-custom">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="text-center p-8">
            <div class="text-5xl mb-6">🎯</div>
            <h3 class="text-2xl font-bold mb-4">我们的使命</h3>
            <p class="text-white/70">
              通过技术创新，赋能每一家企业实现数字化转型，让先进技术真正普惠商业。
            </p>
          </div>
          <div class="text-center p-8">
            <div class="text-5xl mb-6">👁️</div>
            <h3 class="text-2xl font-bold mb-4">我们的愿景</h3>
            <p class="text-white/70">
              成为全球领先的企业数字化解决方案提供商，引领行业发展。
            </p>
          </div>
          <div class="text-center p-8">
            <div class="text-5xl mb-6">💎</div>
            <h3 class="text-2xl font-bold mb-4">核心价值观</h3>
            <p class="text-white/70">
              诚信为本、创新驱动、客户至上、合作共赢。
            </p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
