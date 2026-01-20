<template>
  <ElContainer class="h-full overflow-hidden">
    <ElHeader class="flex items-center justify-between border-b">
      <IconBarLeft></IconBarLeft>
      <IconBarRight></IconBarRight>
    </ElHeader>
    <ElContainer class="overflow-hidden bg">
      <ElAside :width="appStore.slideMenuWidth" style="padding: 10px 0px">
        <ElScrollbar>
          <AgelMenu
            :default-active="route.path"
            :menus="userStore.menuData"
            router
            :collapse="appStore.menuCollapse"
            :collapse-transition="false"
            class="border-r-0 root-menu"
            @click="onMenu"
          >
          </AgelMenu>
        </ElScrollbar>
      </ElAside>
      <ElContainer class="main" direction="vertical">
        <AppMain></AppMain>
      </ElContainer>
    </ElContainer>
  </ElContainer>
</template>

<script setup>
// 经典 index 布局组件
import IconBarLeft from '@/layouts/IconBar/IconBarLeft.vue'
import IconBarRight from '@/layouts/IconBar/IconBarRight.vue'
import AppMain from '@/layouts/AppMain/AppMain.vue'
import useAppStore from '@/stores/useAppStore'
import useUserStore from '@/stores/useUserStore'
import { onMounted, onUnmounted } from 'vue'

const appStore = useAppStore()
const userStore = useUserStore()
const route = useRoute()

// 动态处理菜单字体加粗逻辑
let observer = null
const updateBoldStyles = () => {
  const menuEl = document.querySelector('.root-menu')
  if (!menuEl) return
  
  const elements = menuEl.querySelectorAll('.el-menu-item, .el-sub-menu__title')
  elements.forEach(el => {
    // 检查文本内容是否包含标记字符（零宽空格）
    if (el.innerText.includes('\u200B')) {
      el.style.setProperty('font-weight', 'bold', 'important')
    } else {
      el.style.setProperty('font-weight', 'normal', 'important')
    }
  })
}

onMounted(() => {
  // 延迟执行以确保 DOM 渲染完成
  setTimeout(() => {
    updateBoldStyles()
    
    const menuEl = document.querySelector('.root-menu')
    if (menuEl) {
      observer = new MutationObserver(() => {
        updateBoldStyles()
      })
      observer.observe(menuEl, { childList: true, subtree: true, characterData: true })
    }
  }, 100)
})

onUnmounted(() => {
  if (observer) {
    observer.disconnect()
  }
})

// 点击菜单事件
const onMenu = (e) => {
  if (e.target.innerText == 'xxxxx') {
    // iframe跳转
    // window.open()
  }
}
</script>

<style scoped lang="scss">
:deep(.el-header) {
  padding: 0 20px 0 0 !important;
  background-color: #0d6af0;
  .text-xl {
    font-size: 16px;
    font-family:
      Microsoft YaHei,
      Microsoft YaHei-400;
    color: #ffffff;
    line-height: 19px;
    letter-spacing: 0.16px;
  }
}

.el-aside {
  width: 280px !important;
  background-color: #ffffff;
  border-right: 1px solid #e4e7ed;
}

