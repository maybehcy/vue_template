
$files = @(
    @{ Path = "src/views/GovernmentInvestmentManage/AnnualProjectPlanning/Declaration"; Title = "项目申报管理" },
    @{ Path = "src/views/GovernmentInvestmentManage/AnnualProjectPlanning/Compliance/children/Material"; Title = "项目材料审查" },
    @{ Path = "src/views/GovernmentInvestmentManage/AnnualProjectPlanning/Compliance/children/Space"; Title = "空间审查" },
    @{ Path = "src/views/GovernmentInvestmentManage/AnnualProjectPlanning/Urgency"; Title = "项目紧迫性分析" },
    @{ Path = "src/views/GovernmentInvestmentManage/AnnualProjectPlanning/Reserve"; Title = "储备清单管理" },
    @{ Path = "src/views/GovernmentInvestmentManage/AnnualProjectPlanning/Statistics"; Title = "统计分析" },
    @{ Path = "src/views/GovernmentInvestmentManage/ProjectDeclarationReview/Workbench"; Title = "工作台" },
    @{ Path = "src/views/GovernmentInvestmentManage/ProjectDeclarationReview/Management"; Title = "申报项目管理" },
    @{ Path = "src/views/GovernmentInvestmentManage/ProjectDeclarationReview/Dispatch"; Title = "申报项目分派" },
    @{ Path = "src/views/GovernmentInvestmentManage/ProjectDeclarationReview/Preliminary/children/Material"; Title = "项目材料审查" },
    @{ Path = "src/views/GovernmentInvestmentManage/ProjectDeclarationReview/Preliminary/children/Space"; Title = "空间审查" },
    @{ Path = "src/views/GovernmentInvestmentManage/ProjectDeclarationReview/Audit"; Title = "申报项目审核" },
    @{ Path = "src/views/GovernmentInvestmentManage/ProjectDeclarationReview/ReReview/children/Review"; Title = "项目复核" },
    @{ Path = "src/views/GovernmentInvestmentManage/ProjectDeclarationReview/ReReview/children/Document"; Title = "复核请示文件生成" },
    @{ Path = "src/views/GovernmentInvestmentManage/ProjectDeclarationReview/Approval/children/Approve"; Title = "项目批复" },
    @{ Path = "src/views/GovernmentInvestmentManage/ProjectDeclarationReview/Approval/children/Document"; Title = "批复文件生成" },
    @{ Path = "src/views/GovernmentInvestmentManage/ProjectDeclarationReview/NoticeBoard"; Title = "告示牌" },
    @{ Path = "src/views/GovernmentInvestmentManage/ProjectDeclarationReview/KnowledgeBase"; Title = "知识库" },
    @{ Path = "src/views/GovernmentInvestmentManage/ProjectDeclarationReview/Statistics"; Title = "统计分析" },
    @{ Path = "src/views/GovernmentInvestmentManage/SmartReviewManagement/Workbench"; Title = "工作台帐" },
    @{ Path = "src/views/GovernmentInvestmentManage/SmartReviewManagement/Process/children/Registration"; Title = "受理登记管理" },
    @{ Path = "src/views/GovernmentInvestmentManage/SmartReviewManagement/Process/children/Dispatch"; Title = "项目分派管理" },
    @{ Path = "src/views/GovernmentInvestmentManage/SmartReviewManagement/Process/children/SiteSurvey"; Title = "现场踏勘管理" },
    @{ Path = "src/views/GovernmentInvestmentManage/SmartReviewManagement/Process/children/Preliminary/children/Scheme"; Title = "方案智能审核" },
    @{ Path = "src/views/GovernmentInvestmentManage/SmartReviewManagement/Process/children/Preliminary/children/Rectification"; Title = "整改与初审意见管理" },
    @{ Path = "src/views/GovernmentInvestmentManage/SmartReviewManagement/Process/children/Detailed/children/CloudCost"; Title = "智能云造价审核" },
    @{ Path = "src/views/GovernmentInvestmentManage/SmartReviewManagement/Process/children/Detailed/children/Calculation"; Title = "智能算量" },
    @{ Path = "src/views/GovernmentInvestmentManage/SmartReviewManagement/Process/children/Detailed/children/ChiefEngineer"; Title = "总工室协同评审" },
    @{ Path = "src/views/GovernmentInvestmentManage/SmartReviewManagement/Process/children/Detailed/children/Opinion"; Title = "评审意见生成" },
    @{ Path = "src/views/GovernmentInvestmentManage/SmartReviewManagement/Process/children/InternalAudit/children/Application"; Title = "内审会申请管理" },
    @{ Path = "src/views/GovernmentInvestmentManage/SmartReviewManagement/Process/children/InternalAudit/children/Meeting"; Title = "会议管理" },
    @{ Path = "src/views/GovernmentInvestmentManage/SmartReviewManagement/Process/children/DispatchPrinting"; Title = "发文缮印管理" },
    @{ Path = "src/views/GovernmentInvestmentManage/SmartReviewManagement/Archiving"; Title = "办结归档" },
    @{ Path = "src/views/GovernmentInvestmentManage/SmartReviewManagement/Statistics"; Title = "综合统计分析" },
    @{ Path = "src/views/GovernmentInvestmentManage/SmartReviewManagement/CostIndex"; Title = "造价指标体系" },
    @{ Path = "src/views/GovernmentInvestmentManage/SmartReviewManagement/UnitDatabase"; Title = "单位信息库" },
    @{ Path = "src/views/GovernmentInvestmentManage/SmartReviewManagement/NoticeBoard"; Title = "告示牌" },
    @{ Path = "src/views/GovernmentInvestmentManage/SmartReviewManagement/KnowledgeBase"; Title = "知识库" },
    @{ Path = "src/views/GovernmentInvestmentManage/SmartReviewManagement/ExpertDatabase"; Title = "专家库" },
    @{ Path = "src/views/GovernmentInvestmentManage/SmartReviewManagement/Training"; Title = "培训管理" },
    @{ Path = "src/views/GovernmentInvestmentManage/FundPlanManagement/Declaration"; Title = "资金计划申报" },
    @{ Path = "src/views/GovernmentInvestmentManage/FundPlanManagement/AcceptanceReview"; Title = "计划受理审核" },
    @{ Path = "src/views/GovernmentInvestmentManage/FundPlanManagement/ThreeYearRolling"; Title = "三年滚动计划管理" },
    @{ Path = "src/views/GovernmentInvestmentManage/FundPlanManagement/AnnualPlanCompilation/children/Compilation"; Title = "年度计划编制" },
    @{ Path = "src/views/GovernmentInvestmentManage/FundPlanManagement/AnnualPlanCompilation/children/Opinion"; Title = "征求意见" },
    @{ Path = "src/views/GovernmentInvestmentManage/FundPlanManagement/AdjustmentPlan/children/Declaration"; Title = "申报管理" },
    @{ Path = "src/views/GovernmentInvestmentManage/FundPlanManagement/AdjustmentPlan/children/Compilation"; Title = "调整计划编制" },
    @{ Path = "src/views/GovernmentInvestmentManage/FundPlanManagement/ReallocationPlan/children/Declaration"; Title = "申报管理" },
    @{ Path = "src/views/GovernmentInvestmentManage/FundPlanManagement/ReallocationPlan/children/Compilation"; Title = "调剂计划编制" },
    @{ Path = "src/views/GovernmentInvestmentManage/FundPlanManagement/AnnualPlanIssuance/children/Edit"; Title = "编辑下达" },
    @{ Path = "src/views/GovernmentInvestmentManage/FundPlanManagement/AnnualPlanIssuance/children/Dispatch"; Title = "下达发文" },
    @{ Path = "src/views/GovernmentInvestmentManage/FundPlanManagement/Task"; Title = "计划任务管理" },
    @{ Path = "src/views/GovernmentInvestmentManage/FundPlanManagement/MonthlyReport"; Title = "月报填写" },
    @{ Path = "src/views/GovernmentInvestmentManage/FundPlanManagement/Statistics"; Title = "统计分析" },
    @{ Path = "src/views/GovernmentInvestmentManage/DoubleCalculationManagement"; Title = "双算管理" },
    @{ Path = "src/views/GovernmentInvestmentManage/AssetRegistration"; Title = "资产登记管理" },
    @{ Path = "src/views/GovernmentInvestmentManage/PostEvaluationAcceptance"; Title = "后评价及总验收管理" }
)

