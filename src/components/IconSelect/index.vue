<template>
  <div class="icon-select-container">
    <el-select
      v-model="selectedIcon"
      :placeholder="placeholder"
      filterable
      clearable
      class="icon-select"
      @change="handleChange"
      @clear="handleClear"
    >
      <template #prefix>
        <template v-if="selectedIcon">
          <!-- 如果是自定义图标（以http/https/data:开头，或者包含在customIcons列表中） -->
          <img 
            v-if="isCustomIcon(selectedIcon)" 
            :src="getCustomIconSrc(selectedIcon)" 
            class="prefix-img-icon" 
            alt="icon" 
          />
          <!-- 否则使用 Element Plus 图标 -->
          <el-icon v-else class="prefix-icon">
            <component :is="selectedIcon" />
          </el-icon>
        </template>
      </template>
      
      <!-- 自定义图标选项 -->
      <el-option-group v-if="mergedCustomIcons && mergedCustomIcons.length > 0" label="自定义图标">
        <el-option
          v-for="item in mergedCustomIcons"
          :key="item.name"
          :label="item.name"
          :value="item.name"
        >
          <div class="icon-option">
            <img :src="item.src" class="option-img-icon" alt="icon" />
            <span>{{ item.name }}</span>
          </div>
        </el-option>
      </el-option-group>

      <!-- 系统图标选项 -->
      <el-option-group label="系统图标">
        <el-option
          v-for="iconName in iconList"
          :key="iconName"
          :label="iconName"
          :value="iconName"
        >
          <div class="icon-option">
            <el-icon class="option-icon">
              <component :is="iconName" />
            </el-icon>
            <span>{{ iconName }}</span>
          </div>
        </el-option>
      </el-option-group>
    </el-select>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import useUserStore from '@/stores/useUserStore'

const props = defineProps({
  modelValue: {
    type: String,
    default: ''
  },
  placeholder: {
    type: String,
    default: '请选择图标'
  },
  // 自定义图标列表: [{ name: 'Logo', src: 'path/to/img.png' }]
  customIcons: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['update:modelValue', 'change'])

const userStore = useUserStore()

// 合并 props.customIcons 和 userStore.iconList
// 如果 props 传了就用 props，否则用 store
// 或者合并： const mergedCustomIcons = computed(() => [...userStore.iconList, ...props.customIcons])
import { computed } from 'vue'
const mergedCustomIcons = computed(() => {
  if (props.customIcons && props.customIcons.length > 0) {
    return props.customIcons
  }
  return userStore.iconList || []
})

// 获取所有系统图标名称
const iconList = Object.keys(ElementPlusIconsVue)

const selectedIcon = ref(props.modelValue)

// 监听 props 变化
watch(() => props.modelValue, (val) => {
  selectedIcon.value = val
})

// 判断是否为自定义图标
const isCustomIcon = (val) => {
  if (!val) return false
  // 1. 如果值是URL (http/https/data:)
  if (/^(http|https|data:|\/|@)/.test(val)) return true
  // 2. 如果值在 mergedCustomIcons 的 name 或 src 中
  return mergedCustomIcons.value.some(icon => icon.name === val || icon.src === val)
}

// 获取自定义图标的 src
const getCustomIconSrc = (val) => {
  // 如果 val 本身就是 url
  if (/^(http|https|data:|\/|@)/.test(val)) return val
  
  // 否则从列表中查找 src
  const icon = mergedCustomIcons.value.find(icon => icon.name === val)
  return icon ? icon.src : val
}

// 处理变更
const handleChange = (val) => {
  emit('update:modelValue', val)
  emit('change', val)
}

// 处理清除
const handleClear = () => {
  emit('update:modelValue', '')
  emit('change', '')
}

</script>

<style scoped lang="scss">
.icon-select-container {
  width: 100%;
  
  .icon-select {
    width: 100%;
  }

  .prefix-icon {
    font-size: 16px;
    color: #606266;
    display: flex;
    align-items: center;
  }
  
  .prefix-img-icon {
    width: 16px;
    height: 16px;
    object-fit: contain;
    margin-top: 3px; 
  }
}

.icon-option {
  display: flex;
  align-items: center;
  
  .option-icon {
    margin-right: 8px;
    font-size: 16px;
  }

  .option-img-icon {
    width: 16px;
    height: 16px;
    margin-right: 8px;
    object-fit: contain;
  }
}
</style>