:deep(.el-menu) {
  background-color: transparent !important;
  border-right: none;

  /* 二级菜单背景 - 白色 */
  .el-menu {
    background-color: #ffffff !important;
  }

  /* 三级及深层菜单背景 - 浅灰 */
  .el-sub-menu .el-sub-menu .el-menu {
    background-color: #f5f7fa !important;
  }

  .el-sub-menu__title,
  .el-menu-item {
    font-size: 14px;
    font-family:
      Microsoft YaHei,
      Microsoft YaHei-400;
    color: #606266;
    letter-spacing: 0.16px;
    height: 50px;
    line-height: 50px;
    margin: 0; /* 去掉间距 */
    

    &:hover {
      background: transparent;
      color: #0d6af0;
    }

    /* 图标样式 */
    img {
      width: 16px;
      height: 16px;
      margin-right: 8px;
    }

    .el-icon {
      margin-right: 8px;
      color: inherit;
    }
  }

  /* 选中状态 - 深蓝背景白色文字 */
  .el-menu-item.is-active {
    background: #0d6af0;
    color: #fff;

    &:hover {
      background: #0d6af0;
      color: #fff;
    }

    /* 选中时图标变白 */
    .el-icon {
      color: #fff;
    }
  }

  /* ===================多级菜单缩进处理==================== */

  /* 二级菜单容器 (覆盖) */
  /* 使得 二级Title=40px, 三级Item=60px */
  .el-sub-menu .el-sub-menu {
    .el-sub-menu__title {
      padding-left: 40px !important;
    }
    .el-menu-item {
      padding-left: 70px !important;
    }
  }

  /* 三级菜单容器 (覆盖) */
  /* 使得 三级Title=60px, 四级Item=80px */
  .el-sub-menu .el-sub-menu .el-sub-menu {
    .el-sub-menu__title {
      padding-left: 70px !important;
    }
    .el-menu-item {
      padding-left: 90px !important;
    }
  }

  /* 四级菜单容器 (覆盖) */
  /* 使得 四级Title=80px, 五级Item=100px */
  .el-sub-menu .el-sub-menu .el-sub-menu .el-sub-menu {
    .el-sub-menu__title {
      padding-left: 90px !important;
    }
    .el-menu-item {
      padding-left: 110px !important;
    }
  }

  /* 五级菜单容器 (覆盖) */
  /* 使得 五级Title=100px, 六级Item=120px */
  .el-sub-menu .el-sub-menu .el-sub-menu .el-sub-menu .el-sub-menu {
    .el-sub-menu__title {
      padding-left: 110px !important;
    }
    .el-menu-item {
      padding-left: 130px !important;
    }
  }

  /* 六级菜单容器 (覆盖) */
  /* 使得 六级Title=120px, 七级Item=140px */
  .el-sub-menu .el-sub-menu .el-sub-menu .el-sub-menu .el-sub-menu .el-sub-menu {
    .el-sub-menu__title {
      padding-left: 130px !important;
    }
    .el-menu-item {
      padding-left: 150px !important;
    }
  }

  /* ==================== 字体粗细控制 ==================== */

  // 一级菜单：标题和项都加粗
  & > .el-sub-menu > .el-sub-menu__title,
  & > .el-menu-item {
     font-weight: bold !important;

  }

  /* 二级菜单：标题和项都加粗 */
  .el-sub-menu > .el-menu > .el-sub-menu > .el-sub-menu__title,
  .el-sub-menu > .el-menu > .el-menu-item {
     font-weight: bold !important;

  }

  /* 三级及以上菜单：标题和项都正常 */
  /* 三级Item (两个el-sub-menu祖先) */
  .el-sub-menu .el-sub-menu .el-menu-item {
     font-weight: normal !important;
  }
  
  /* 三级Title (三个el-sub-menu祖先) */
  .el-sub-menu .el-sub-menu .el-sub-menu > .el-sub-menu__title {
     font-weight: normal !important;
  }

  /* 选中子菜单的父级标题高亮 (蓝色) */
  .el-sub-menu.is-active > .el-sub-menu__title {
    color: #0d6af0 !important;
  }

  /* 选中子菜单的父级标题图标高亮 */
  .el-sub-menu.is-active > .el-sub-menu__title .el-icon {
    color: #0d6af0 !important;
  }
}

.el-container.bg {
  background-color: #f4f4f4 !important;
  .main {
    margin: 10px 10px 10px 10px;
  }
}

.main-containt {
  height: 100%;
}

.main-pa {
  padding: 0 20px 20px 20px;
}

:deep(.el-scrollbar__view) {
  margin: 16px 18px;
}
</style>
