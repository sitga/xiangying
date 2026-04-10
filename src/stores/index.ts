import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export interface Product {
  id: number
  name: string
  category: string
  description: string
  image: string
  price: string
}

export interface News {
  id: number
  title: string
  summary: string
  content: string
  date: string
  category: string
  image: string
}

export interface Message {
  id: number
  name: string
  email: string
  phone: string
  subject: string
  content: string
  createdAt: string
}

export const useMainStore = defineStore('main', () => {
  const products = ref<Product[]>([
    {
      id: 1,
      name: '智能云服务器',
      category: '云计算',
      description: '高性能企业级云服务器，支持弹性扩展',
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=300&fit=crop',
      price: '¥299/月'
    },
    {
      id: 2,
      name: '数据分析平台',
      category: '大数据',
      description: '一站式大数据分析解决方案',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop',
      price: '¥599/月'
    },
    {
      id: 3,
      name: '企业级防火墙',
      category: '网络安全',
      description: '全方位网络安全防护系统',
      image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=400&h=300&fit=crop',
      price: '¥199/月'
    },
    {
      id: 4,
      name: '智能客服系统',
      category: '人工智能',
      description: 'AI驱动的智能客服解决方案',
      image: 'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=400&h=300&fit=crop',
      price: '¥399/月'
    },
    {
      id: 5,
      name: '云存储服务',
      category: '云计算',
      description: '安全可靠的企业级云存储',
      image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=400&h=300&fit=crop',
      price: '¥99/月'
    },
    {
      id: 6,
      name: '数据可视化工具',
      category: '大数据',
      description: '直观的数据可视化分析工具',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop',
      price: '¥199/月'
    }
  ])

  const news = ref<News[]>([
    {
      id: 1,
      title: '创新科技荣获2024年度最佳创新企业奖',
      summary: '凭借卓越的技术创新能力，我司在年度评选中脱颖而出',
      content: '详细内容...',
      date: '2024-03-15',
      category: '公司新闻',
      image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=400&h=250&fit=crop'
    },
    {
      id: 2,
      title: '全新智能云平台正式上线',
      summary: '经过两年的研发，我们的新一代云平台正式面向市场',
      content: '详细内容...',
      date: '2024-03-10',
      category: '产品发布',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop'
    },
    {
      id: 3,
      title: '与多家知名企业达成战略合作协议',
      summary: '进一步拓展市场，建立长期稳定的合作关系',
      content: '详细内容...',
      date: '2024-03-05',
      category: '合作动态',
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=250&fit=crop'
    },
    {
      id: 4,
      title: '2024年技术发展趋势报告发布',
      summary: '深入分析行业前沿技术，为企业数字化转型提供参考',
      content: '详细内容...',
      date: '2024-02-28',
      category: '行业资讯',
      image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400&h=250&fit=crop'
    },
    {
      id: 5,
      title: '公司完成新一轮融资，估值创新高',
      summary: '资本市场高度认可，助力公司快速发展',
      content: '详细内容...',
      date: '2024-02-20',
      category: '公司新闻',
      image: 'https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=400&h=250&fit=crop'
    },
    {
      id: 6,
      title: '举办首届开发者大会，吸引数千人参与',
      summary: '分享最新技术成果，促进行业交流',
      content: '详细内容...',
      date: '2024-02-15',
      category: '公司新闻',
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=250&fit=crop'
    }
  ])

  const messages = ref<Message[]>([])
  const searchQuery = ref('')
  const selectedCategory = ref('全部')

  const categories = computed(() => {
    const cats = new Set(products.value.map(p => p.category))
    return ['全部', ...Array.from(cats)]
  })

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

  const addMessage = (message: Omit<Message, 'id' | 'createdAt'>) => {
    const newMessage: Message = {
      ...message,
      id: Date.now(),
      createdAt: new Date().toISOString()
    }
    messages.value.push(newMessage)
    return newMessage
  }

  const setSearchQuery = (query: string) => {
    searchQuery.value = query
  }

  const setSelectedCategory = (category: string) => {
    selectedCategory.value = category
  }

  return {
    products,
    news,
    messages,
    searchQuery,
    selectedCategory,
    categories,
    filteredProducts,
    addMessage,
    setSearchQuery,
    setSelectedCategory
  }
})
