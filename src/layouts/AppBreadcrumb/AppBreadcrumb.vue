<template>
  <ElBreadcrumb separator-icon="ArrowRight">
    <TransitionGroup name="breadcrumb">
      <ElBreadcrumbItem key="home">
        <div class="flex items-center space-x-1">
          <img src="../images/h-i.png" alt="" class="home-m">
        </div>
      </ElBreadcrumbItem>
      <ElBreadcrumbItem v-for="item in list" :key="item.path" :to="item.to">
        <div class="flex items-center space-x-1">
          <span :class="item.isLast ? 'is-active' : 'no-active'">{{ item.title }}</span>
        </div>
      </ElBreadcrumbItem>
    </TransitionGroup>
  </ElBreadcrumb>
</template>

<script setup>
import { useRoute } from 'vue-router'
import { computed } from 'vue'

const route = useRoute()

const list = computed(() => {
  const matched = route.matched.filter((v) => v.meta && v.meta.title)
  return matched.map((v, index) => {
    return {
      path: v.path,
      title: v.meta.title,
      icon: v.meta.icon,
      to: v.redirect,
      isLast: index === matched.length - 1
    }
  })
})
</script>

<style scoped>
.no-active {
  color: #8e94a4;
  font-weight: 400;
}
.is-active {
  color: #8e94a4;
  font-weight: 400;
}

.breadcrumb-enter-active,
.breadcrumb-leave-active {
  transition: all 0.3s ease;
}

.breadcrumb-enter-from,
.breadcrumb-leave-active {
  opacity: 0;
  transform: translateX(10px);
}

.breadcrumb-leave-active {
  position: absolute;
  z-index: -1;
}

:deep(.el-breadcrumb__separator){
  color: #8e94a4;
}

.home-m{
  width: 18px;
  height: 18px;
  object-fit: contain;
}
</style>
