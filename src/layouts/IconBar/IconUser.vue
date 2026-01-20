<template>
  <div class="flex items-center">
    <div class="user flex items-end ml-70px">
      <el-dropdown class="mb-5px">
        <span class="mt-1 ml-1 leading-24px" style="color: #fff;">{{ userStore.userName || '-' }}</span>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item @click="logoutApp">退出登录</el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { Search } from '@element-plus/icons-vue'
import useUserStore from '@/stores/useUserStore'


const userStore = useUserStore()
const router = useRouter()

async function logoutApp() {
  await userStore.logoutApp()
  setTimeout(() => {
    localStorage.clear()
    router.replace({ path: '/login' })
  }, 1000)
}
</script>

<style scoped lang="scss">
.el-select {
  :deep(.el-select__wrapper) {
    background: rgba(120, 174, 250, 0.2);
    border-radius: 19px;
    box-shadow: none;
    border: 1px solid #dce5f7;

    .el-select__selected-item {
      font-size: 14px;
      color: #ffffff;
      line-height: 18px;
      text-align: center;
    }

    .el-select__caret {
      // color: #fff;
    }
  }
}

.el-input {
  :deep(.el-input__wrapper) {
    background: rgba(120, 174, 250, 0.2);
    border-radius: 19px;

    box-shadow: none;
    border: 1px solid #dce5f7;

    .el-input__inner {
      // color: #fff;
    }

    .el-input__suffix {
      color: #fff;
    }
  }
}

.shu {
  width: 0px;
  height: 17px;
  border: 1px solid rgba(255, 255, 255, 0.5);
}

.user {
  position: relative;
  font-size: 18px;
  font-weight: 500;
  color: #ffffff;

  &:before {
    display: inline-block;
    content: ' ';
    position: absolute;
    background: red;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    left: -40px;
    top: 0px;
    background: url('../images/user.png') no-repeat;
    background-size: 100% 100%;
    background-color: #e3e3e3;
  }
}

.el-form-item {
  margin-bottom: 30px;
}
</style>
