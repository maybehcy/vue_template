<template>
  <div class="error-page-container">
    <div class="error-content">
      <img src="../../assets/common/401.gif" alt="404" class="error-image" />
      <div class="text-section">
        <h1 class="error-code">404错误!</h1>
        <h2 class="error-title">找不到网页!</h2>
        <p class="error-description">
          对不起，您正在寻找的页面不存在。尝试检查URL的错误，然后按浏览器上的刷新按钮或尝试在我们的应用程序中找到其他内容。
        </p>
        <el-button type="primary" round class="back-button" @click="goHome">返回</el-button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const goHome = () => {
  router.go(-1)
}
</script>

<style scoped lang="scss">
.error-page-container {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  width: 100%;
  background-color: white;

  .error-content {
    display: flex;
    align-items: center;

    .error-image {
      width: 600px;
      margin-right: 5rem;
    }

    .text-section {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      max-width: 400px;

      .error-code {
        color: #006ae0;
        font-size: 2.25rem;
        font-weight: bold;
        margin-bottom: 1rem;
      }

      .error-title {
        color: #333;
        font-size: 1.25rem;
        font-weight: bold;
        margin-bottom: 1rem;
      }

      .error-description {
        color: #999;
        font-size: 0.875rem;
        margin-bottom: 2rem;
        line-height: 1.5rem;
      }

      .back-button {
        padding-left: 2rem;
        padding-right: 2rem;
      }
    }
  }
}
</style>
