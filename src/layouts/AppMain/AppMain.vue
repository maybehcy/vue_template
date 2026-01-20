<template>
  <!-- <AgelNavTabs v-if="appStore.navTabs" v-model:tabs="navTabs" :route-path="route.path" home-path="/home"
    :is-background="appStore.navTabsIsBackground" :more="false" reload  @reload="refreshRouteView" @pathChange="pathChange" >
    <template #menu>
      <div @click="fullScreen = true">
        <AgelIcon icon="FullScreen"></AgelIcon>
        <span>放大页面</span>
      </div>
    </template>
</AgelNavTabs> -->

  <div class="breadcrumb-container">
    <AppBreadcrumb class="breadcrumb"></AppBreadcrumb>
  </div>

  <!-- 主界面 -->
  <ElMain
    ref="elMainRef"
    class="flex flex-col flex-1 p-0px pr-0px"
    :class="[route.meta.mainNewStyle ? '' : 'bg-white']"
  >
    <div
      class="flex flex-1 main-content"
      :class="{ 'full-screen-view': fullScreen, 'container-20250731': !route.meta.mainNewStyle }"
    >
      <RouterView v-slot="{ Component, route }">
        <KeepAlive>
          <component :is="Component" :key="routeKeyMap[route.path] || route.path" class="h-full relative" />
        </KeepAlive>
      </RouterView>
    </div>
  </ElMain>

  <!-- 页脚 -->
  <ElFooter v-if="appStore.footer" height="25px" class="border-t flex items-center justify-end">
    <span class="text-xs text-gray-500"> ag-admin copyright©{{ new Date().getFullYear() }}</span>
  </ElFooter>

  <!-- 缩小 -->
  <transition name="el-zoom-in-top">
    <div v-show="fullScreen" class="fixed top-2.5 right-2.5 text-gray-700 cursor-pointer z-20">
      <ElIcon :size="30" @click="fullScreen = false">
        <CircleCloseFilled />
      </ElIcon>
    </div>
  </transition>
</template>

<script setup>
import { ref, reactive, watch, computed } from 'vue'

import AppBreadcrumb from '../AppBreadcrumb/AppBreadcrumb.vue'

import { useStorage } from '@vueuse/core'
import useAppStore from '@/stores/useAppStore'
import useUserStore from '@/stores/useUserStore'
import { useRoute, useRouter } from 'vue-router'
import { Back } from '@element-plus/icons-vue'

const route = useRoute()
const router = useRouter()

const homeTab = {}
const appStore = useAppStore()
const userStore = useUserStore()
const fullScreen = ref(false)
const navTabs = useStorage('AgelNavTabs', [homeTab], sessionStorage)
const routeKeyMap = reactive({})

watch(
  () => route.path,
  () => {
    const index = navTabs.value.findIndex((item) => item.path === route.path)
    if (index == -1) {
      navTabs.value.push({
        path: route.path,
        title: route.meta.title
      })
    }
  },
  { immediate: true }
)

// 监听退出登录，清空持久化缓存
watch(
  () => userStore.token,
  (newv) => {
    if (newv == '') {
      navTabs.value = [homeTab]
    }
  }
)

function pathChange(path) {
  router.push({ path })
}

function refreshRouteView({ path }) {
  routeKeyMap[path] = new Date().getTime()
}

function getKeepAliveNames(list, arr = []) {
  list.forEach((item) => {
    const name = item.name
    if (item.children && item.children.length > 0) {
      getKeepAliveNames(item.children, arr)
    } else if (item.meta && item.meta.keepAlive && arr.indexOf(name) === -1) {
      arr.push(name)
    }
  })

  return arr
}

const elMainRef = ref(null)

watch(
  () => route.path,
  () => {
    if (elMainRef.value?.$el) {
      elMainRef.value.$el.scrollTop = 0
    }
  }
)
</script>

<style scoped lang="scss">
.main-head {
  height: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;

  .back {
    background-color: #fff;
  }
}

.agel-nav-tabs {
  background: #f2f3f5;
  border-bottom: none;
}

.breadcrumb {
  display: flex;
  align-items: center;
}

.container-20250731 {
  padding: 15px;
}

.el-main {
  padding-bottom: 10px;
  overflow-y: scroll;
  border-radius: 8px;

  &::-webkit-scrollbar {
    display: none;
  }
}

.breadcrumb-container {
  padding: 10px 20px;
  background-color: #fff;
  margin-bottom: 10px;
  border-radius: 8px;
}
</style>
