<template>
  <div class="search-form-container">
    <el-form
      ref="formRef"
      :model="modelValue"
      :label-width="labelWidth"
      class="search-form"
      :inline="inline"
    >
      <template v-for="(item, index) in formItems" :key="item.prop || index">
        <el-form-item
          :label="item.label"
          :prop="item.prop"
          :style="{ minWidth: item.width || '200px', marginRight: '10px' }"
          v-if="!item.hidden"
        >
          <!-- 插槽自定义 -->
          <slot
            v-if="item.type === 'slot'"
            :name="item.slotName || item.prop"
            :item="item"
            :model="modelValue"
          ></slot>

          <!-- 输入框 -->
          <el-input
            v-else-if="item.type === 'input'"
            v-model="modelValue[item.prop]"
            :placeholder="item.placeholder || '请输入' + item.label"
            :clearable="item.clearable !== false"
            v-bind="item.props"
            @keyup.enter="handleSearch"
          />

          <!-- 下拉选择 -->
          <el-select
            v-else-if="item.type === 'select'"
            v-model="modelValue[item.prop]"
            :placeholder="item.placeholder || '请选择' + item.label"
            :clearable="item.clearable !== false"
            :filterable="item.filterable !== false"
            v-bind="item.props"
            @change="item.change && item.change($event)"
          >
            <el-option
              v-for="opt in item.options"
              :key="opt.value"
              :label="opt.label"
              :value="opt.value"
              :disabled="opt.disabled"
            />
          </el-select>

          <!-- 日期选择 -->
          <el-date-picker
            v-else-if="item.type === 'date' || item.type === 'daterange' || item.type === 'datetime' || item.type === 'datetimerange' || item.type === 'month' || item.type === 'year'"
            v-model="modelValue[item.prop]"
            :type="item.type"
            :placeholder="item.placeholder || '请选择日期'"
            :start-placeholder="item.startPlaceholder || '开始日期'"
            :end-placeholder="item.endPlaceholder || '结束日期'"
            :value-format="item.valueFormat || 'YYYY-MM-DD'"
            :clearable="item.clearable !== false"
            v-bind="item.props"
            @change="item.change && item.change($event)"
          />

          <!-- 单选框 -->
          <el-radio-group
            v-else-if="item.type === 'radio'"
            v-model="modelValue[item.prop]"
            v-bind="item.props"
            @change="item.change && item.change($event)"
          >
            <el-radio
              v-for="opt in item.options"
              :key="opt.value"
              :label="opt.value"
            >
              {{ opt.label }}
            </el-radio>
          </el-radio-group>

           <!-- 多选框 -->
           <el-checkbox-group
            v-else-if="item.type === 'checkbox'"
            v-model="modelValue[item.prop]"
            v-bind="item.props"
            @change="item.change && item.change($event)"
          >
            <el-checkbox
              v-for="opt in item.options"
              :key="opt.value"
              :label="opt.value"
            >
              {{ opt.label }}
            </el-checkbox>
          </el-checkbox-group>

          <!-- 级联选择 -->
          <el-cascader
            v-else-if="item.type === 'cascader'"
            v-model="modelValue[item.prop]"
            :options="item.options"
            :placeholder="item.placeholder || '请选择'"
            :clearable="item.clearable !== false"
            v-bind="item.props"
             @change="item.change && item.change($event)"
          />
        </el-form-item>
      </template>

      <!-- 按钮区域 -->
      <el-form-item class="search-btns">
        <slot name="buttons">
          <!-- 默认搜索和重置 -->
          <el-button v-if="showSearchBtn" type="primary" :icon="Search" @click="handleSearch" :loading="loading">
            搜索
          </el-button>
          <el-button v-if="showResetBtn" :icon="Refresh" @click="handleReset">
            重置
          </el-button>
          
          <!-- 配置的额外按钮 -->
          <template v-for="(btn, index) in buttons" :key="index">
             <el-badge :value="btn.badge" :hidden="!btn.badge" class="btn-badge-item" style="margin-left: 12px;">
                <el-button
                  :type="btn.type || 'primary'"
                  :icon="btn.icon"
                  :plain="btn.plain"
                  :disabled="btn.disabled"
                  @click="btn.click && btn.click()"
                >
                  {{ btn.text }}
                </el-button>
             </el-badge>
          </template>
        </slot>
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { Search, Refresh } from '@element-plus/icons-vue'

const props = defineProps({
  // 表单绑定值
  modelValue: {
    type: Object,
    default: () => ({})
  },
  // 表单配置项
  formItems: {
    type: Array,
    default: () => []
  },
  // 按钮配置
  buttons: {
    type: Array,
    default: () => []
  },
  // 是否显示默认搜索按钮
  showSearchBtn: {
    type: Boolean,
    default: true
  },
  // 是否显示默认重置按钮
  showResetBtn: {
    type: Boolean,
    default: true
  },
  // 标签宽度
  labelWidth: {
    type: String,
    default: 'fit-content'
  },
  // 是否行内显示
  inline: {
    type: Boolean,
    default: true
  },
  // 搜索 loading
  loading: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['update:modelValue', 'search', 'reset'])

const formRef = ref(null)

// 搜索
const handleSearch = () => {
  emit('search', props.modelValue)
}

// 重置
const handleReset = () => {
  if (!formRef.value) return
  formRef.value.resetFields()
  emit('reset')
  // 重置后通常也触发一次搜索
  emit('search', props.modelValue)
}

// 暴露给父组件的方法
defineExpose({
  formRef,
  handleSearch,
  handleReset
})
</script>

<style scoped lang="scss">
.search-form-container {
  background-color: #fff;
  margin-bottom: 20px;
  border-radius: 4px;
  
  :deep(.el-form-item) {
    margin-right: 20px !important;
  }
  
  /* 修复 badge 在按钮上的样式问题 */
  .btn-badge-item {
     :deep(.el-badge__content) {
        z-index: 10;
     }
  }
}
</style>