$wrappers = @(
    @{ Path = "src/views/GovernmentInvestmentManage/AnnualProjectPlanning"; Title = "年度项目谋划与评估管理" },
    @{ Path = "src/views/GovernmentInvestmentManage/AnnualProjectPlanning/Compliance"; Title = "项目合规性审查" },
    @{ Path = "src/views/GovernmentInvestmentManage/ProjectDeclarationReview"; Title = "申报项目智能审查" },
    @{ Path = "src/views/GovernmentInvestmentManage/ProjectDeclarationReview/Preliminary"; Title = "项目初步审查" },
    @{ Path = "src/views/GovernmentInvestmentManage/ProjectDeclarationReview/ReReview"; Title = "项目复核管理" },
    @{ Path = "src/views/GovernmentInvestmentManage/ProjectDeclarationReview/Approval"; Title = "项目批复管理" },
    @{ Path = "src/views/GovernmentInvestmentManage/SmartReviewManagement"; Title = "智能评审管理" },
    @{ Path = "src/views/GovernmentInvestmentManage/SmartReviewManagement/Process"; Title = "智能评审全流程管理" },
    @{ Path = "src/views/GovernmentInvestmentManage/SmartReviewManagement/Process/children/Preliminary"; Title = "项目初评管理" },
    @{ Path = "src/views/GovernmentInvestmentManage/SmartReviewManagement/Process/children/Detailed"; Title = "详细评审管理" },
    @{ Path = "src/views/GovernmentInvestmentManage/SmartReviewManagement/Process/children/InternalAudit"; Title = "内审会管理" },
    @{ Path = "src/views/GovernmentInvestmentManage/FundPlanManagement"; Title = "资金计划管理" },
    @{ Path = "src/views/GovernmentInvestmentManage/FundPlanManagement/AnnualPlanCompilation"; Title = "年度计划编制管理" },
    @{ Path = "src/views/GovernmentInvestmentManage/FundPlanManagement/AdjustmentPlan"; Title = "调整计划编制" },
    @{ Path = "src/views/GovernmentInvestmentManage/FundPlanManagement/ReallocationPlan"; Title = "调剂计划编制" },
    @{ Path = "src/views/GovernmentInvestmentManage/FundPlanManagement/AnnualPlanIssuance"; Title = "年度计划下达" }
)

