import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { ContactInfo, CompanyInfo } from '@/types'

export const useAppStore = defineStore('app', () => {
  const contactInfo = ref<ContactInfo>({
    address: '北京市朝阳区科技园区88号',
    phone: '400-888-8888',
    email: 'contact@company.com',
    wechat: 'CompanyOfficial',
    workingHours: '周一至周五 9:00-18:00'
  })

  const companyInfo = ref<CompanyInfo>({
    name: '创新科技有限公司',
    slogan: '科技创新，智享未来',
    description: '创新科技有限公司成立于2010年，是一家专注于智能硬件研发和生产的科技企业。公司秉承"创新、品质、服务"的理念，致力于为用户提供优质的智能产品和服务。',
    mission: '用科技改变生活，让智能触手可及',
    vision: '成为全球领先的智能硬件解决方案提供商',
    values: ['创新', '品质', '诚信', '共赢']
  })

  const isMenuOpen = ref(false)

  const toggleMenu = () => {
    isMenuOpen.value = !isMenuOpen.value
  }

  const closeMenu = () => {
    isMenuOpen.value = false
  }

  return {
    contactInfo,
    companyInfo,
    isMenuOpen,
    toggleMenu,
    closeMenu
  }
})
