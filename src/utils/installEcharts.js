// 按需导入

import { use } from 'echarts/core'
import { BarChart, PieChart, LineChart, ScatterChart, FunnelChart, RadarChart } from 'echarts/charts'
import {
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent,
  DataZoomComponent,
  MarkLineComponent,
  PolarComponent
  // DatasetComponent,
  // TransformComponent,
} from 'echarts/components'
// import { LabelLayout, UniversalTransition } from 'echarts/features';
import { CanvasRenderer } from 'echarts/renderers'
import VChart from 'vue-echarts'

// 注册必须的组件
use([
  TitleComponent,
  LegendComponent,
  TooltipComponent,
  GridComponent,
  DataZoomComponent,
  MarkLineComponent,
  PolarComponent,
  // DatasetComponent,
  // TransformComponent,
  BarChart,
  PieChart,
  LineChart,
  ScatterChart,
  FunnelChart,
  RadarChart,
  // LabelLayout,
  // UniversalTransition,
  CanvasRenderer
])

export default {
  install: (app) => {
    app.component('VChart', VChart)
  }
}