foreach ($file in $files) {
    $vuePath = Join-Path $file.Path "index.vue"
    $mdPath = Join-Path $file.Path "$($file.Title).md"

    if (-not (Test-Path $vuePath)) {
        $content = @"
<template>
  <div class=""page-container"">
    $($file.Title)
  </div>
</template>

<script setup>
</script>

<style scoped>
.page-container {
  width:100%;height:100%;
}
</style>
"@
        Set-Content -Path $vuePath -Value $content -Encoding UTF8
        Write-Host "Created $vuePath"
    }

    if (-not (Test-Path $mdPath)) {
        $mdContent = "# $($file.Title)"
        Set-Content -Path $mdPath -Value $mdContent -Encoding UTF8
        Write-Host "Created $mdPath"
    }
}

foreach ($wrapper in $wrappers) {
    $vuePath = Join-Path $wrapper.Path "index.vue"
    $mdPath = Join-Path $wrapper.Path "$($wrapper.Title).md"

    if (-not (Test-Path $wrapper.Path)) {
        New-Item -ItemType Directory -Force -Path $wrapper.Path | Out-Null
    }

    if (-not (Test-Path $vuePath)) {
        $content = @"
<template>
  <div class=""container"">
    <router-view></router-view>
  </div>
</template>
"@
        Set-Content -Path $vuePath -Value $content -Encoding UTF8
        Write-Host "Created Wrapper $vuePath"
    }

    if (-not (Test-Path $mdPath)) {
        $mdContent = "# $($wrapper.Title)"
        Set-Content -Path $mdPath -Value $mdContent -Encoding UTF8
        Write-Host "Created Wrapper MD $mdPath"
    }
}
