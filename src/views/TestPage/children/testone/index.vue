<template>
  <div class="container">
    <el-card class="box-card mb-4">
      <template #header>
        <div class="card-header">
          <span>SearchForm 组件测试</span>
        </div>
      </template>
      <!-- 搜索表单 -->
      <SearchForm
        v-model="queryParams"
        :formItems="formConfig"
        :buttons="buttonConfig"
        @search="handleSearch"
        @reset="handleReset"
      />
    </el-card>

    <el-card class="box-card mb-4">
      <template #header>
        <div class="card-header">
          <span>IconSelect 组件测试</span>
        </div>
      </template>
      <div class="demo-section">
        <div class="demo-item">
          <span class="label">当前选择图标:</span>
          <span class="value">{{ selectedIcon || '未选择' }}</span>
        </div>
        <div class="demo-item" style="width: 300px">
          <IconSelect v-model="selectedIcon" @change="handleIconChange" />
        </div>
      </div>
    </el-card>

    <el-card class="box-card mb-4">
      <template #header>
        <div class="card-header">
          <span>Tinymce 组件测试</span>
        </div>
      </template>
      <div class="demo-section">
        <Tinymce v-model="tinymceContent" width="100%" :height="600" />
        <div class="mt-4">
          <h4>内容预览:</h4>
          <div class="preview-box" v-html="tinymceContent"></div>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import SearchForm from '@/components/SearchForm/index.vue'
import IconSelect from '@/components/IconSelect/index.vue'
import Tinymce from '@/components/Tinymce/index.vue'
import { Plus, Download } from '@element-plus/icons-vue'

// --- SearchForm 逻辑 ---
// 1. 查询参数
const queryParams = reactive({
  keyword: '',
  type: '',
  date: '',
  dateRange: []
})

// 2. 表单配置
const formConfig = [
  {
    label: '关键字',
    prop: 'keyword',
    type: 'input',
    placeholder: '请输入关键字',
    width: '400px'
  },
  {
    label: '类型',
    prop: 'type',
    type: 'select',
    width: '400px',
    options: [
      { label: '类型A', value: 'A' },
      { label: '类型B', value: 'B' }
    ]
  },
  {
    label: '日期',
    prop: 'date',
    type: 'date'
  },
  {
    label: '日期范围',
    prop: 'dateRange',
    type: 'daterange',
    width: '500px'
  }
]

// 3. 按钮配置
const buttonConfig = [
  {
    text: '新增',
    type: 'success',
    icon: Plus,
    click: () => {
      console.log('点击了新增')
    }
  },
  {
    text: '导出',
    icon: Download,
    click: () => {
      console.log('点击了导出')
    }
  }
]

// 5. 事件处理
const handleSearch = () => {
  console.log('搜索参数:', queryParams)
  // 这里调用接口获取列表数据
}

const handleReset = () => {
  console.log('重置了表单')
  // 重置后的逻辑，SearchForm 组件内部已经清空了 queryParams
  handleSearch()
}

// --- IconSelect 逻辑 ---
const selectedIcon = ref('Edit')

const handleIconChange = (val) => {
  console.log('图标改变:', val)
}

// --- Tinymce 逻辑 ---
const tinymceContent = ref('<p>Hello Tinymce</p>')
</script>

<style scoped lang="scss">
.container {
  width: 100%;
  height: 100%;

  .box-card {
    width: 100% !important;
  }
}

.mb-4 {
  margin-bottom: 20px;
}

.mt-4 {
  margin-top: 20px;
}

.preview-box {
  padding: 10px;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  background-color: #fafafa;
  min-height: 50px;
}

.demo-section {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.demo-item {
  display: flex;
  align-items: center;
  gap: 10px;
  
  .label {
    font-weight: bold;
    color: #606266;
  }
  
  .value {
    color: #409eff;
  }
}
</style>
