export const testPageRoutes = [
  {
    path: '/test-page',
    name: 'TestPage',
    component: () => import('@/views/TestPage/index.vue'),
    meta: {
      title: '测试页面',
      icon: 'custom_vue',
    },
    children: [
      {
        path: '/test-page/testone',
        name: 'TestOne',
        component: () => import('@/views/TestPage/children/testone/index.vue'),
        meta: {
          title: '测试一',
          icon: 'Document',
        }
      },
      {
        path: '/test-page/testtwo',
        name: 'TestTwo',
        component: () => import('@/views/TestPage/children/testtwo/index.vue'),
        meta: {
          title: '测试二',
          icon: '',
          hidden: true,
        }
      },
    ]
  }
]

export default testPageRoutes