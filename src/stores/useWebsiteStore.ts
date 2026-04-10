import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Product, NewsItem } from '@/types'

export const useWebsiteStore = defineStore('website', () => {
  const products = ref<Product[]>([
    {
      id: 1,
      name: '智能解决方案 Pro',
      category: 'software',
      description: '面向大型企业的一站式智能解决方案，包含数据分析、流程自动化、智能决策等核心功能',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20enterprise%20software%20dashboard%20interface%20professional%20blue%20theme&image_size=square_hd',
      price: '99,999',
      tags: ['热门', '新品']
    },
    {
      id: 2,
      name: '云服务平台',
      category: 'service',
      description: '高可用、高安全的企业级云服务平台，支持弹性扩展，按需付费，降低企业IT成本',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cloud%20computing%20server%20room%20data%20center%20blue%20technology&image_size=square_hd',
      price: '49,999',
      tags: ['推荐']
    },
    {
      id: 3,
      name: '移动办公系统',
      category: 'software',
      description: '随时随地高效办公，支持多端同步，即时通讯，文档协作，任务管理等功能',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=mobile%20office%20app%20interface%20smartphone%20laptop%20modern%20workspace&image_size=square_hd',
      price: '19,999',
      tags: []
    },
    {
      id: 4,
      name: '数据安全防护',
      category: 'security',
      description: '全方位数据安全解决方案，数据加密，入侵检测，安全审计，合规咨询',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cyber%20security%20data%20protection%20shield%20digital%20lock%20technology&image_size=square_hd',
      price: '69,999',
      tags: ['热门']
    },
    {
      id: 5,
      name: 'AI 智能客服',
      category: 'service',
      description: '7x24小时智能客服系统，自然语言处理，多轮对话，意图识别，人工无缝切换',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=ai%20chatbot%20customer%20service%20artificial%20intelligence%20robot&image_size=square_hd',
      price: '29,999',
      tags: ['新品']
    },
    {
      id: 6,
      name: '物联网网关',
      category: 'hardware',
      description: '工业级物联网网关设备，支持多协议接入，边缘计算，数据采集，远程监控',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=iot%20gateway%20device%20industrial%20internet%20of%20things%20network&image_size=square_hd',
      price: '12,999',
      tags: []
    }
  ])

  const news = ref<NewsItem[]>([
    {
      id: 1,
      title: '公司荣获2024年度最佳创新企业奖',
      summary: '在刚刚结束的行业年度盛典中，我司凭借在技术创新领域的突出贡献，荣获"2024年度最佳创新企业"殊荣。',
      content: '',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=business%20award%20ceremony%20celebration%20success%20company%20achievement&image_size=square_hd',
      date: '2024-03-15',
      category: 'company',
      views: 1256
    },
    {
      id: 2,
      title: '新一代智能产品正式发布',
      summary: '经过两年研发，我司新一代智能解决方案正式面向全球发布，性能提升300%。',
      content: '',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=new%20product%20launch%20event%20technology%20presentation%20stage&image_size=square_hd',
      date: '2024-03-10',
      category: 'product',
      views: 2341
    },
    {
      id: 3,
      title: '与国际巨头达成战略合作',
      summary: '我司与全球知名科技公司签署战略合作协议，共同开拓海外市场。',
      content: '',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=business%20partnership%20handshake%20contract%20signing%20meeting&image_size=square_hd',
      date: '2024-03-05',
      category: 'company',
      views: 1876
    },
    {
      id: 4,
      title: '技术白皮书3.0版本正式发布',
      summary: '最新技术白皮书详解行业发展趋势与技术演进路线，免费开放下载。',
      content: '',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=technical%20whitepaper%20document%20research%20report%20technology&image_size=square_hd',
      date: '2024-02-28',
      category: 'tech',
      views: 3210
    },
    {
      id: 5,
      title: '全国客户服务中心全面升级',
      summary: '新增100名专业客服人员，服务响应时间缩短50%，客户满意度再创新高。',
      content: '',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=customer%20service%20center%20support%20team%20professional%20office&image_size=square_hd',
      date: '2024-02-20',
      category: 'service',
      views: 954
    },
    {
      id: 6,
      title: '成功举办首届开发者大会',
      summary: '汇聚全国2000余名开发者，共同探讨技术创新与生态共建。',
      content: '',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=developer%20conference%20tech%20event%20audience%20stage%20presentation&image_size=square_hd',
      date: '2024-02-15',
      category: 'company',
      views: 2103
    }
  ])

  const categories = [
    { id: 'all', name: '全部产品' },
    { id: 'software', name: '软件产品' },
    { id: 'service', name: '云服务' },
    { id: 'security', name: '安全防护' },
    { id: 'hardware', name: '硬件设备' }
  ]

  const searchKeyword = ref('')
  const selectedCategory = ref('all')
  const isNavSticky = ref(false)
  const isMobileMenuOpen = ref(false)

  const filteredProducts = computed(() => {
    let result = products.value
    if (selectedCategory.value !== 'all') {
      result = result.filter(p => p.category === selectedCategory.value)
    }
    if (searchKeyword.value) {
      const keyword = searchKeyword.value.toLowerCase()
      result = result.filter(p => 
        p.name.toLowerCase().includes(keyword) || 
        p.description.toLowerCase().includes(keyword)
      )
    }
    return result
  })

  const setSearchKeyword = (keyword: string) => {
    searchKeyword.value = keyword
  }

  const setCategory = (category: string) => {
    selectedCategory.value = category
  }

  const setNavSticky = (value: boolean) => {
    isNavSticky.value = value
  }

  const toggleMobileMenu = () => {
    isMobileMenuOpen.value = !isMobileMenuOpen.value
  }

  return {
    products,
    news,
    categories,
    searchKeyword,
    selectedCategory,
    isNavSticky,
    isMobileMenuOpen,
    filteredProducts,
    setSearchKeyword,
    setCategory,
    setNavSticky,
    toggleMobileMenu
  }
})
