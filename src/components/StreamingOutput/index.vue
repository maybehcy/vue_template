<template>
  <span class="streaming-output">
    <span v-if="isLoading" class="loading-state">
      <span class="loading-text">思考中</span>
      <span class="loading-dots">
        <span class="dot"></span>
        <span class="dot"></span>
        <span class="dot"></span>
      </span>
    </span>
    <span v-else>{{ displayText }}</span>
  </span>
</template>

<script setup>
import { ref, watch, onMounted, onBeforeUnmount, computed } from 'vue'

const props = defineProps({
  // 要显示的完整文本
  text: {
    type: String,
    default: ''
  },
  // 打字速度（毫秒/字符）
  speed: {
    type: Number,
    default: 50
  },
  // 是否自动开始
  autoStart: {
    type: Boolean,
    default: true
  },
  // 延迟开始时间（毫秒）
  delay: {
    type: Number,
    default: 0
  },
  // 是否显示加载状态
  loading: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['complete', 'update'])

const displayText = ref('')
const currentIndex = ref(0)
let timer = null
let delayTimer = null

// 计算是否显示加载状态
const isLoading = computed(() => {
  return props.loading || (!props.text && !displayText.value)
})

// 开始打字机效果
const start = () => {
  if (!props.text) return

  const typeNextChar = () => {
    if (currentIndex.value < props.text.length) {
      displayText.value += props.text[currentIndex.value]
      currentIndex.value++
      emit('update', displayText.value)
      timer = setTimeout(typeNextChar, props.speed)
    } else {
      emit('complete', displayText.value)
    }
  }

  if (props.delay > 0) {
    delayTimer = setTimeout(typeNextChar, props.delay)
  } else {
    typeNextChar()
  }
}

// 重置
const reset = () => {
  clearTimeout(timer)
  clearTimeout(delayTimer)
  displayText.value = ''
  currentIndex.value = 0
}

// 暂停
const pause = () => {
  clearTimeout(timer)
  clearTimeout(delayTimer)
}

// 继续
const resume = () => {
  start()
}

// 立即完成
const complete = () => {
  clearTimeout(timer)
  clearTimeout(delayTimer)
  displayText.value = props.text
  currentIndex.value = props.text.length
  emit('complete', displayText.value)
}

// 监听文本变化
watch(
  () => props.text,
  (newText) => {
    reset()
    if (newText && props.autoStart) {
      start()
    }
  },
  { immediate: true }
)

// 组件挂载时自动开始
onMounted(() => {
  if (props.text && props.autoStart) {
    start()
  }
})

// 组件卸载时清理定时器
onBeforeUnmount(() => {
  clearTimeout(timer)
  clearTimeout(delayTimer)
})

// 暴露方法供父组件调用
defineExpose({
  start,
  reset,
  pause,
  resume,
  complete
})
</script>

<style lang="scss" scoped>
.streaming-output {
  display: inline;

  .loading-state {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    color: #666;

    .loading-text {
      font-size: 14px;
    }

    .loading-dots {
      display: inline-flex;
      align-items: center;
      gap: 3px;

      .dot {
        display: inline-block;
        width: 4px;
        height: 4px;
        background-color: #666;
        border-radius: 50%;
        animation: dotBounce 1.4s infinite ease-in-out both;

        &:nth-child(1) {
          animation-delay: -0.32s;
        }

        &:nth-child(2) {
          animation-delay: -0.16s;
        }

        &:nth-child(3) {
          animation-delay: 0s;
        }
      }
    }
  }

  // 可选:添加光标闪烁效果
  &::after {
    content: '';
    // 如果需要光标效果,取消下面的注释
    // content: '|';
    // animation: blink 1s infinite;
  }
}

@keyframes dotBounce {
  0%,
  80%,
  100% {
    transform: scale(0);
    opacity: 0.5;
  }
  40% {
    transform: scale(1);
    opacity: 1;
  }
}

@keyframes blink {
  0%,
  50% {
    opacity: 1;
  }
  51%,
  100% {
    opacity: 0;
  }
}
</style>
