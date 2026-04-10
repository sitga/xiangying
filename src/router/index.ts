import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Home',
    component: () => import('@/layouts/MainLayout.vue'),
    children: [
      {
        path: '',
        name: 'HomePage',
        component: () => import('@/views/Home/index.vue')
      },
      {
        path: 'about',
        name: 'About',
        component: () => import('@/views/About/index.vue')
      },
      {
        path: 'products',
        name: 'Products',
        component: () => import('@/views/Products/index.vue')
      },
      {
        path: 'news',
        name: 'News',
        component: () => import('@/views/News/index.vue')
      },
      {
        path: 'contact',
        name: 'Contact',
        component: () => import('@/views/Contact/index.vue')
      },
      {
        path: 'message',
        name: 'Message',
        component: () => import('@/views/Message/index.vue')
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0, behavior: 'smooth' }
    }
  }
})

export default router
