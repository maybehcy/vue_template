<template>
  <div class="h-full flex items-center space-x-4 text-white text-xl left-box">
    <!-- <IconCollapse></IconCollapse> -->
    <AppBreadcrumb v-if="appStore.breadcrumb"></AppBreadcrumb>
    <div class="img-logo">
      <img :src="logo" alt="logo" class="logo-icon" />
      <span class="logo-text">xx区智慧投资系统</span>
    </div>
  </div>
</template>

<script setup>
import IconCollapse from './IconCollapse.vue'
import AppBreadcrumb from '../AppBreadcrumb/AppBreadcrumb.vue'
import useAppStore from '@/stores/useAppStore'
import logo from '@/layouts/images/ai.png'

const appStore = useAppStore()
</script>

<style scoped lang="scss">
.left-box {
  width: 280px !important;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;

  .img-logo {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    
    .logo-icon {
      width: 32px;
      height: 32px;
      margin-right: 10px;
      object-fit: contain;
    }

    .logo-text {
      color: #fff;
      font-size: 20px;
      font-weight: bold;
      letter-spacing: 1px;
      font-family: 'PingFang SC', 'Microsoft YaHei', sans-serif;
    }
  }
}
</style>
