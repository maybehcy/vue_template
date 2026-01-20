<template>
  <div class="h-full flex items-center cursor-pointer space-x-4 right-box">
    <!-- <IconOperation></IconOperation>
    <IconFullScreen></IconFullScreen>
    <IconRemind></IconRemind> -->
    <div class="main-head">
      <!-- <AppBreadcrumb class="breadcrumb"></AppBreadcrumb> -->
      <!-- <el-button class="back" v-if="isBack" :icon="Back" @click="onBack">返回</el-button> -->
    </div>
    <IconUser></IconUser>
  </div>
</template>

<script setup>
import IconFullScreen from './IconFullScreen.vue'
import IconUser from './IconUser.vue'
import IconOperation from './IconOperation.vue'
import { useRoute, useRouter } from 'vue-router'
import { Back } from '@element-plus/icons-vue'
import { computed } from 'vue'
import AppBreadcrumb from '../AppBreadcrumb/AppBreadcrumb.vue'

const route = useRoute()

const isBack = computed(() => {
  return route.meta?.hidden === true
})
const router = useRouter()
const onBack = () => {
  // 返回到上一个路由，但不携带查询参数
  // 优先使用 prevRoute，如果不存在则从浏览器历史记录中获取
  let previousPath = null

  if (window.history.state && window.history.state.back) {
    // 从浏览器历史记录中获取上一个路由路径
    // window.history.state.back 包含完整的 URL，需要提取路径部分
    const backUrl = window.history.state.back
    if (backUrl) {
      // 提取路径部分（去除 query 和 hash）
      const url = new URL(backUrl, window.location.origin)
      previousPath = url.pathname
    }
  }

  if (previousPath) {
    // 只使用路径，不携带 query 和 hash
    router.replace({ path: previousPath })
  }
}
</script>

<style scoped lang="scss">
.right-box {
  flex: 1;
  align-items: center;
  justify-content: space-between;
  .main-head {
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-left: 20px;
    .breadcrumb {
      font-size: 18px;
    }
  }
}
</style>
