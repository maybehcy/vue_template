
import fixedInvestmentRoutes from './fiexd-investment.js'
import governmentInvestmentRoutes from './government-investment.js'
import bondManageRoutes from './bond-manage.js'
import intelligentQaRoutes from './intelligentqa.js'
import projectThroughoutRoutes from './project-throughout.js'
import specialAssignmentRoutes from './special-assignment.js'
import surveyQuestionnaireRoutes from './survey-questionnaire.js'
import systemManageRoutes from './system-mange.js'
import testPageRoutes from './test-page.js'

// 固投全部路由
export const fixedInvestRoutes = [
  ...fixedInvestmentRoutes,
  ...governmentInvestmentRoutes,
  ...projectThroughoutRoutes,
  ...intelligentQaRoutes,
  ...bondManageRoutes,
  ...specialAssignmentRoutes,
  ...surveyQuestionnaireRoutes,
  ...systemManageRoutes,
  ...testPageRoutes,
]

// 固投架构路由
export const layoutRoute = {
  id: '80b0d9bf-5b44-4a45-aa09-e1e8ea2a909a',

  path: '/',
  name: "Layout",
  component: () => import('@/layouts/IndexLayout/dynamicLayout.vue'),
  children: [],
}

// 白名单
export const routes = [
  layoutRoute,
  {
    id: 'e743d5af-f133-40da-8ad2-fe3fb6dd6e35',

    path: '/404',
    name: '404',
    component: () => import('@/layouts/ErroLayout/404.vue')
  },
  {
    id: '6feba720-efb1-4802-911d-e0a00b218525',

    path: '/login',
    name: 'login',
    component: () => import('@/views/login/index.vue')
  },
]

export default routes
