import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Product } from '@/types'

export const useProductStore = defineStore('product', () => {
  const products = ref<Product[]>([
    {
      id: 1,
      name: '智能手表 Pro',
      category: '智能穿戴',
      image: 'https://picsum.photos/400/300?random=1',
      description: '新一代智能手表，支持心率监测、GPS定位、运动追踪等多项功能',
      price: 1999
    },
    {
      id: 2,
      name: '无线耳机 Elite',
      category: '音频设备',
      image: 'https://picsum.photos/400/300?random=2',
      description: '主动降噪技术，40小时超长续航，Hi-Fi音质体验',
      price: 1299
    },
    {
      id: 3,
      name: '智能音箱 Mini',
      category: '智能家居',
      image: 'https://picsum.photos/400/300?random=3',
      description: '语音助手，智能家居控制中心，360度环绕音效',
      price: 399
    },
    {
      id: 4,
      name: '机械键盘 RGB',
      category: '电脑配件',
      image: 'https://picsum.photos/400/300?random=4',
      description: 'Cherry轴体，全键无冲，RGB背光，金属机身',
      price: 699
    },
    {
      id: 5,
      name: '便携显示器',
      category: '电脑配件',
      image: 'https://picsum.photos/400/300?random=5',
      description: '15.6英寸4K屏幕，Type-C一线通，内置扬声器',
      price: 1599
    },
    {
      id: 6,
      name: '智能门锁',
      category: '智能家居',
      image: 'https://picsum.photos/400/300?random=6',
      description: '指纹识别，密码开锁，远程控制，安全可靠',
      price: 2499
    },
    {
      id: 7,
      name: '运动手环',
      category: '智能穿戴',
      image: 'https://picsum.photos/400/300?random=7',
      description: '轻便舒适，全天候健康监测，30天续航',
      price: 299
    },
    {
      id: 8,
      name: '蓝牙音箱',
      category: '音频设备',
      image: 'https://picsum.photos/400/300?random=8',
      description: 'IPX7防水，20W大功率，12小时续航',
      price: 499
    }
  ])

  const categories = computed(() => {
    const cats = new Set(products.value.map(p => p.category))
    return ['全部', ...Array.from(cats)]
  })

  const searchQuery = ref('')
  const selectedCategory = ref('全部')

  const filteredProducts = computed(() => {
    let result = products.value
    
    if (selectedCategory.value !== '全部') {
      result = result.filter(p => p.category === selectedCategory.value)
    }
    
    if (searchQuery.value) {
      const query = searchQuery.value.toLowerCase()
      result = result.filter(p => 
        p.name.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query)
      )
    }
    
    return result
  })

  const setCategory = (category: string) => {
    selectedCategory.value = category
  }

  const setSearchQuery = (query: string) => {
    searchQuery.value = query
  }

  return {
    products,
    categories,
    searchQuery,
    selectedCategory,
    filteredProducts,
    setCategory,
    setSearchQuery
  }
})
