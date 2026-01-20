export const governmentInvestmentRoute = [
  {
    id: '0abcd048-f5b2-4334-a3ce-9d34610b0859',
    path: '/government-investment',
    name: 'GovernmentInvestment',
    component: () => import('@/views/GovernmentInvestmentManage/index.vue'),
    meta: {
      title: '政府投资项目管理',
      icon: 'FolderOpened'
    },
    children: [
      {
        id: '328351ad-d1e9-4076-979e-0872a69f85bb',

        path: '/government-investment/annual-project-planning',
        name: 'GovernmentInvestmentAnnualProjectPlanning',
        component: () => import('@/views/GovernmentInvestmentManage/children/AnnualProjectPlanning/index.vue'),
        meta: { title: '年度项目谋划与评估管理', icon: 'FolderOpened' },
        children: [
          {
            id: '9ffa8a30-5ffd-4a8f-be1b-7920f9c25eaf',

            path: '/government-investment/annual-project-planning/declaration',
            name: 'GovernmentInvestmentAnnualProjectPlanningDeclaration',
            component: () =>
              import(
                '@/views/GovernmentInvestmentManage/children/AnnualProjectPlanning/children/Declaration/index.vue'
              ),
            meta: { title: '项目申报管理', icon: 'Document' }
          },
          {
            id: '57755764-a42a-4605-b040-0d2fcbb53164',

            path: '/government-investment/annual-project-planning/compliance',
            name: 'GovernmentInvestmentAnnualProjectPlanningComplianceCompliance',
            component: () =>
              import('@/views/GovernmentInvestmentManage/children/AnnualProjectPlanning/children/Compliance/index.vue'),
            meta: { title: '项目合规性审查', icon: 'Document' },
            children: [
              {
                id: '88d9f2fe-b2a8-448e-83b4-0e65edad8bf7',

                path: '/government-investment/annual-project-planning/compliance/material',
                name: 'GovernmentInvestmentAnnualProjectPlanningComplianceMaterial',
                component: () =>
                  import(
                    '@/views/GovernmentInvestmentManage/children/AnnualProjectPlanning/children/Compliance/children/Material/index.vue'
                  ),
                meta: { title: '项目材料审查', icon: '' }
              },
              {
                id: 'd101ffa6-2952-4c3f-b4ba-496f1c73b75e',

                path: '/government-investment/annual-project-planning/compliance/space',
                name: 'GovernmentInvestmentAnnualProjectPlanningComplianceSpace',
                component: () =>
                  import(
                    '@/views/GovernmentInvestmentManage/children/AnnualProjectPlanning/children/Compliance/children/Space/index.vue'
                  ),
                meta: { title: '空间审查', icon: '' }
              }
            ]
          },
          {
            id: '807c9e8a-5bad-4401-b758-4fd0aa31e840',

            path: '/government-investment/annual-project-planning/urgency',
            name: 'GovernmentInvestmentAnnualProjectPlanningUrgency',
            component: () =>
              import('@/views/GovernmentInvestmentManage/children/AnnualProjectPlanning/children/Urgency/index.vue'),
            meta: { title: '项目紧迫性分析', icon: 'Document' }
          },
          {
            id: 'c3bcb7de-da03-417e-abff-e002c66f4a11',

            path: '/government-investment/annual-project-planning/reserve',
            name: 'GovernmentInvestmentAnnualProjectPlanningReserve',
            component: () =>
              import('@/views/GovernmentInvestmentManage/children/AnnualProjectPlanning/children/Reserve/index.vue'),
            meta: { title: '储备清单管理', icon: 'Document' }
          },
          {
            id: 'c3652842-9dbe-42f8-ad04-0fd759cafd64',

            path: '/government-investment/annual-project-planning/statistics',
            name: 'GovernmentInvestmentAnnualProjectPlanningStatistics',
            component: () =>
              import('@/views/GovernmentInvestmentManage/children/AnnualProjectPlanning/children/Statistics/index.vue'),
            meta: { title: '统计分析', icon: 'Document' }
          }
        ]
      },
      {
        id: '7dd8a2a2-b260-4d46-95f6-394fd6b86c7d',

        path: '/government-investment/project-declaration-review',
        name: 'GovernmentInvestmentProjectDeclarationReview',
        component: () => import('@/views/GovernmentInvestmentManage/children/ProjectDeclarationReview/index.vue'),
        meta: { title: '申报项目智能审查', icon: 'FolderOpened' },
        children: [
          {
            id: 'a538c375-18ed-4041-8d53-70de948d38c3',

            path: '/government-investment/project-declaration-review/workbench',
            name: 'GovernmentInvestmentProjectDeclarationReviewWorkbench',
            component: () =>
              import(
                '@/views/GovernmentInvestmentManage/children/ProjectDeclarationReview/children/Workbench/index.vue'
              ),
            meta: { title: '工作台', icon: 'Document' }
          },
          {
            id: 'b656b6af-c752-42a4-a23e-5a8bb09b72f2',

            path: '/government-investment/project-declaration-review/management',
            name: 'GovernmentInvestmentProjectDeclarationReviewManagement',
            component: () =>
              import(
                '@/views/GovernmentInvestmentManage/children/ProjectDeclarationReview/children/Management/index.vue'
              ),
            meta: { title: '申报项目管理', icon: 'Document' }
          },
          {
            id: '19b871de-0ec1-463c-b515-0ed3119f1264',

            path: '/government-investment/project-declaration-review/dispatch',
            name: 'GovernmentInvestmentProjectDeclarationReviewDispatch',
            component: () =>
              import(
                '@/views/GovernmentInvestmentManage/children/ProjectDeclarationReview/children/Dispatch/index.vue'
              ),
            meta: { title: '申报项目分派', icon: 'Document' }
          },
          {
            id: '608f7989-228c-44dc-9c41-1a4773dab1d4',

            path: '/government-investment/project-declaration-review/preliminary',
            name: 'GovernmentInvestmentProjectDeclarationReviewPreliminary',
            component: () =>
              import(
                '@/views/GovernmentInvestmentManage/children/ProjectDeclarationReview/children/Preliminary/index.vue'
              ),
            meta: { title: '项目初步审查', icon: 'Document' },
            children: [
              {
                id: '57959d98-6570-4822-a00f-3f715c72d5b4',

                path: '/government-investment/project-declaration-review/preliminary/material',
                name: 'GovernmentInvestmentProjectDeclarationReviewPreliminaryMaterial',
                component: () =>
                  import(
                    '@/views/GovernmentInvestmentManage/children/ProjectDeclarationReview/children/Preliminary/children/Material/index.vue'
                  ),
                meta: { title: '项目材料审查', icon: '' }
              },
              {
                id: 'cc6ebe28-59eb-4e2c-b7f8-baf3e5560011',

                path: '/government-investment/project-declaration-review/preliminary/space',
                name: 'GovernmentInvestmentProjectDeclarationReviewPreliminarySpace',
                component: () =>
                  import(
                    '@/views/GovernmentInvestmentManage/children/ProjectDeclarationReview/children/Preliminary/children/Space/index.vue'
                  ),
                meta: { title: '空间审查', icon: '' }
              }
            ]
          },
          {
            id: '424ddb30-07e6-4e45-9f16-d27da21b5561',

            path: '/government-investment/project-declaration-review/audit',
            name: 'GovernmentInvestmentProjectDeclarationReviewAudit',
            component: () =>
              import('@/views/GovernmentInvestmentManage/children/ProjectDeclarationReview/children/Audit/index.vue'),
            meta: { title: '申报项目审核', icon: 'Document' }
          },
          {
            id: '972d5dcb-0cd0-4b02-87d1-35680251ed9c',

            path: '/government-investment/project-declaration-review/re-review',
            name: 'GovernmentInvestmentProjectDeclarationReviewReReview',
            component: () =>
              import(
                '@/views/GovernmentInvestmentManage/children/ProjectDeclarationReview/children/ReReview/index.vue'
              ),
            meta: { title: '项目复核管理', icon: 'Document' },
            children: [
              {
                id: '6fd3885c-556b-4776-b414-c4a48225ca48',

                path: '/government-investment/project-declaration-review/re-review/review',
                name: 'GovernmentInvestmentProjectDeclarationReviewReReviewReview',
                component: () =>
                  import(
                    '@/views/GovernmentInvestmentManage/children/ProjectDeclarationReview/children/ReReview/children/Review/index.vue'
                  ),
                meta: { title: '项目复核', icon: '' }
              },
              {
                id: 'f42aae81-1e16-4cda-806d-369468317a5b',

                path: '/government-investment/project-declaration-review/re-review/document',
                name: 'GovernmentInvestmentProjectDeclarationReviewReReviewDocument',
                component: () =>
                  import(
                    '@/views/GovernmentInvestmentManage/children/ProjectDeclarationReview/children/ReReview/children/Document/index.vue'
                  ),
                meta: { title: '复核请示文件生成', icon: '' }
              }
            ]
          },
          {
            id: '72e06f5a-59c6-4049-bc7c-6157a94c75d5',

            path: '/government-investment/project-declaration-review/approval',
            name: 'GovernmentInvestmentProjectDeclarationReviewApproval',
            component: () =>
              import(
                '@/views/GovernmentInvestmentManage/children/ProjectDeclarationReview/children/Approval/index.vue'
              ),
            meta: { title: '项目批复管理', icon: 'Document' },
            children: [
              {
                id: '917aced7-ea58-4463-aaf9-4acefc5a5443',

                path: '/government-investment/project-declaration-review/approval/approve',
                name: 'GovernmentInvestmentProjectDeclarationReviewApprovalApprove',
                component: () =>
                  import(
                    '@/views/GovernmentInvestmentManage/children/ProjectDeclarationReview/children/Approval/children/Approve/index.vue'
                  ),
                meta: { title: '项目批复', icon: '' }
              },
              {
                id: '107b58d5-b97a-46c2-aa68-afc6bbf1b3a4',

                path: '/government-investment/project-declaration-review/approval/document',
                name: 'GovernmentInvestmentProjectDeclarationReviewApprovalDocument',
                component: () =>
                  import(
                    '@/views/GovernmentInvestmentManage/children/ProjectDeclarationReview/children/Approval/children/Document/index.vue'
                  ),
                meta: { title: '批复文件生成', icon: '' }
              }
            ]
          },
          {
            id: '66114e0d-04dd-495d-a129-456dfb5ce471',

            path: '/government-investment/project-declaration-review/notice-board',
            name: 'GovernmentInvestmentProjectDeclarationReviewNoticeBoard',
            component: () =>
              import(
                '@/views/GovernmentInvestmentManage/children/ProjectDeclarationReview/children/NoticeBoard/index.vue'
              ),
            meta: { title: '告示牌', icon: 'Document' }
          },
          {
            id: '5f4e8092-8270-4b9c-91aa-4e452547a9ed',

            path: '/government-investment/project-declaration-review/knowledge-base',
            name: 'GovernmentInvestmentProjectDeclarationReviewKnowledgeBase',
            component: () =>
              import(
                '@/views/GovernmentInvestmentManage/children/ProjectDeclarationReview/children/KnowledgeBase/index.vue'
              ),
            meta: { title: '知识库', icon: 'Document' }
          },
          {
            id: '28bec5b6-f98a-40fb-9765-a42f0bee13a8',

            path: '/government-investment/project-declaration-review/statistics',
            name: 'GovernmentInvestmentProjectDeclarationReviewStatistics',
            component: () =>
              import(
                '@/views/GovernmentInvestmentManage/children/ProjectDeclarationReview/children/Statistics/index.vue'
              ),
            meta: { title: '统计分析', icon: 'Document' }
          }
        ]
      },
      {
        id: 'ac271453-9e5a-4446-b6ee-669a92b84229',

        path: '/government-investment/smart-review-management',
        name: 'GovernmentInvestmentSmartReviewManagement',
        component: () => import('@/views/GovernmentInvestmentManage/children/SmartReviewManagement/index.vue'),
        meta: { title: '智能评审管理', icon: 'FolderOpened' },
        children: [
          {
            id: 'd32221ac-e825-411f-80f7-466ea41257f7',

            path: '/government-investment/smart-review-management/workbench',
            name: 'GovernmentInvestmentSmartReviewManagementWorkbench',
            component: () =>
              import('@/views/GovernmentInvestmentManage/children/SmartReviewManagement/children/Workbench/index.vue'),
            meta: { title: '工作台', icon: 'Document' }
          },
          {
            id: '6e51bdd5-60f5-4106-83b2-f9182e9226e2',

            path: '/government-investment/smart-review-management/process',
            name: 'GovernmentInvestmentSmartReviewManagementProcess',
            component: () =>
              import('@/views/GovernmentInvestmentManage/children/SmartReviewManagement/children/Process/index.vue'),
            meta: { title: '智能评审全流程管理', icon: 'Document' },
            children: [
              {
                id: 'b872d9ed-cac0-49d5-9481-814df72f76c8',

                path: '/government-investment/smart-review-management/process/registration',
                name: 'GovernmentInvestmentSmartReviewManagementProcessRegistration',
                component: () =>
                  import(
                    '@/views/GovernmentInvestmentManage/children/SmartReviewManagement/children/Process/children/Registration/index.vue'
                  ),
                meta: { title: '受理登记管理' }
              },
              {
                id: '38e12e01-4f1d-4b3b-a6d8-42657d094f41',

                path: '/government-investment/smart-review-management/process/dispatch',
                name: 'GovernmentInvestmentSmartReviewManagementProcessDispatch',
                component: () =>
                  import(
                    '@/views/GovernmentInvestmentManage/children/SmartReviewManagement/children/Process/children/Dispatch/index.vue'
                  ),
                meta: { title: '项目分派管理' }
              },
              {
                id: '8cc2305e-11d0-4196-b4a3-c07f76fc2b75',

                path: '/government-investment/smart-review-management/process/site-survey',
                name: 'GovernmentInvestmentSmartReviewManagementProcessSiteSurvey',
                component: () =>
                  import(
                    '@/views/GovernmentInvestmentManage/children/SmartReviewManagement/children/Process/children/SiteSurvey/index.vue'
                  ),
                meta: { title: '现场踏勘管理' }
              },
              {
                id: 'da856b14-6d2d-4f20-a037-c1dba9a98d84',

                path: '/government-investment/smart-review-management/process/preliminary',
                name: 'GovernmentInvestmentSmartReviewManagementProcessPreliminary',
                component: () =>
                  import(
                    '@/views/GovernmentInvestmentManage/children/SmartReviewManagement/children/Process/children/Preliminary/index.vue'
                  ),
                meta: { title: '项目初评管理' },
                children: [
                  {
                    id: '75d89e00-23b1-4eb5-9d9d-d1e4c24aaa3d',

                    path: '/government-investment/smart-review-management/process/preliminary/scheme',
                    name: 'GovernmentInvestmentSmartReviewManagementProcessPreliminaryScheme',
                    component: () =>
                      import(
                        '@/views/GovernmentInvestmentManage/children/SmartReviewManagement/children/Process/children/Preliminary/children/Scheme/index.vue'
                      ),
                    meta: { title: '方案智能审核' }
                  },
                  {
                    id: '886ba222-ef5e-4464-b08f-0a5fd48010c0',

                    path: '/government-investment/smart-review-management/process/preliminary/rectification',
                    name: 'GovernmentInvestmentSmartReviewManagementProcessPreliminaryRectification',
                    component: () =>
                      import(
                        '@/views/GovernmentInvestmentManage/children/SmartReviewManagement/children/Process/children/Preliminary/children/Rectification/index.vue'
                      ),
                    meta: { title: '整改与初审意见管理' }
                  }
                ]
              },
              {
                id: '300fec14-6ebd-4705-8c73-d70474a3c2bd',

                path: '/government-investment/smart-review-management/process/detailed',
                name: 'GovernmentInvestmentSmartReviewManagementProcessDetailed',
                component: () =>
                  import(
                    '@/views/GovernmentInvestmentManage/children/SmartReviewManagement/children/Process/children/Detailed/index.vue'
                  ),
                meta: { title: '详细评审管理' },
                children: [
                  {
                    id: '364c3bd0-5d2c-4df0-b3a1-3754ab0d79c9',

                    path: '/government-investment/smart-review-management/process/detailed/cloud-cost',
                    name: 'GovernmentInvestmentSmartReviewManagementProcessDetailedCloudCost',
                    component: () =>
                      import(
                        '@/views/GovernmentInvestmentManage/children/SmartReviewManagement/children/Process/children/Detailed/children/CloudCost/index.vue'
                      ),
                    meta: { title: '智能云造价审核' }
                  },
                  {
                    id: '35f45469-868b-4526-8000-298f5fa7b5eb',

                    path: '/government-investment/smart-review-management/process/detailed/calculation',
                    name: 'GovernmentInvestmentSmartReviewManagementProcessDetailedCalculation',
                    component: () =>
                      import(
                        '@/views/GovernmentInvestmentManage/children/SmartReviewManagement/children/Process/children/Detailed/children/Calculation/index.vue'
                      ),
                    meta: { title: '智能算量' }
                  },
                  {
                    id: '7ca14e14-be17-41cd-97bd-9c00ae86f167',

                    path: '/government-investment/smart-review-management/process/detailed/chief-engineer',
                    name: 'GovernmentInvestmentSmartReviewManagementProcessDetailedChiefEngineer',
                    component: () =>
                      import(
                        '@/views/GovernmentInvestmentManage/children/SmartReviewManagement/children/Process/children/Detailed/children/ChiefEngineer/index.vue'
                      ),
                    meta: { title: '总工室协同评审' }
                  },
                  {
                    id: '22fc6e12-92a6-47d7-a8dc-76fe85daac23',

                    path: '/government-investment/smart-review-management/process/detailed/opinion',
                    name: 'GovernmentInvestmentSmartReviewManagementProcessDetailedOpinion',
                    component: () =>
                      import(
                        '@/views/GovernmentInvestmentManage/children/SmartReviewManagement/children/Process/children/Detailed/children/Opinion/index.vue'
                      ),
                    meta: { title: '评审意见生成' }
                  }
                ]
              },
              {
                id: '6801d02b-0781-4d49-b422-96fabc614ad1',

                path: '/government-investment/smart-review-management/process/internal-audit',
                name: 'GovernmentInvestmentSmartReviewManagementProcessInternalAudit',
                component: () =>
                  import(
                    '@/views/GovernmentInvestmentManage/children/SmartReviewManagement/children/Process/children/InternalAudit/index.vue'
                  ),
                meta: { title: '内审会管理' },
                children: [
                  {
                    id: '997d0bcc-68db-4398-a70f-bf3aa8cbab6a',

                    path: '/government-investment/smart-review-management/process/internal-audit/application',
                    name: 'GovernmentInvestmentSmartReviewManagementProcessInternalAuditApplication',
                    component: () =>
                      import(
                        '@/views/GovernmentInvestmentManage/children/SmartReviewManagement/children/Process/children/InternalAudit/children/Application/index.vue'
                      ),
                    meta: { title: '内审会申请管理' }
                  },
                  {
                    id: '6a6bc0b3-e4d9-4472-930e-c1c2a47e35b5',

                    path: '/government-investment/smart-review-management/process/internal-audit/meeting',
                    name: 'GovernmentInvestmentSmartReviewManagementProcessInternalAuditMeeting',
                    component: () =>
                      import(
                        '@/views/GovernmentInvestmentManage/children/SmartReviewManagement/children/Process/children/InternalAudit/children/Meeting/index.vue'
                      ),
                    meta: { title: '会议管理' }
                  }
                ]
              },
              {
                id: '821c7c2f-745b-42bb-9697-4054df99e39d',

                path: '/government-investment/smart-review-management/process/dispatch-printing',
                name: 'GovernmentInvestmentSmartReviewManagementProcessDispatchPrinting',
                component: () =>
                  import(
                    '@/views/GovernmentInvestmentManage/children/SmartReviewManagement/children/Process/children/DispatchPrinting/index.vue'
                  ),
                meta: { title: '发文缮印管理' }
              }
            ]
          },
          {
            id: 'c16d031d-d490-4234-b59e-1129aca0dcec',

            path: '/government-investment/smart-review-management/archiving',
            name: 'GovernmentInvestmentSmartReviewManagementArchiving',
            component: () =>
              import('@/views/GovernmentInvestmentManage/children/SmartReviewManagement/children/Archiving/index.vue'),
            meta: { title: '办结归档', icon: 'Document' }
          },
          {
            id: 'acaf166c-b31e-408f-b358-9fdfa6421535',

            path: '/government-investment/smart-review-management/statistics',
            name: 'GovernmentInvestmentSmartReviewManagementStatistics',
            component: () =>
              import('@/views/GovernmentInvestmentManage/children/SmartReviewManagement/children/Statistics/index.vue'),
            meta: { title: '综合统计分析', icon: 'Document' }
          },
          {
            id: 'e00126b1-1d68-4636-a3e4-33ec1a3c07a6',

            path: '/government-investment/smart-review-management/cost-index',
            name: 'GovernmentInvestmentSmartReviewManagementCostIndex',
            component: () =>
              import('@/views/GovernmentInvestmentManage/children/SmartReviewManagement/children/CostIndex/index.vue'),
            meta: { title: '造价指标体系', icon: 'Document' }
          },
          {
            id: '33cbcbdd-b8c7-4056-9e33-3d4837720871',

            path: '/government-investment/smart-review-management/unit-database',
            name: 'GovernmentInvestmentSmartReviewManagementUnitDatabase',
            component: () =>
              import(
                '@/views/GovernmentInvestmentManage/children/SmartReviewManagement/children/UnitDatabase/index.vue'
              ),
            meta: { title: '单位信息库', icon: 'Document' }
          },
          {
            id: 'bb1ffc32-23aa-43a5-9240-b3e6c8a09bc1',

            path: '/government-investment/smart-review-management/notice-board',
            name: 'GovernmentInvestmentSmartReviewManagementNoticeBoard',
            component: () =>
              import(
                '@/views/GovernmentInvestmentManage/children/SmartReviewManagement/children/NoticeBoard/index.vue'
              ),
            meta: { title: '告示牌', icon: 'Document' }
          },
          {
            id: '4aecc6cb-a529-4313-877e-9e957d42f2f1',

            path: '/government-investment/smart-review-management/knowledge-base',
            name: 'GovernmentInvestmentSmartReviewManagementKnowledgeBase',
            component: () =>
              import(
                '@/views/GovernmentInvestmentManage/children/SmartReviewManagement/children/KnowledgeBase/index.vue'
              ),
            meta: { title: '知识库', icon: 'Document' }
          },
          {
            id: '05990c3b-d5a3-4e3d-ac68-b8842dcb961b',

            path: '/government-investment/smart-review-management/expert-database',
            name: 'GovernmentInvestmentSmartReviewManagementExpertDatabase',
            component: () =>
              import(
                '@/views/GovernmentInvestmentManage/children/SmartReviewManagement/children/ExpertDatabase/index.vue'
              ),
            meta: { title: '专家库', icon: 'Document' }
          },
          {
            id: 'e2a69e41-af21-4843-83e8-e5d0dcb4e0f3',

            path: '/government-investment/smart-review-management/training',
            name: 'GovernmentInvestmentSmartReviewManagementTraining',
            component: () =>
              import('@/views/GovernmentInvestmentManage/children/SmartReviewManagement/children/Training/index.vue'),
            meta: { title: '培训管理', icon: 'Document' }
          }
        ]
      },
      {
        id: 'ea0699d0-9152-4ae2-a3f1-be972dad248f',

        path: '/government-investment/fund-plan-management',
        name: 'GovernmentInvestmentFundPlanManagement',
        component: () => import('@/views/GovernmentInvestmentManage/children/FundPlanManagement/index.vue'),
        meta: { title: '资金计划管理', icon: 'FolderOpened' },
        children: [
          {
            id: '9162bb80-97f6-4de7-a438-554c137756c2',

            path: '/government-investment/fund-plan-management/declaration',
            name: 'GovernmentInvestmentFundPlanManagementDeclaration',
            component: () =>
              import('@/views/GovernmentInvestmentManage/children/FundPlanManagement/children/Declaration/index.vue'),
            meta: { title: '资金计划申报', icon: 'Document' }
          },
          {
            id: '3b934028-218b-4387-9c12-8a085b42a78d',

            path: '/government-investment/fund-plan-management/acceptance-review',
            name: 'GovernmentInvestmentFundPlanManagementAcceptanceReview',
            component: () =>
              import(
                '@/views/GovernmentInvestmentManage/children/FundPlanManagement/children/AcceptanceReview/index.vue'
              ),
            meta: { title: '计划受理审核', icon: 'Document' }
          },
          {
            id: '37a5e170-c547-4530-bd6c-8c81155d5504',

            path: '/government-investment/fund-plan-management/three-year-rolling',
            name: 'GovernmentInvestmentFundPlanManagementThreeYearRolling',
            component: () =>
              import(
                '@/views/GovernmentInvestmentManage/children/FundPlanManagement/children/ThreeYearRolling/index.vue'
              ),
            meta: { title: '三年滚动计划管理', icon: 'Document' }
          },
          {
            id: 'fe6e0c3b-f626-467d-a630-25d4672ced5b',

            path: '/government-investment/fund-plan-management/annual-plan-compilation',
            name: 'GovernmentInvestmentFundPlanManagementAnnualPlanCompilation',
            component: () =>
              import(
                '@/views/GovernmentInvestmentManage/children/FundPlanManagement/children/AnnualPlanCompilation/index.vue'
              ),
            meta: { title: '年度计划编制管理', icon: 'Document' },
            children: [
              {
                id: '90a8343a-b6f2-4926-8579-bb294b0525d1',

                path: '/government-investment/fund-plan-management/annual-plan-compilation/compilation',
                name: 'GovernmentInvestmentFundPlanManagementAnnualPlanCompilationCompilation',
                component: () =>
                  import(
                    '@/views/GovernmentInvestmentManage/children/FundPlanManagement/children/AnnualPlanCompilation/children/Compilation/index.vue'
                  ),
                meta: { title: '年度计划编制', icon: '' }
              },
              {
                id: 'a26114ba-48ce-4952-813c-f3bd35b5ac88',

                path: '/government-investment/fund-plan-management/annual-plan-compilation/opinion',
                name: 'GovernmentInvestmentFundPlanManagementAnnualPlanCompilationOpinion',
                component: () =>
                  import(
                    '@/views/GovernmentInvestmentManage/children/FundPlanManagement/children/AnnualPlanCompilation/children/Opinion/index.vue'
                  ),
                meta: { title: '征求意见', icon: '' }
              }
            ]
          },
          {
            id: '46badfa4-1b0d-49cb-a5d1-960865af76b6',

            path: '/government-investment/fund-plan-management/adjustment-plan',
            name: 'GovernmentInvestmentFundPlanManagementAdjustmentPlan',
            component: () =>
              import(
                '@/views/GovernmentInvestmentManage/children/FundPlanManagement/children/AdjustmentPlan/index.vue'
              ),
            meta: { title: '调整计划编制', icon: 'Document' },
            children: [
              {
                id: 'fad0051e-0cc4-4d9f-94ca-a70868529818',

                path: '/government-investment/fund-plan-management/adjustment-plan/declaration',
                name: 'GovernmentInvestmentFundPlanManagementAdjustmentPlanDeclaration',
                component: () =>
                  import(
                    '@/views/GovernmentInvestmentManage/children/FundPlanManagement/children/AdjustmentPlan/children/Declaration/index.vue'
                  ),
                meta: { title: '申报管理', icon: '' }
              },
              {
                id: 'd8eb4b7b-314b-44dd-936a-5c3b042177da',

                path: '/government-investment/fund-plan-management/adjustment-plan/compilation',
                name: 'GovernmentInvestmentFundPlanManagementAdjustmentPlanCompilation',
                component: () =>
                  import(
                    '@/views/GovernmentInvestmentManage/children/FundPlanManagement/children/AdjustmentPlan/children/Compilation/index.vue'
                  ),
                meta: { title: '调整计划编制', icon: '' }
              }
            ]
          },
          {
            id: 'e32e6091-5993-4ff6-b904-a10d1fcdcc47',

            path: '/government-investment/fund-plan-management/reallocation-plan',
            name: 'GovernmentInvestmentFundPlanManagementReallocationPlan',
            component: () =>
              import(
                '@/views/GovernmentInvestmentManage/children/FundPlanManagement/children/ReallocationPlan/index.vue'
              ),
            meta: { title: '调剂计划编制', icon: 'Document' },
            children: [
              {
                id: 'd42ce3dd-2e40-41aa-a453-613ecbdd8ec4',

                path: '/government-investment/fund-plan-management/reallocation-plan/declaration',
                name: 'GovernmentInvestmentFundPlanManagementReallocationPlanDeclaration',
                component: () =>
                  import(
                    '@/views/GovernmentInvestmentManage/children/FundPlanManagement/children/ReallocationPlan/children/Declaration/index.vue'
                  ),
                meta: { title: '申报管理', icon: '' }
              },
              {
                id: '8e614710-8d5f-4aca-8e7f-5676d81b2df7',

                path: '/government-investment/fund-plan-management/reallocation-plan/compilation',
                name: 'GovernmentInvestmentFundPlanManagementReallocationPlanCompilation',
                component: () =>
                  import(
                    '@/views/GovernmentInvestmentManage/children/FundPlanManagement/children/ReallocationPlan/children/Compilation/index.vue'
                  ),
                meta: { title: '调剂计划编制', icon: '' }
              }
            ]
          },
          {
            id: 'eac6895b-85aa-4e28-aefe-606e061e7116',

            path: '/government-investment/fund-plan-management/annual-plan-issuance',
            name: 'GovernmentInvestmentFundPlanManagementAnnualPlanIssuance',
            component: () =>
              import(
                '@/views/GovernmentInvestmentManage/children/FundPlanManagement/children/AnnualPlanIssuance/index.vue'
              ),
            meta: { title: '年度计划下达', icon: 'Document' },
            children: [
              {
                id: 'ccc342ba-1bd8-40ec-aadc-9e68551e62c6',

                path: '/government-investment/fund-plan-management/annual-plan-issuance/edit',
                name: 'GovernmentInvestmentFundPlanManagementAnnualPlanIssuanceEdit',
                component: () =>
                  import(
                    '@/views/GovernmentInvestmentManage/children/FundPlanManagement/children/AnnualPlanIssuance/children/Edit/index.vue'
                  ),
                meta: { title: '编辑下达', icon: '' }
              },
              {
                id: 'dff7f6c3-12a3-4c33-b6c9-8fa95437771a',

                path: '/government-investment/fund-plan-management/annual-plan-issuance/dispatch',
                name: 'GovernmentInvestmentFundPlanManagementAnnualPlanIssuanceDispatch',
                component: () =>
                  import(
                    '@/views/GovernmentInvestmentManage/children/FundPlanManagement/children/AnnualPlanIssuance/children/Dispatch/index.vue'
                  ),
                meta: { title: '下达发文', icon: '' }
              }
            ]
          },
          {
            id: 'ed136b5b-876e-4b1c-a0c9-8638d0718e1f',

            path: '/government-investment/fund-plan-management/task',
            name: 'GovernmentInvestmentFundPlanManagementTask',
            component: () =>
              import('@/views/GovernmentInvestmentManage/children/FundPlanManagement/children/Task/index.vue'),
            meta: { title: '计划任务管理', icon: 'Document' }
          },
          {
            id: '5462e54d-fff5-4376-bb80-24b674d07085',

            path: '/government-investment/fund-plan-management/monthly-report',
            name: 'GovernmentInvestmentFundPlanManagementMonthlyReport',
            component: () =>
              import('@/views/GovernmentInvestmentManage/children/FundPlanManagement/children/MonthlyReport/index.vue'),
            meta: { title: '月报填写', icon: 'Document' }
          },
          {
            id: '6bf03c06-b634-4594-a93f-26dbe0e5a9aa',

            path: '/government-investment/fund-plan-management/statistics',
            name: 'GovernmentInvestmentFundPlanManagementStatistics',
            component: () =>
              import('@/views/GovernmentInvestmentManage/children/FundPlanManagement/children/Statistics/index.vue'),
            meta: { title: '统计分析', icon: 'Document' }
          }
        ]
      },
      {
        id: '33521484-b542-451f-b2e4-333033e3e3b1',

        path: '/government-investment/double-calculation-management',
        name: 'GovernmentInvestmentDoubleCalculationManagement',
        component: () => import('@/views/GovernmentInvestmentManage/children/DoubleCalculationManagement/index.vue'),
        meta: { title: '双算管理', icon: 'FolderOpened' },
        children: []
      },
      {
        id: '8760021c-cc1b-48b2-92e3-56153b637639',

        path: '/government-investment/asset-registration',
        name: 'GovernmentInvestmentAssetRegistration',
        component: () => import('@/views/GovernmentInvestmentManage/children/AssetRegistration/index.vue'),
        meta: { title: '资产登记管理', icon: 'FolderOpened' },
        children: []
      },
      {
        id: '705dfa48-6ed5-4227-8d3b-b153991be868',

        path: '/government-investment/post-evaluation-acceptance',
        name: 'GovernmentInvestmentPostEvaluationAcceptance',
        component: () => import('@/views/GovernmentInvestmentManage/children/PostEvaluationAcceptance/index.vue'),
        meta: { title: '后评价及总验收管理', icon: 'FolderOpened' },
        children: []
      }
    ]
  }
]

export default governmentInvestmentRoute
