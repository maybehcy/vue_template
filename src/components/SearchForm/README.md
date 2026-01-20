# SearchForm 搜索表单组件

## 简介
可配置的搜索表单组件，支持 Input、Select、DatePicker 等常见表单项，支持自定义按钮配置，适用于列表页面的查询区域。

## Props

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| modelValue | 表单绑定对象 (v-model) | Object | {} |
| formItems | 表单配置项数组 | Array | [] |
| buttons | 额外按钮配置数组 | Array | [] |
| showSearchBtn | 是否显示搜索按钮 | Boolean | true |
| showResetBtn | 是否显示重置按钮 | Boolean | true |
| labelWidth | 标签宽度 | String | 'auto' |
| inline | 是否行内表单 | Boolean | true |
| loading | 搜索按钮 loading 状态 | Boolean | false |

## formItems 配置项

| 属性 | 说明 | 类型 |
| --- | --- | --- |
| label | 表单标签 | String |
| prop | 绑定的字段名 | String |
| type | 类型：input, select, date, daterange, radio, checkbox, cascader, slot | String |
| placeholder | 占位符 | String |
| options | 选项数组 [{label, value}] (适用于 select, radio, checkbox) | Array |
| props | 传递给 Element Plus 组件的原生 props | Object |
| slotName | 当 type 为 slot 时，指定 slot 名称 | String |
| hidden | 是否隐藏 | Boolean |

## buttons 配置项

| 属性 | 说明 | 类型 |
| --- | --- | --- |
| text | 按钮文字 | String |
| type | 按钮类型 (primary, success, etc.) | String |
| icon | 图标组件 (需 import) | Component |
| click | 点击回调函数 | Function |
| badge | 角标内容 (数字或字符串) | Number/String |
| plain | 是否朴素按钮 | Boolean |
| disabled | 是否禁用 | Boolean |

## Events

- `search`: 点击搜索或重置后触发，参数为当前表单数据。
- `reset`: 点击重置按钮触发。
- `update:modelValue`: 双向绑定更新。

## 使用示例

```vue
<template>
  <SearchForm
    v-model="queryParams"
    :formItems="formConfig"
    :buttons="buttonConfig"
    @search="getList"
    @reset="handleReset"
  />
</template>

<script setup>
import { reactive } from 'vue'
import SearchForm from '@/components/SearchForm/index.vue'

const queryParams = reactive({
  name: '',
  status: ''
})

const formConfig = [
  { label: '名称', prop: 'name', type: 'input' },
  { 
    label: '状态', 
    prop: 'status', 
    type: 'select', 
    options: [
      { label: '启用', value: 1 },
      { label: '禁用', value: 0 }
    ] 
  }
]

const buttonConfig = [
  { text: '新增', type: 'success', click: () => console.log('add') }
]

const getList = () => {
  console.log('Searching...', queryParams)
}
</script>
```
