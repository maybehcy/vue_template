export const fixedInvestmentRoutes = [
  {
    id: '94feca10-675a-413a-9758-43f38d3b09ef',
    path: '/fixed-investment',
    name: 'FixedInvestment',
    meta: {
      title: '固定资产投资管理',
      icon: 'FolderOpened'
    },
    component: () => import('@/views/FixedInvestmentManage/index.vue'),
    children: [
      {
        id: 'e9fcb93e-1533-4a3a-8347-96fb24ca01c0',
        path: '/fixed-investment/home-map',
        name: 'FixedInvestmentHomeMap',
        meta: { title: '首页地图', icon: 'Document' },
        component: () => import('@/views/FixedInvestmentManage/children/HomeMap/index.vue')
      },
      {
        id: '6b4d2c3f-2328-4ddc-922b-1bfb85178492',
        path: '/fixed-investment/overview-analysis',
        name: 'FixedInvestmentOverviewAnalysis',
        meta: { title: '总览分析', icon: 'Document' },
        component: () => import('@/views/FixedInvestmentManage/children/OverviewAnalysis/index.vue')
      },
      {
        id: '789e5114-43ac-44ca-8994-df182372ed4f',
        path: '/fixed-investment/investment-supervision',
        name: 'FixedInvestmentInvestmentSupervision',
        meta: { title: '投资监管', icon: 'Document' },
        component: () => import('@/views/FixedInvestmentManage/children/Supervision/index.vue'),
        children: [
          {
            id: '5546dd1e-ca9b-4a6d-8d37-09500ef9d31c',
            path: '/fixed-investment/investment-supervision/progress',
            name: 'FixedInvestmentInvestmentSupervisionProgress',
            meta: { title: '投资进展', icon: '' },
            component: () => import('@/views/FixedInvestmentManage/children/Supervision/children/Progress/index.vue')
          },
          {
            id: '34e587b7-e3ae-4020-9b3d-b718ea74a599',
            path: '/fixed-investment/investment-supervision/project-model',
            name: 'FixedInvestmentInvestmentSupervisionProjectModel',
            meta: { title: '项目模型', icon: '' },
            component: () => import('@/views/FixedInvestmentManage/children/Supervision/children/ProjectModel/index.vue')
          },
          {
            id: '94633943-1563-441d-af40-49bc5020e63b',
            path: '/fixed-investment/investment-supervision/investment-analysis',
            name: 'FixedInvestmentInvestmentSupervisionInvestmentAnalysis',
            meta: { title: '投资分析', icon: '' },
            component: () => import('@/views/FixedInvestmentManage/children/Supervision/children/InvestmentAnalysis/index.vue')
          },
          {
            id: 'eb59b72f-2fe1-41d2-8990-9859a7868abc',
            path: '/fixed-investment/investment-supervision/fixed-investment-statistics',
            name: 'FixedInvestmentInvestmentSupervisionFixedInvestmentStatistics',
            meta: { title: '固投统计', icon: '' },
            component: () => import('@/views/FixedInvestmentManage/children/Supervision/children/Statistics/index.vue')
          },
          {
            id: '2397e700-5176-4596-8aee-63e761fd4e95',
            path: '/fixed-investment/investment-supervision/modify-reporting-unit',
            name: 'FixedInvestmentInvestmentSupervisionModifyReportingUnit',
            meta: { title: '修改填报单位', icon: '' },
            component: () => import('@/views/FixedInvestmentManage/children/Supervision/children/ModifyReportingUnit/index.vue')
          }
        ]
      },
      {
        id: '96fcb300-337c-4d5b-949e-3f6327b6b8c5',
        path: '/fixed-investment/approval-supervision',
        name: 'FixedInvestmentApprovalSupervision',
        meta: { title: '审批监管', icon: 'Document' },
        component: () => import('@/views/FixedInvestmentManage/children/ApprovalSupervision/index.vue'),
        children: [
          {
            id: '6aef1002-9d0a-4be8-a816-24d1f6657d2f',
            path: '/fixed-investment/approval-supervision/approval-progress',
            name: 'FixedInvestmentApprovalSupervisionApprovalProgress',
            meta: { title: '审批进展', icon: '' },
            component: () => import('@/views/FixedInvestmentManage/children/ApprovalSupervision/children/ApprovalProgress/index.vue')
          },
          {
            id: 'da3ccbf3-c7e3-444e-a627-56e29354c395',
            path: '/fixed-investment/approval-supervision/schedule-exception',
            name: 'FixedInvestmentApprovalSupervisionScheduleException',
            meta: { title: '进度异常', icon: '' },
            component: () => import('@/views/FixedInvestmentManage/children/ApprovalSupervision/children/ScheduleException/index.vue')
          },
          {
            id: '3ae0b1c4-df04-4396-bc1b-9895e9018e2d',
            path: '/fixed-investment/approval-supervision/project-ledger',
            name: 'FixedInvestmentApprovalSupervisionProjectLedger',
            meta: { title: '项目台账', icon: '' },
            component: () => import('@/views/FixedInvestmentManage/children/ApprovalSupervision/children/ProjectLedger/index.vue')
          }
        ]
      },
      {
        id: '49fbc9f3-f927-45ba-a72d-5e733a5626ea',
        path: '/fixed-investment/appeal-handling',
        name: 'FixedInvestmentAppealHandling',
        meta: { title: '诉求办理', icon: 'Document' },
        component: () => import('@/views/FixedInvestmentManage/children/AppealHandling/index.vue'),
        children: [
          {
            id: '948495c2-257d-48bc-94ce-f6b0e58070b8',
            path: '/fixed-investment/appeal-handling/problem-disposal',
            name: 'FixedInvestmentAppealHandlingProblemDisposal',
            meta: { title: '问题处置', icon: '' },
            component: () => import('@/views/FixedInvestmentManage/children/AppealHandling/children/ProblemDisposal/index.vue')
          }
        ]
      }
    ]
  }
]

export default fixedInvestmentRoutes
