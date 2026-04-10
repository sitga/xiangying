<template>
  <div>
    <div class="relative h-[400px] bg-gradient-to-r from-primary-600 to-primary-800">
      <div class="absolute inset-0 bg-black/20"></div>
      <div class="container-custom relative h-full flex items-center">
        <div class="text-white">
          <h1 class="text-4xl md:text-5xl font-bold mb-4">公司简介</h1>
          <p class="text-xl text-primary-100">{{ companyInfo.slogan }}</p>
        </div>
      </div>
    </div>

    <section class="py-16 md:py-24">
      <div class="container-custom">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 class="text-3xl font-bold mb-6">关于我们</h2>
            <p class="text-gray-600 leading-relaxed mb-6">
              {{ companyInfo.description }}
            </p>
            <div class="space-y-4">
              <div class="flex items-start space-x-4">
                <div class="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg class="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <h3 class="font-semibold text-lg mb-1">企业使命</h3>
                  <p class="text-gray-600">{{ companyInfo.mission }}</p>
                </div>
              </div>
              <div class="flex items-start space-x-4">
                <div class="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg class="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </div>
                <div>
                  <h3 class="font-semibold text-lg mb-1">企业愿景</h3>
                  <p class="text-gray-600">{{ companyInfo.vision }}</p>
                </div>
              </div>
            </div>
          </div>
          <div class="relative">
            <img 
              src="https://picsum.photos/600/400?random=30" 
              alt="公司图片"
              class="rounded-xl shadow-xl w-full"
            />
            <div class="absolute -bottom-6 -left-6 bg-primary-600 text-white p-6 rounded-xl shadow-lg">
              <div class="text-4xl font-bold">14+</div>
              <div class="text-sm">年行业经验</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="py-16 md:py-24 bg-gray-50">
      <div class="container-custom">
        <h2 class="section-title">核心价值观</h2>
        <p class="section-subtitle">我们始终坚持的理念</p>
        
        <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div 
            v-for="(value, index) in companyInfo.values" 
            :key="index"
            class="bg-white p-8 rounded-xl shadow-lg text-center hover:shadow-xl transition-shadow"
          >
            <div class="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <span class="text-white text-2xl font-bold">{{ index + 1 }}</span>
            </div>
            <h3 class="text-xl font-semibold">{{ value }}</h3>
          </div>
        </div>
      </div>
    </section>

    <section class="py-16 md:py-24">
      <div class="container-custom">
        <h2 class="section-title">发展历程</h2>
        <p class="section-subtitle">一路走来的重要时刻</p>
        
        <div class="relative">
          <div class="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-primary-200"></div>
          
          <div class="space-y-12">
            <div 
              v-for="(milestone, index) in milestones" 
              :key="index"
              class="relative flex items-center"
              :class="index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'"
            >
              <div class="w-1/2" :class="index % 2 === 0 ? 'pr-12 text-right' : 'pl-12 text-left'">
                <div class="bg-white p-6 rounded-xl shadow-lg">
                  <div class="text-primary-600 font-bold text-lg mb-2">{{ milestone.year }}</div>
                  <h3 class="font-semibold text-lg mb-2">{{ milestone.title }}</h3>
                  <p class="text-gray-600 text-sm">{{ milestone.description }}</p>
                </div>
              </div>
              <div class="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary-600 rounded-full border-4 border-white shadow"></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="py-16 md:py-24 bg-gray-50">
      <div class="container-custom">
        <h2 class="section-title">企业荣誉</h2>
        <p class="section-subtitle">实力铸就品牌，品质赢得信赖</p>
        
        <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div 
            v-for="(honor, index) in honors" 
            :key="index"
            class="bg-white p-6 rounded-xl shadow-lg text-center hover:shadow-xl transition-shadow"
          >
            <div class="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
              </svg>
            </div>
            <h3 class="font-semibold text-sm">{{ honor }}</h3>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useAppStore } from '@/stores/app'

const appStore = useAppStore()
const companyInfo = computed(() => appStore.companyInfo)

const milestones = [
  {
    year: '2010',
    title: '公司成立',
    description: '创新科技有限公司正式成立，开始智能硬件研发之路'
  },
  {
    year: '2013',
    title: '首款产品发布',
    description: '发布首款智能穿戴设备，获得市场好评'
  },
  {
    year: '2016',
    title: '获得A轮融资',
    description: '获得知名投资机构A轮融资，加速产品研发'
  },
  {
    year: '2019',
    title: '国际化布局',
    description: '产品远销海外，开启国际化战略'
  },
  {
    year: '2022',
    title: '品牌升级',
    description: '完成品牌全面升级，推出全新产品线'
  },
  {
    year: '2024',
    title: '行业领先',
    description: '成为行业领先的智能硬件解决方案提供商'
  }
]

const honors = [
  '国家高新技术企业',
  'ISO9001质量认证',
  '年度创新企业奖',
  '消费者信赖品牌',
  '行业十大品牌',
  '科技创新奖',
  '最佳雇主奖',
  '社会责任奖'
]
</script>
