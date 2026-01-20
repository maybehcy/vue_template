<template>
  <div class="line-bar-chart" :style="{ height: chartHeight }">
    <el-empty v-if="isEmpty" description="无数据" />
    <v-chart v-else :option="option" autoresize />
  </div>
</template>

<script setup>
import { merge } from '@/utils/utils'
import dayjs from 'dayjs'
const props = defineProps({
  xAxis: {
    type: Array,
    default: () => []
  },
  series: {
    type: Array,
    default: () => []
  },
  // yAxis 单位
  unit: {
    type: [String, Array],
    default: () => []
  },
  // x轴旋转
  xRotate: {
    type: Number,
    default: () => 0 // 320
  },
  // 合并 除了 series 以外的 option，用于覆盖，优先级最高
  mergeOption: {
    type: Object
  },
  // 高
  height: {
    type: [String, Number],
    default: '100%'
  },
  grid: {
    type: Object,
    default: () => {
      return {
        top: 35,
        left: 50,
        right: 20,
        bottom: 65
      }
    }
  },
  tooltipFormatter: Function,
  tooltip: {
    type: Object,
    default: () => {}
  },
  dataZoom: {
    type: Object,
    default: () => {}
  },
  xInterval: {
    type: [Number, String],
    default: 'auto'
  },
  yPadding: {
    type: Array,
    default: () => [
      [0, 0, 0, -35],
      [0, 0, 0, 10]
    ]
  }
})

const chartHeight = computed(() => {
  return typeof props.height === 'string' ? props.height : `${props.height}px`
})

const isEmpty = computed(() => {
  return (
    props.xAxis.length == 0 && (props.series.length == 0 || props.series.every((v) => !v.data || v.data.length == 0))
  )
})

const option = computed(() => {
  const units = typeof props.unit == 'string' ? [props.unit] : props.unit
  const legends = props.series.map((v) => v.name).filter((v) => v)
  const isDateXdata = props.xAxis.every((v) => isValidDateFormat(v))

  const optionBaseConfig = {
    tooltip: {
      trigger: 'axis',
      formatter: function (params) {
        if (props.tooltipFormatter) {
          return props.tooltipFormatter(params)
        }
        let relVal = params[0].name
        for (let i = 0; i < params.length; i++) {
          if (params[i].value !== undefined) {
            let unit = units[i] ? units[i] : units[0] || ''
            relVal += '<br/>' + params[i].marker + params[i].seriesName + ' : ' + params[i].value + unit
          }
        }
        return relVal
      },
      ...props.tooltip
    },
    legend: {
      show: legends.length > 0,
      right: 10,
      data: legends
    },
    grid: props.grid,
    xAxis: {
      show: props.xAxis.length > 0,
      type: 'category',
      data: props.xAxis,
      axisTick: {
        show: false // 不显示坐标轴刻度线
      },
      // x轴线条颜色
      axisLine: {
        show: props.xAxis.length > 0,
        lineStyle: {
          color: '#EBEBEB'
        }
      },
      // x轴字体颜色、旋转、内边距、文字垂直对齐方式
      axisLabel: {
        interval: props.xInterval,
        color: '#999999',
        rotate: props.xRotate,
        padding: props.xRotate ? [0, 0, -15, -10] : [0, 0, -15, 0],
        verticalAlign: 'bottom',
        showMaxLabel: true,
        ...(isDateXdata
          ? {
              formatter: function (val) {
                const value = val.replace(/年|月/g, '')
                const year = dayjs(value).format('YYYY年')
                const month = dayjs(value).format('M月')
                return `{a|${month}}\n{b|${year}}`
              },
              margin: 15,
              rich: {
                a: {
                  color: '#555',
                  fontSize: '14px'
                },
                b: {
                  color: '#999',
                  fontSize: '12px'
                }
              }
            }
          : {})
      }
    },
    yAxis: [
      {
        show: units[0] ? true : false,
        name: units[0] || '',
        nameTextStyle: {
          padding: props.yPadding[0],
          align: 'right',
          color: '#999999'
        },
        type: 'value',
        alignTicks: true,
        splitLine: {
          show: true,
          lineStyle: {
            color: '#EBEBEB',
            opacity: 0.8
          }
        },
        axisLabel: {
          color: '#999999'
        }
      },
      {
        show: units.length > 1 ? true : false,
        name: units[units.length - 1] || '',
        nameTextStyle: {
          padding: props.yPadding[1],
          align: 'left'
        },
        type: 'value',
        alignTicks: true,

        splitLine: {
          show: true,
          lineStyle: {
            color: '#F2F3F5',
            opacity: 0.8
          }
        }
      }
    ],
    dataZoom: [
      {
        show: false,
        zoomLock: true, //锁定区域
        maxValueSpan: 'auto',
        brushSelect: false,
        height: 8,
        bottom: 5,
        borderColor: 'none',
        showDataShadow: false,
        // fillerColor: "#4b7fcc",
        handleStyle: {
          color: 'transparent',
          borderColor: 'transparent'
        },
        textStyle: {
          color: 'transparent'
        },
        ...props.dataZoom
      }
    ]
  }
  const barBaseConfig = {
    type: 'bar',
    barWidth: 10,
    itemStyle: {
      barBorderRadius: 8,
      borderRadius: 1,
      color: '#36C0EC'
    }
  }
  const lineBaseConfig = {
    type: 'line',
    symbolSize: 8,
    smooth: true,
    // showAllSymbol: true,
    connectNulls: true,
    itemStyle: {
      color: '#1067EE'
    },
    lineStyle: {
      width: 2,
      dashOffset: 3,
      type: 'solid' // 'dotted'点型虚线 'solid'实线 'dashed'线性虚线
    }
  }
  const seriesData = props.series.map((item) => {
    let base = {}
    if (item.type === 'bar') base = barBaseConfig
    if (item.type === 'line') base = lineBaseConfig
    return merge({ ...base }, item)
  })
  return merge(optionBaseConfig, { series: seriesData, ...props.mergeOption })
})

function isValidDateFormat(input) {
  // 匹配 "202312" 格式
  const regex1 = /^\d{6}$/

  // 匹配 "2023年12月" 格式
  const regex2 = /^(\d{4})年(\d{1,2})月$/

  return regex1.test(input) || regex2.test(input)
}
</script>

<style lang="scss" scoped></style>
