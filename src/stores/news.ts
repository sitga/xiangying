import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { News } from '@/types'

export const useNewsStore = defineStore('news', () => {
  const allNews = ref<News[]>([
    {
      id: 1,
      title: '公司荣获2024年度创新企业奖',
      image: 'https://picsum.photos/600/400?random=10',
      summary: '在近日举办的年度科技峰会上，我公司凭借出色的创新能力和产品研发实力，荣获2024年度创新企业奖。',
      content: '在近日举办的年度科技峰会上，我公司凭借出色的创新能力和产品研发实力，荣获2024年度创新企业奖。这是对我们团队努力的肯定，也是激励我们继续前行的动力。',
      date: '2024-01-15',
      category: '公司动态'
    },
    {
      id: 2,
      title: '新产品发布会圆满成功',
      image: 'https://picsum.photos/600/400?random=11',
      summary: '我司新产品发布会于本月10日成功举办，发布了多款创新产品，获得业界广泛关注。',
      content: '我司新产品发布会于本月10日成功举办，发布了多款创新产品，获得业界广泛关注。现场超过500位嘉宾出席，线上直播观看人数突破10万。',
      date: '2024-01-10',
      category: '产品发布'
    },
    {
      id: 3,
      title: '与知名企业达成战略合作',
      image: 'https://picsum.photos/600/400?random=12',
      summary: '我司与多家知名企业签署战略合作协议，将在技术研发、市场拓展等方面展开深度合作。',
      content: '我司与多家知名企业签署战略合作协议，将在技术研发、市场拓展等方面展开深度合作。此次合作将为公司发展注入新的活力。',
      date: '2024-01-05',
      category: '公司动态'
    },
    {
      id: 4,
      title: '技术团队获得行业认证',
      image: 'https://picsum.photos/600/400?random=13',
      summary: '公司技术团队成功通过ISO27001信息安全管理体系认证，标志着公司在信息安全管理方面达到国际标准。',
      content: '公司技术团队成功通过ISO27001信息安全管理体系认证，标志着公司在信息安全管理方面达到国际标准。这是公司发展历程中的又一重要里程碑。',
      date: '2024-01-01',
      category: '技术动态'
    },
    {
      id: 5,
      title: '年度销售业绩创新高',
      image: 'https://picsum.photos/600/400?random=14',
      summary: '2023年度公司销售业绩再创新高，同比增长35%，市场份额稳步提升。',
      content: '2023年度公司销售业绩再创新高，同比增长35%，市场份额稳步提升。感谢所有客户的支持和信任，我们将继续努力，为客户提供更优质的产品和服务。',
      date: '2023-12-28',
      category: '公司动态'
    },
    {
      id: 6,
      title: '参与行业标准制定',
      image: 'https://picsum.photos/600/400?random=15',
      summary: '公司受邀参与行业技术标准制定工作，为行业发展贡献力量。',
      content: '公司受邀参与行业技术标准制定工作，为行业发展贡献力量。这体现了公司在行业内的技术实力和影响力。',
      date: '2023-12-20',
      category: '技术动态'
    }
  ])

  const currentPage = ref(1)
  const pageSize = ref(6)

  const totalNews = computed(() => allNews.value.length)
  const totalPages = computed(() => Math.ceil(totalNews.value / pageSize.value))

  const paginatedNews = computed(() => {
    const start = (currentPage.value - 1) * pageSize.value
    const end = start + pageSize.value
    return allNews.value.slice(start, end)
  })

  const setPage = (page: number) => {
    if (page >= 1 && page <= totalPages.value) {
      currentPage.value = page
    }
  }

  return {
    allNews,
    currentPage,
    pageSize,
    totalNews,
    totalPages,
    paginatedNews,
    setPage
  }
})
