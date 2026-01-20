<template>
  <div class="pie-chart" :style="{ height: chartHeight }">
    <el-empty v-if="!pieConfig.data || pieConfig.data?.length == 0" description="无数据" />
    <v-chart v-else :option="option" autoresize />
    <div
      v-if="total"
      class="total-center-text"
      :style="{ left: option.series[0].center[0], top: option.series[0].center[1] }"
    >
      <div
        v-if="pieConfig.data && pieConfig.data.length > 0"
        class="value"
        v-html="`${computeTotal ? totalValue : noComputeTotalValue}${unit}`"
      ></div>
      <div v-if="pieConfig.data && pieConfig.data.length > 0" class="label">{{ totalName }}</div>
    </div>
  </div>
</template>

<script setup>
import { merge } from '@/utils/utils'

const props = defineProps({
  // 单位
  unit: {
    type: String,
    default: ''
  },
  // 圈中的w文本
  totalName: {
    type: String,
    default: '完成率'
  },
  // 是否需要计算中间文本
  computeTotal: {
    type: Boolean,
    default: true
  },
  // 是否需要计算中间文本
  noComputeTotalValue: {
    type: String,
    default: ''
  },
  // 是否显示统计
  total: [Number, Boolean],
  // 高
  height: {
    type: [String, Number],
    default: '100%'
  },
  // legend 显示对应 value
  showLegendValue: Boolean,
  // 饼图配置 {radius,center,data}
  pieConfig: Object,
  // 合并 除了 series 以外的 option，用于覆盖，优先级最高
  mergeOption: {
    type: Object
  }
})

const chartHeight = computed(() => {
  return typeof props.height === 'string' ? props.height : `${props.height}px`
})
const option = computed(() => {
  const optionBaseConfig = {
    tooltip: {
      trigger: 'item',
      formatter: (p) => {
        return `${p.marker}${p.name}</br> ${p.value}${props.unit} 占比 ${p.data?.percent || p.percent}%`
      }
    },
    legend: {
      top: 'center',
      right: '5%',
      itemGap: 5,
      icon: 'circle',
      orient: 'vertical',
      tooltip: {
        show: true
      },
      formatter: (name) => {
        let value = ''
        if (props.showLegendValue && props.pieConfig.data && Array.isArray(props.pieConfig.data)) {
          const item = props.pieConfig.data.find((v) => v.name === name)
          value = item ? item.value : '-'
        }
        if (name.length > 8) {
          name = name.slice(0, 8) + '...'
        }

        return name + ' ' + value
      }
    },
    series: [
      merge(
        {
          type: 'pie',
          center: ['50%', '50%'],
          radius: ['40%', '60%'],
          avoidLabelOverlap: false,
          itemStyle: {
            borderRadius: 3,
            borderColor: '#fff',
            borderWidth: 2
          },
          label: {
            show: false,
            formatter: `{b}{c}${props.unit || ''}\n`
          },
          emphasis: {
            show: true
          },
          labelLine: {
            show: true
          }
        },
        props.pieConfig
      )
    ]
  }
  return merge(optionBaseConfig, { ...props.mergeOption })
})
const totalValue = computed(() => {
  if (typeof props.total === 'number') {
    return props.total
  }
  return option.value.series[0].data.reduce((a, b) => a + (isNaN(b.value) ? 0 : Number(b.value)), 0)
})
</script>

<style scoped lang="scss">
.pie-chart {
  position: relative;
}
.total-center-text {
  position: absolute;
  transform: translate(-50%, -50%);
  text-align: center;
  .label {
    font-size: 14px;
    font-family:
      PingFang SC,
      PingFang SC-400;
    font-weight: 400;
    text-align: center;
    color: #999999;
    line-height: 12px;
    margin-bottom: 6px;
  }
  .value {
    font-size: 20px;
    font-family:
      PingFang SC,
      PingFang SC-500;
    font-weight: 500;
    text-align: center;
    color: #333333;
  }
}
</style>
