<template>
  <div class="login-container">
    <div class="login-box">
      <!-- 左侧欢迎区域 -->
      <div class="welcome-section">
        <div class="welcome-content">
          <h1 class="welcome-title">欢迎登录</h1>
          <h2 class="welcome-subtitle">项目管理平台</h2>
        </div>
      </div>

      <!-- 右侧登录表单区域 -->
      <div class="form-section">
        <h2 class="login-title">登录</h2>
        <el-form :model="loginForm" @submit.prevent="handleLogin" :rules="rules" ref="loginFormRef" class="login-form">
          <el-form-item prop="username">
            <el-input v-model="loginForm.username" placeholder="请输入用户名" :prefix-icon="User" size="large"></el-input>
          </el-form-item>
          <el-form-item prop="password">
            <el-input v-model="loginForm.password" type="password" placeholder="请输入登录密码" :prefix-icon="Lock"
              show-password size="large"></el-input>
          </el-form-item>
          <el-form-item>
            <el-button class="login-button" type="primary" :loading="loading" @click="handleLogin"
              size="large">登录</el-button>
          </el-form-item>
        </el-form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { User, Lock } from '@element-plus/icons-vue'
import http from '@/utils/http'
import useUserStore from '@/stores/useUserStore'
import { base64 } from '@/utils/encryption'

const loginForm = ref({
  username: '',
  password: ''
})

const loading = ref(false)
const loginFormRef = ref()
const router = useRouter()
const rememberPassword = ref(false)

const rules = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }]
}

// 从本地存储获取登录信息
const getLoginInfo = () => {
  const loginInfo = localStorage.getItem('loginInfo')
  if (loginInfo) {
    try {
      const decryptedInfo = JSON.parse(loginInfo)
      loginForm.value.username = decryptedInfo.username
      loginForm.value.password = decryptedInfo.password
      rememberPassword.value = true
    } catch (error) {
      console.error('获取登录信息失败:', error)
      localStorage.removeItem('loginInfo')
    }
  }
}

const login=async()=>{
return {
  userName: loginForm.value.username,
  password: loginForm.value.password,
  userId: 1,
  token:'admintokenwqwdwfqwdqdqfdgfdfgr#ewwefew$wffwwfewffregergergwergerg'
}
}

const handleLogin = async () => {
  if (!loginFormRef.value) return
  loginFormRef.value.validate((valid) => {
    if (valid) {
      loading.value = true
      const loginData = {
        username: loginForm.value.username,
        password: loginForm.value.password
      }
      // 这里使用 Base64 加密密码
      login().then(async data => {
        loading.value = false
        const userStore = useUserStore()
        userStore.setUserInfo(data)
        if (userStore.token) {
          userStore.isRoutesAdded = false
          if (!userStore.isRoutesAdded) {
            await userStore.addRoutes()
            // 跳转第一个路由
            const firstPath = userStore.findFirstRoute()
            console.log(firstPath,"=======================")
            if (firstPath) {
              router.push(firstPath)
            } else {
              router.push('/')
            }

            ElMessage.success('登录成功')
          }
        } else {
          ElMessage.error('登录失败')
        }
      }).catch(err=>{
        loading.value = false
        ElMessage.error(err.message||'登录失败')
      })


    }
  })
}

onMounted(() => {
  getLoginInfo()
})
</script>

<style scoped>
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background-image: url('./images/login-bg.png');
  background-repeat: no-repeat;
  background-size: 100% 100%;
  position: relative;
  overflow: hidden;
}

.login-box {
  display: flex;
  width: 962px;
  height: 582px;
  background-image: url('./images/content-bg.png');
  background-repeat: no-repeat;
  background-size: 100% 100%;
  overflow: hidden;
}

/* 左侧欢迎区域 */
.welcome-section {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
}

.welcome-content {
  position: relative;
  z-index: 1;
  text-align: center;
  padding: 30px;
}

.welcome-title {
  font-size: 46px;
  font-family:
    Alibaba PuHuiTi 2,
    Alibaba PuHuiTi 2-400;
  font-weight: 400;
  text-align: center;
  color: #4d7ae8;
  letter-spacing: 8px;
}

.welcome-subtitle {
  font-size: 32px;
  font-family:
    Alibaba PuHuiTi 2,
    Alibaba PuHuiTi 2-400;
  font-weight: 400;
  color: #4d7ae8;
}

/* 右侧表单区域 */
.form-section {
  width: 480px;
  padding: 60px 80px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.login-title {
  font-size: 32px;
  color: #4285f4;
  margin: 0 0 50px 0;
  text-align: center;
  font-weight: 400;
}

.login-form {
  width: 100%;
}

.login-form :deep(.el-input__wrapper) {
  border-radius: 8px;
  padding: 12px 15px;
  box-shadow: none;
  border: 1px solid #e0e0e0;
  transition: all 0.3s;
}

.login-form :deep(.el-input__wrapper:hover) {
  border-color: #4285f4;
}

.login-form :deep(.el-input__wrapper.is-focus) {
  border-color: #4285f4;
  box-shadow: 0 0 0 2px rgba(66, 133, 244, 0.1);
}

.login-form :deep(.el-input__inner) {
  font-size: 15px;
}

.login-form :deep(.el-input__prefix) {
  font-size: 18px;
  color: #9e9e9e;
}

.login-form :deep(.el-checkbox__label) {
  color: #4285f4;
  font-size: 14px;
}

.login-form :deep(.el-checkbox__inner) {
  border-radius: 4px;
}

.login-form :deep(.el-checkbox__input.is-checked .el-checkbox__inner) {
  background-color: #4285f4;
  border-color: #4285f4;
}

.login-button {
  width: 100%;
  border-radius: 25px;
  height: 50px;
  font-size: 16px;
  font-weight: 500;
  background: linear-gradient(90deg, #4285f4 0%, #5e97f6 100%);
  border: none;
  margin-top: 10px;
  transition: all 0.3s;
}

.login-button:hover {
  background: linear-gradient(90deg, #5e97f6 0%, #4285f4 100%);
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(66, 133, 244, 0.3);
}

.login-button:active {
  transform: translateY(0);
}

/* 响应式调整 */
@media (max-width: 1200px) {
  .login-box {
    width: 90%;
    max-width: 900px;
  }

  .form-section {
    padding: 40px 60px;
  }
}

@media (max-width: 768px) {
  .login-box {
    flex-direction: column;
    height: auto;
  }

  .welcome-section {
    min-height: 200px;
  }

  .welcome-title {
    font-size: 32px;
  }

  .welcome-subtitle {
    font-size: 20px;
  }
}
</style>
