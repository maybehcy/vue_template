export const systemManageRoutes = [
  {
    id: '5432c9fb-9777-4275-8ca6-97e5352c19ff',
    path: '/system-manage',
    name: 'SystemManage',
    component: () => import('@/views/SystemMange/index.vue'),
    meta: {
      title: '系统管理',
      icon: 'FolderOpened',
    },
  },
]

export default systemManageRoutes