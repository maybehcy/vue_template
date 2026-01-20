import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { useStorage } from '@vueuse/core'
import useElTheme from '@/utils/useElTheme'

export default defineStore('appStore', () => {
  // 菜单类型
  // const menuType = 1
  const menuType = useStorage('menuType', 1)
  // 菜单是否展开
  const menuCollapse = ref(false)
  // 菜单宽度
  const slideMenuWidth = computed(() => menuCollapse.value ? '65px' : '260px')
  // 布局方式
  const layout = useStorage('layout', 'classics')
  // 是否显示主题设置弹窗
  const themeDrawer = ref(false)
  // 是否显示面包屑
  const breadcrumb = ref(false)
  // 是否显示导航标签条
  const navTabs = ref(true)
  // 导航条风格
  const navTabsIsBackground = ref(true)
  // 是否显示页脚
  const footer = ref(false)
  // 组件大小
  const componentSize = "default"
  // 组件语言
  const language = "zhCn"
  // 主题
  const { isDark, isGray, primaryColor } = useElTheme({ isDark: false, isGray: false, primaryColor: '#006AE0' })

  return {
    menuType,
    menuCollapse,
    slideMenuWidth,
    layout,
    themeDrawer,
    navTabs,
    navTabsIsBackground,
    breadcrumb,
    footer,
    componentSize,
    isDark,
    isGray,
    primaryColor,
    language,
  }
})
