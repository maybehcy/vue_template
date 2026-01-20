import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { useStorage } from '@vueuse/core'
import { fixedInvestRoutes } from '@/router/routes'
import router from '@/router'
import ai from '@/layouts/images/ai.png'

// const modules = import.meta.glob('../views/**/**.vue')
// const iconModules = import.meta.glob('/src/layouts/images/**/*.png')

export default defineStore('userStore', () => {
  const userName = ref(localStorage.getItem('userName') || '')
  const userId = ref(localStorage.getItem('userId') || '')
  const token = ref(localStorage.getItem('token') || '')
  const userInfo = ref(localStorage.getItem('userInfo') ? JSON.parse(localStorage.getItem('userInfo')) : {})
  const permissionList = ref(
    localStorage.getItem('permissionList') ? JSON.parse(localStorage.getItem('permissionList')) : []
  ) // 默认为空，等待接口请求

  // 图标
  const iconList = ref([
    { 
      name: 'custom_logo', 
      src: 'https://element-plus.org/images/element-plus-logo.svg' 
    },
    { 
      name: 'custom_vue', 
      src: 'https://vuejs.org/images/logo.png' 
    },
    { 
      name: 'custom_ai', 
      src: ai 
    },
  ])

  // 全部路由
  const menuList = computed(() => {
    return fixedInvestRoutes
  })

  // 经过权限筛选后的路由
  const realMenu = computed(() => {
    //  先将permissionList扁平化,再根据menuList筛选出匹配的路由
    const flatPermissionList = flattenList(permissionList.value)

    // 递归筛选路由
    const filteredRoutes = filterRoutes(menuList.value, flatPermissionList)
    return filteredRoutes
  })

  // 左侧菜单
  const menuData = computed(() => {
    return getMenuData(realMenu.value)
  })

  // 路由是否已添加
  const isRoutesAdded = ref(false)

  // 获取权限列表
  async function getPermissionList() {
    //  如果未开启菜单权限控制，直接返回全部路由
    if (import.meta.env.VITE_ENABLE_MENU_QUANX == 'false') {
      permissionList.value = menuList.value
      localStorage.setItem('permissionList', JSON.stringify(permissionList.value))
      return permissionList.value
    }
  }

  // 动态添加路由
  async function addRoutes() {
    resetRouter()

    // 每次添加路由前，重新获取最新权限
    await getPermissionList()

    // 直接使用 computed 计算好的 realMenu，避免重复计算
    const filteredRoutes = realMenu.value

    // 添加筛选后的路由到router
    filteredRoutes.forEach((route) => {
      router.addRoute('Layout', route)
    })

    // 重定向到第一个路由
    if (filteredRoutes.length > 0) {
      const firstRoute = filteredRoutes[0]
      if (firstRoute.children && firstRoute.children.length > 0) {
        router.addRoute('Layout', { path: '/', name: 'IndexRedirect', redirect: firstRoute.children[0].path })
      } else {
        router.addRoute('Layout', { path: '/', name: 'IndexRedirect', redirect: firstRoute.path })
      }
    } else {
      router.addRoute('Layout', { path: '/', name: 'IndexRedirect', redirect: '/404' })
    }

    // 最后添加404路由，防止刷新页面时因为动态路由未添加而匹配到404
    router.addRoute({
      path: '/:pathMatch(.*)*',
      name: 'NotFound',
      redirect: '/404'
    })
    isRoutesAdded.value = true
  }

  // 扁平化列表工具函数
  function flattenList(list) {
    const flatList = []
    const flatten = (items) => {
      items.forEach((item) => {
        flatList.push(item)
        if (item.children && item.children.length > 0) {
          flatten(item.children)
        }
      })
    }
    flatten(list)
    return flatList
  }

  // 筛选路由工具函数
  function filterRoutes(routes, flatPermissionList) {
    const enableMenuQuanx = import.meta.env.VITE_ENABLE_MENU_QUANX == 'true'
    const res = []
    routes.forEach((route) => {
      const hasPermission = flatPermissionList.some((p) => p.id === route.id)

      if (hasPermission) {
        const obj = flatPermissionList.find((p) => p.id === route.id)
        const newRoute = {
          ...route,
          meta: {
            ...route.meta,
            sortOrder: obj.sortOrder,
            title: enableMenuQuanx ? obj.menuName : route.meta.title,
            hidden: enableMenuQuanx ? (obj.isHidden == 1 ? true : false) : route.meta.hidden,
            name: enableMenuQuanx ? obj.name : route.meta.name
          }
        }
        if (route.children && route.children.length > 0) {
          if (obj.children && obj.children.length > 0) {
            // redirect 到第一个有效路由
            const firstValidRoute = obj.children.find((child) => child.isHidden != 1)
            if (firstValidRoute) {
              newRoute.redirect = firstValidRoute.path
            }
          }
          newRoute.children = filterRoutes(route.children, flatPermissionList)
        }
        res.push(newRoute)
      }
    })
    // 根据 sortOrder 排序
    return res.sort((a, b) => (a.meta?.sortOrder || 0) - (b.meta?.sortOrder || 0))
  }

  // 初始化用户信息
  function getInitUserInfo() {
    localStorage.clear()
    userName.value = ''
    userId.value = ''
    token.value = ''
    userInfo.value = {}
    permissionList.value = []
    isRoutesAdded.value = false
    router.go(0)
  }

  // 退出登录
  function logoutApp() {
    return new Promise((reslove) => {
      getInitUserInfo()
      // 重置路由
      resetRouter()
      reslove(true)
    })
  }

  function setUserInfo(data) {
    console.log('data', data)
    userName.value = data?.userName || '-'
    userId.value = data?.id || ''
    token.value = data?.token || ''
    userInfo.value = data || {}
    localStorage.setItem('token', data?.token)
    localStorage.setItem('userName', data?.userName)
    localStorage.setItem('userId', data?.id)
    localStorage.setItem('userInfo', JSON.stringify(data))
  }

  function getMenuData(list) {
    return list.map((item) => {
      const isShow = item.meta.hidden !== true
      let childHiddenArrBool = true
      if (item.children && item.children.length > 0) {
        const hiddenArr = item?.children?.filter((child) => child.meta.hidden != true) || []
        if (hiddenArr.length > 0) {
          childHiddenArrBool = false
        }
      } else {
        childHiddenArrBool = false
      }

      let icon = item.meta.icon||''
      const isBold = icon !== 'Document' && icon !== '' && icon !== 'undefined'
      // 使用零宽空格标记需要加粗的菜单项，以便在布局组件中通过 JS 识别并应用样式
      const zeroWidthSpace = '\u200B'

      const menuItem = {
        children: [],
        title: isBold ? item.meta.title + zeroWidthSpace : item.meta.title,
        icon: iconList.value.find((iconItem) => iconItem.name === icon)?.src || icon,
        index: item.path,
        hidden: !isShow,
        noClick: item.meta.noClick,
        disabled: item.meta.noClick
      }
      if (item.children && item.children.length > 0 && !childHiddenArrBool) {
        menuItem.children = getMenuData(item.children)
      }
      return menuItem
    })
  }

  // 查找第一个有效路由
  function findFirstRoute(routes = menuData.value) {
    if (!routes || routes.length === 0) return null
    for (const route of routes) {
      if (route.hidden) continue

      if (route.children?.length > 0) {
        const childPath = findFirstRoute(route.children)
        if (childPath) return childPath
      }

      if (route.index) return route.index
    }
    return null
  }

  // 重置路由
  function resetRouter() {
    const whiteList = ['login', '404', '401', 'Layout']
    try {
      router.getRoutes().forEach((route) => {
        const { name } = route
        if (name && !whiteList.includes(name)) {
          router.removeRoute(name)
        }
      })
    } catch (error) {
      // 强制刷新浏览器也行，只是交互体验不是很好
      window.location.reload()
    }
  }

  return {
    menuData,
    token,
    logoutApp,
    userId,
    userName,
    setUserInfo,
    findFirstRoute,
    resetRouter,
    realMenu,
    addRoutes,
    isRoutesAdded,
    getPermissionList,
    iconList
  }
})
