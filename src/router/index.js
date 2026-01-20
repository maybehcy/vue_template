import { ElMessage } from 'element-plus'
import { createRouter, createWebHashHistory, createMemoryHistory, createWebHistory } from 'vue-router'
import routes from './routes'
import useAppStore from '@/stores/useAppStore'
import useUserStore from '@/stores/useUserStore'
import http from '@/utils/http'
import pyHttp from '@/utils/pyHttp'

// 路由创建
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: routes,
})

// 路由守卫
router.beforeEach(async (to, from) => {
  http.cancelAll()
  pyHttp.cancelAll()

  const userStore = useUserStore()

  // 未登录状态下，只能访问登录页
  const token = localStorage.getItem('token')
  if (!token && to.path != "/login") {
    return '/login'
  }

  // 刷新页面时重新添加路由
  if (token && !userStore.isRoutesAdded) {
    await userStore.addRoutes()
    return to.fullPath
  }

  return true
})

export default router
