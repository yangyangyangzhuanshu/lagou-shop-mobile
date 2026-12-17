import { createRouter, createWebHashHistory } from 'vue-router'

// 路由规则配置
const routes = [
  {
    name: 'login',
    path: '/login',
    component: () => import('@/views/Login/Index.vue')
  },
  {
    name: 'home',
    path: '/',
    component: () => import('@/views/Home/Index.vue')
  },
  {
    name: 'category',
    path: '/category',
    component: () => import('@/views/Category/Index.vue')
  },
  {
    name: 'category-detail',
    path: '/category-detail/:categoryId',
    component: () => import('@/views/CategoryDetail/Index.vue'),
    props: true
  },
  {
    name: 'order-confirm',
    path: '/order-confirm',
    component: () => import('@/views/OrderConfirm/Index.vue')
  },
  {
    name: 'order',
    path: '/order',
    component: () => import('@/views/Order/Index.vue')
  },
  {
    name: 'order-detail',
    path: '/order-detail/:orderId',
    component: () => import('@/views/OrderDetail/Index.vue'),
    props: true
  },
  {
    name: 'pay',
    path: '/pay',
    component: () => import('@/views/Pay/Index.vue')
  },
  {
    name: 'product',
    path: '/product/:productId',
    component: () => import('@/views/Product/Index.vue'),
    props: true
  },
  {
    name: 'recommend',
    path: '/recommend',
    component: () => import('@/views/Recommend/Index.vue')
  },
  {
    name: 'cart',
    path: '/cart',
    component: () => import('@/views/Cart/Index.vue')
  },
  {
    name: 'search',
    path: '/search',
    component: () => import('@/views/Search/Index.vue')
  },
  {
    name: 'user',
    path: '/user',
    component: () => import('@/views/User/Index.vue')
  },
  {
    name: 'error-page',
    path: '/:pathMatch(.*)*',
    component: () => import('@/views/NotFound/Index.vue')
  }
]

// 创建 router 实例
const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
