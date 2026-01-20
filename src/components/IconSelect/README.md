# IconSelect 图标选择器

## 简介
基于 Element Plus 的图标选择器组件，支持搜索、预览、清空。选择后返回图标名称字符串（如 `Edit`, `Delete`）。

## Props

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| modelValue | 绑定的图标名称 (v-model) | String | '' |
| placeholder | 占位符 | String | '请选择图标' |

## Events

- `update:modelValue`: 绑定值更新
- `change`: 选中值改变时触发

## 使用示例

```vue
<template>
  <IconSelect v-model="currentIcon" @change="handleIconChange" />
</template>

<script setup>
import { ref } from 'vue'
import IconSelect from '@/components/IconSelect/index.vue'

const currentIcon = ref('Edit')

const handleIconChange = (val) => {
  console.log('Selected Icon:', val)
}
</script>
```

## 注意事项
该组件依赖 `@element-plus/icons-vue`，请确保项目中已正确全局注册图标组件，或者组件内部局部注册（本组件通过 `<component :is="iconName" />` 动态渲染，通常在 `main.js` 中全局注册所有图标后可直接使用名称渲染，但在本组件内部我们也通过 `import *` 获取了所有组件对象，Vue 3 的 `<component :is="...">` 支持直接传入组件对象或已注册的组件名。

本组件的 `el-option` 中使用了 `component :is="iconName"`，如果 `iconName` 是字符串，Vue 会去查找全局注册的组件。为了保证图标一定能显示，建议在 `main.js` 中全局注册所有 Element Plus 图标。

### 全局注册示例 (main.js)
```javascript
import * as ElementPlusIconsVue from '@element-plus/icons-vue'

const app = createApp(App)
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}
```
