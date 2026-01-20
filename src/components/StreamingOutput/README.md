# StreamingOutput 组件使用文档

## 简介
StreamingOutput 是一个 Vue 3 组件，用于实现打字机效果的流式文本输出。

## 功能特性
- ✅ 流式打字机效果
- ✅ 可配置打字速度
- ✅ 支持延迟开始
- ✅ 支持暂停/继续/重置
- ✅ 完成事件回调
- ✅ 响应式文本更新

## 基础使用

### 1. 导入组件
```vue
<script setup>
import StreamingOutput from '@/components/StreamingOutput/index.vue'
</script>
```

### 2. 在模板中使用
```vue
<template>
  <StreamingOutput 
    text="这是要显示的文本内容" 
    :speed="50" 
    :delay="0"
  />
</template>
```

## Props 参数

| 参数 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `text` | String | `''` | 要显示的完整文本内容 |
| `speed` | Number | `50` | 打字速度（毫秒/字符），值越小速度越快 |
| `autoStart` | Boolean | `true` | 是否自动开始打字效果 |
| `delay` | Number | `0` | 延迟开始时间（毫秒） |

## 事件

| 事件名 | 参数 | 说明 |
|--------|------|------|
| `complete` | `displayText` | 打字完成时触发 |
| `update` | `displayText` | 每次更新文本时触发 |

## 暴露的方法

通过 `ref` 可以调用以下方法：

| 方法 | 说明 |
|------|------|
| `start()` | 开始打字效果 |
| `pause()` | 暂停打字 |
| `resume()` | 继续打字 |
| `reset()` | 重置到初始状态 |
| `complete()` | 立即完成（显示全部文本） |

## 使用示例

### 示例 1：基础使用
```vue
<template>
  <div>
    <StreamingOutput text="Hello, World!" :speed="100" />
  </div>
</template>

<script setup>
import StreamingOutput from '@/components/StreamingOutput/index.vue'
</script>
```

### 示例 2：多个文本依次显示
```vue
<template>
  <div>
    <div v-for="(item, index) in items" :key="index">
      <StreamingOutput 
        :text="item.text" 
        :speed="30" 
        :delay="index * 1000"
      />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import StreamingOutput from '@/components/StreamingOutput/index.vue'

const items = ref([
  { text: '第一段文本' },
  { text: '第二段文本' },
  { text: '第三段文本' }
])
</script>
```

### 示例 3：控制打字效果
```vue
<template>
  <div>
    <StreamingOutput 
      ref="streamRef"
      :text="text" 
      :speed="50"
      :auto-start="false"
      @complete="onComplete"
    />
    <button @click="start">开始</button>
    <button @click="pause">暂停</button>
    <button @click="resume">继续</button>
    <button @click="reset">重置</button>
    <button @click="complete">立即完成</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import StreamingOutput from '@/components/StreamingOutput/index.vue'

const streamRef = ref(null)
const text = ref('这是一段可以控制的打字机效果文本')

const start = () => streamRef.value?.start()
const pause = () => streamRef.value?.pause()
const resume = () => streamRef.value?.resume()
const reset = () => streamRef.value?.reset()
const complete = () => streamRef.value?.complete()

const onComplete = (displayText) => {
  console.log('打字完成:', displayText)
}
</script>
```

### 示例 4：监听完成事件
```vue
<template>
  <div>
    <StreamingOutput 
      :text="text" 
      :speed="50"
      @complete="handleComplete"
      @update="handleUpdate"
    />
    <p>当前进度: {{ progress }}%</p>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import StreamingOutput from '@/components/StreamingOutput/index.vue'

const text = ref('这是要显示的文本')
const progress = ref(0)

const handleUpdate = (displayText) => {
  progress.value = Math.round((displayText.length / text.value.length) * 100)
}

const handleComplete = (displayText) => {
  console.log('打字完成!', displayText)
  progress.value = 100
}
</script>
```

### 示例 5：在列表中使用（suggest.vue 实际案例）
```vue
<template>
  <div class="ContainerCard" v-for="(item, index) in listContent" :key="item.title">
    <div class="containerTitle">
      <span class="textLabel">
        <StreamingOutput 
          :text="item.title" 
          :speed="30" 
          :delay="index * 100"
        />
      </span>
    </div>
    <div class="textContainer">
      <span class="text">
        <StreamingOutput 
          :text="item.text" 
          :speed="20" 
          :delay="index * 100 + item.title.length * 30"
        />
      </span>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import StreamingOutput from '@/components/StreamingOutput/index.vue'

const listContent = ref([
  {
    title: '标题 1',
    text: '这是第一段内容...'
  },
  {
    title: '标题 2',
    text: '这是第二段内容...'
  }
])
</script>
```

## 性能优化建议

1. **合理设置速度**：根据文本长度调整 `speed` 参数，避免过长的等待时间
2. **使用延迟**：多个组件同时使用时，设置不同的 `delay` 值，避免同时开始
3. **及时清理**：组件会自动清理定时器，无需手动处理

## 样式自定义

组件本身只负责文本输出，样式完全由父组件控制：

```vue
<template>
  <span class="custom-style">
    <StreamingOutput text="自定义样式的文本" />
  </span>
</template>

<style scoped>
.custom-style {
  color: #f39b3a;
  font-size: 18px;
  font-weight: bold;
}
</style>
```

## 注意事项

1. 组件会在文本变化时自动重置并重新开始打字效果
2. 如果不需要自动开始，设置 `:auto-start="false"`
3. 延迟时间会在每次重新开始时生效
4. 组件卸载时会自动清理所有定时器

## 常见问题

**Q: 如何让文本立即显示，不要打字效果？**
A: 设置 `:speed="0"` 或者使用普通的文本绑定

**Q: 如何在打字完成后执行某些操作？**
A: 使用 `@complete` 事件监听

**Q: 多个组件如何依次显示？**
A: 使用 `delay` 参数设置不同的延迟时间，或者在 `@complete` 事件中触发下一个

**Q: 如何暂停和继续？**
A: 通过 `ref` 获取组件实例，调用 `pause()` 和 `resume()` 方法
