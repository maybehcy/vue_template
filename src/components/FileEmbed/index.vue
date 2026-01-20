<template>
  <div class="file-container" v-loading="loading" element-loading-text="加载中...">
    <div v-if="!sourceFile" class="empty-container">
      <el-empty description="暂无预览文件" />
    </div>
    <template v-else>
      <VuePdfEmbed v-if="isPdf" ref="pdfRef" :source="sourceFile" @loaded="onLoaded" @loading-failed="onLoadFailed" />
      <iframe v-else-if="isHtml" :src="sourceFile" class="html-viewer" @load="onLoaded" @error="onLoadFailed"></iframe>
      <vue-office-docx
        v-else-if="isWord && !renderError"
        :src="sourceFile"
        class="word-viewer"
        @rendered="onWordRendered"
        @error="onWordError"
      />
      <vue-office-excel
        v-else-if="isExcel && !renderError"
        :src="sourceFile"
        class="excel-viewer"
        @rendered="onExcelRendered"
        @error="onExcelError"
      />
      <div v-else class="unsupported-type">
        <el-result
          icon="warning"
          :title="renderError ? '预览失败' : '不支持预览'"
          :sub-title="
            renderError
              ? isDocBinary
                ? '该文件为 .doc (Word 97-2003) 二进制格式，暂不支持直接在线预览。建议将其转换为 .docx 格式后再试。'
                : '文件内容解析失败，请尝试下载后查看'
              : '目前不支持 .' + fileType + ' 格式的在线预览，请下载后查看'
          "
        >
          <template #extra>
            <el-button type="primary" @click="handleDownload">下载文件</el-button>
            <el-button v-if="renderError" @click="retryRender">重试</el-button>
          </template>
        </el-result>
      </div>
    </template>
  </div>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import VuePdfEmbed from 'vue-pdf-embed'
import VueOfficeDocx from '@vue-office/docx'
import VueOfficeExcel from '@vue-office/excel'
import { ElMessage } from 'element-plus'
import '@vue-office/docx/lib/index.css'
import '@vue-office/excel/lib/index.css'

const props = defineProps({
  title: {
    type: String,
    default: ''
  },
  sourceFile: {
    type: String,
    default: ''
  },
  fileType: {
    type: String,
    default: 'pdf'
  }
})

const renderError = ref(false)
const loading = ref(!!props.sourceFile)

// 监听源文件变化，重置错误状态
watch(
  () => props.sourceFile,
  (val) => {
    renderError.value = false
    loading.value = !!val
  }
)

const onLoaded = () => {
  loading.value = false
}

const onLoadFailed = () => {
  loading.value = false
  renderError.value = true
}

const onWordRendered = () => {
  loading.value = false
}

const onWordError = () => {
  loading.value = false
  renderError.value = true
}

const onExcelRendered = () => {
  loading.value = false
}

const onExcelError = () => {
  loading.value = false
  renderError.value = true
}

const isDocBinary = computed(() => {
  return props.fileType.toLowerCase() === 'doc' || props.fileType === 'application/msword'
})

const isPdf = computed(() => {
  return !props.fileType || props.fileType === 'pdf' || props.fileType === 'application/pdf'
})

const isHtml = computed(() => {
  return props.fileType === 'html' || props.fileType === 'text/html'
})

const isExcel = computed(() => {
  const type = props.fileType.toLowerCase()
  return (
    type === 'xlsx' ||
    type === 'xls' ||
    type === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' ||
    type === 'application/vnd.ms-excel'
  )
})

const isWord = computed(() => {
  const type = props.fileType.toLowerCase()
  return (
    type === 'docx' ||
    type === 'doc' ||
    type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
    type === 'application/msword'
  )
})

const retryRender = () => {
  renderError.value = false
}

const handleDownload = () => {
  if (!props.sourceFile || props.sourceFile === '#') {
    ElMessage.warning('暂无下载地址')
    return
  }
  const link = document.createElement('a')
  link.href = props.sourceFile
  link.download = props.title || `file.${props.fileType}`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

// 处理sourceFile，截取端口号后面的部分并拼接到环境变量
// const processedSourceFile = computed(() => {
//   if (!props.sourceFile) return ''
//
//   try {
//     // 使用正则表达式匹配端口号后面的路径部分
//     // 匹配格式：http://ip:port/path...
//     const match = props.sourceFile.match(/^https?:\/\/[^:]+:\d+(\/.*)/);
//     if (match && match[1]) {
//       // 拼接环境变量和路径
//       return import.meta.env.VITE_MINIO_URL + match[1]
//     }
//     // 如果没有匹配到，返回原始值
//     return props.sourceFile
//   } catch (error) {
//     console.error('处理sourceFile出错:', error)
//     return props.sourceFile
//   }
// })

// const pdfFile = ref('')
// const getPdfFile = () => {
//   http.get('/api/v1/documents/part/19').then(res => {
//     console.log(res)
//     pdfFile.value = res
//   })
// }
//
// watch(() => fileDialog.value, (val) => {
//   if(val){
//     getPdfFile()
//   }
// }, { immediate: true })
</script>

<style scoped lang="scss">
.file-container {
  padding: 0;
  width: 100%;
  min-height: 600px;
  display: flex;
  flex-direction: column;
  /* 移除 height: 100% 和 overflow: hidden，允许内容自然撑开高度 */
  height: auto;
  overflow: visible;

  :deep(.el-loading-spinner) {
    top: 50%;

    // 隐藏转圈的 spinner，只显示文字
    .circular {
      display: none;
    }
  }
}

.empty-container {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
}

.html-viewer {
  width: 100%;
  min-height: 600px;
  height: 100%;
  border: none;
  background: #fff;
  display: block;
  box-sizing: border-box;
  /* 允许内容撑满容器，防止内容被裁剪 */
  overflow: auto;
  /* 适配父容器高度 */
  /* 兼容部分页面父容器高度不足时自动撑开 */
  max-height: 100vh;
}
.excel-viewer {
  width: 100%;
  height: auto;
  background: #fff;
  padding: 16px;
  box-sizing: border-box;
}
.word-viewer {
  width: 100%;
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  background: #fff;
  padding: 16px;
  box-sizing: border-box;

  // 确保Word内容占满容器宽度
  :deep(.docx-wrapper) {
    width: 100% !important;
    max-width: 100% !important;
    min-width: 100% !important;
    margin: 0 !important;
    padding: 0 !important;
  }

  // Word文档主体容器
  :deep(.docx) {
    width: 100% !important;
    max-width: 100% !important;
    box-shadow: none !important;
    padding: 0 !important;
  }

  // 页面容器
  :deep(section) {
    width: 100% !important;
    max-width: 100% !important;
    margin: 0 !important;
    padding: 20px !important;
    box-sizing: border-box !important;
  }

  // 确保article容器占满宽度
  :deep(article) {
    width: 100% !important;
    max-width: 100% !important;
    margin: 0 !important;
  }

  // 确保表格自适应
  :deep(table) {
    width: 100% !important;
    max-width: 100% !important;
    table-layout: auto;
  }

  // 确保图片自适应
  :deep(img) {
    max-width: 100% !important;
    height: auto !important;
  }

  // 段落和文本容器
  :deep(p),
  :deep(div) {
    max-width: 100%;
    word-wrap: break-word;
    word-break: break-word;
  }
}
.unsupported-type {
  padding: 20px;
  text-align: center;
  color: #666;
}
</style>
