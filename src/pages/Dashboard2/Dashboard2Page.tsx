// ============================================================
// Dashboard2Page
// - Dashboard2(수용자 상세정보) 전체 화면을 구성하는 최상위 페이지
// - 실제 업무 로직(useDashboard2 등 커스텀 훅)은 여기서만 호출하고,
//   하위 컴포넌트에는 결과값을 props 로만 전달한다 (컴포넌트는 UI 전용)
// ============================================================
import { Loader2 } from "lucide-react";

// hooks (비즈니스 로직)
import { useDashboard2 } from "./hooks/useDashboard2";
import { useInmateProfile } from "./hooks/useInmateProfile";
import { useRiskAssessment } from "./hooks/useRiskAssessment";
import { useRecommendation } from "./hooks/useRecommendation";
import { useEventTimeline } from "./hooks/useEventTimeline";
import { useSocialTreatment } from "./hooks/useSocialTreatment";
import { useDashboard2Popup } from "./hooks/useDashboard2Popup";

// components (퍼블리셔 UI)
import { Dashboard2Header } from "./components/Dashboard2Header";
import { Dashboard2InfoBar } from "./components/Dashboard2InfoBar";
import { Dashboard2Filter } from "./components/Dashboard2Filter";
import { InmateProfileSection } from "./components/InmateProfile/InmateProfileSection";
import { AiComprehensiveSummary } from "./components/AiSummary/AiComprehensiveSummary";
import { AiFactorChangeList } from "./components/AiSummary/AiFactorChangeList";
import { RiskDomainCardList } from "./components/RiskAssessment/RiskDomainCardList";
import { RecidivismRiskGauge } from "./components/RiskAssessment/RecidivismRiskGauge";
import { RecommendedProgramList } from "./components/Recommendation/RecommendedProgramList";
import { RecommendedWorkplaceList } from "./components/Recommendation/RecommendedWorkplaceList";
import { RiskFactorTable } from "./components/FactorAnalysis/RiskFactorTable";
import { ProtectiveFactorTable } from "./components/FactorAnalysis/ProtectiveFactorTable";
import { EventTimelineList } from "./components/EventTimeline/EventTimelineList";
import { EventTimelineTabList } from "./components/EventTimeline/EventTimelineTabList";
import { CounselingRecordTable } from "./components/EventTimeline/CounselingRecordTable";
import { DisciplineRecordTable } from "./components/EventTimeline/DisciplineRecordTable";
import { SpecialInmateInfoTable } from "./components/EventTimeline/SpecialInmateInfoTable";
import { AiActionRecommendation } from "./components/AiAction/AiActionRecommendation";
import { SpecialNoteMemo } from "./components/AiAction/SpecialNoteMemo";
import { SocialTreatmentGradeTabs } from "./components/SocialTreatment/SocialTreatmentGradeTabs";
import { SocialTreatmentTable } from "./components/SocialTreatment/SocialTreatmentTable";
import { Dashboard2Section } from "./components/common/Dashboard2Section";
import { AiBadge } from "./components/common/AiBadge";
import { MoreButton } from "./components/common/MoreButton";

const REGION_OPTIONS = ["서울구치소", "서울남부구치소", "인천구치소", "안양교도소"];

export default function Dashboard2Page() {
  // 1) 전체 데이터 + 조회조건 + 메모/조치 mutation
  const {
    filter,
    changeRegion,
    changeKeyword,
    search,
    refresh,
    data,
    isLoading,
    isError,
    toggleAiAction,
    updateMemo,
    isUpdatingMemo,
  } = useDashboard2();

  // 2) 영역별 세부 로직
  const inmateProfile = useInmateProfile({
    basicInfo: data?.basicInfo,
    statusBadges: data?.statusBadges,
  });
  const riskAssessment = useRiskAssessment({
    riskDomains: data?.riskDomains,
    recidivismGauge: data?.recidivismGauge,
  });
  const recommendation = useRecommendation({ recommendation: data?.recommendation });
  const eventTimeline = useEventTimeline({ eventTimeline: data?.eventTimeline });
  const socialTreatment = useSocialTreatment({ socialTreatment: data?.socialTreatment });
  const { openPopup } = useDashboard2Popup();

  return (
     // ★ 수정 1
    // 기존 min-h-screen bg-slate-50 pb-10
    // → 화면 전체 폭/높이를 사용하도록 변경
    <div className="min-h-screen w-full bg-slate-100">
       {/* 상단 검정 Header */}
      <Dashboard2Header
        userName="Admin"
      />

       {/* 기상 / 재난 정보 Bar */}
      <Dashboard2InfoBar
        temperature="38°C"
        weatherLabel="흐림, 폭염주의"
        disasterMessage1="기상 재난으로 인한 특보명 출력"
        disasterMessage2="기상 재난으로 인한 특보명 출력"
        completedCount={7}
        incompleteCount={3}
        updatedAtLabel="YYYY.MM.DD hh:mm:ss 업데이트"
        onRefresh={refresh}
        onMoreWeather={() => {
          console.log("기상정보 더보기");
        }}
        onMoreDisaster={() => {
          console.log("재난정보 더보기");
        }}
      />

      <Dashboard2Filter
        region={filter.region}
        keyword={filter.keyword}
        regionOptions={REGION_OPTIONS}
        onRegionChange={changeRegion}
        onKeywordChange={changeKeyword}
        onSearch={search}
      />

       {/* ★ 수정 2
          기존:
          mx-auto max-w-[1200px] space-y-4 px-6

          max-w-[1200px] 때문에 화면이 1440px이어도
          콘텐츠가 1200px에서 잘렸음.

          이미지처럼 화면 전체 폭을 사용하도록 변경.
      */}
      <div className="w-full space-y-3 px-3">

      {/* 로딩 */}
        {isLoading && (
          <div className="flex items-center justify-center gap-2 py-20 text-muted-foreground">
            <Loader2 className="size-5 animate-spin" />
            수용자 정보를 불러오는 중입니다.
          </div>
        )}
{/* 오류 */}
        {isError && (
          <div className="flex items-center justify-center py-20 text-sm text-red-500">
            데이터를 불러오지 못했습니다. 새로고침 후 다시 시도해 주세요.
          </div>
        )}
 {/* 검색 전 */}
        {!isLoading && !isError && !data && (
          <div className="flex items-center justify-center py-20 text-sm text-muted-foreground">
            지역과 수용번호(또는 이름)를 입력해 검색해 주세요.
          </div>
        )}

        {data && (
          <>
            {/* ==================================================
                수용자 기본 프로필 영역
            ================================================== */}
            <InmateProfileSection
              basicInfo={inmateProfile.basicInfo}
              statusBadges={inmateProfile.statusBadges}
              isExpanded={inmateProfile.isExpanded}
              onToggleExpanded={inmateProfile.toggleExpanded}
            />

            {/* AI 종합 요약 영역 */}
            <AiComprehensiveSummary
              baseDate={data.aiSummary.baseDate}
              summaryText={data.aiSummary.summaryText}
              factorDate={data.factorChange.baseDate}
              increasedRiskFactors={data.factorChange.increasedRiskFactors}
              increasedProtectiveFactors={data.factorChange.increasedProtectiveFactors}
            />
            {/* ==================================================
                7대 위험영역 및 재범예측지표
            ================================================== */}
            {/* ★ 수정 3
                gap-4 → gap-2
                화면을 넓게 쓰면서 영역 사이 간격을 줄임
            */}
            <div className="grid grid-cols-3 gap-2">
            {/* 7대 위험영역 및 재범예측지표 영역 */}
              <Dashboard2Section
                title="7대 위험영역 및 재범위험 요인"
                baseDateLabel="07.25 ~ 07.26 기준 데이터 비교"
                className="col-span-2"
              >
                <RiskDomainCardList
                  domains={riskAssessment.domains}
                  onSelectDomain={(id) => {
                    riskAssessment.selectDomain(id);
                    openPopup("riskFactorDetail", id);
                  }}
                />
              </Dashboard2Section>

              <Dashboard2Section
                title="AI 기반 재범예측지표 추정등급"
                baseDateLabel={riskAssessment.recidivismGauge?.baseDate}
                titleBadge={<AiBadge />}
              >
                <RecidivismRiskGauge gauge={riskAssessment.recidivismGauge} />
              </Dashboard2Section>
            </div>


 {/* ==================================================
                AI 추천 프로그램 / 작업장
            ================================================== */}
            {/* ★ 수정 4
                gap-4 → gap-2
            */}
            <div className="grid grid-cols-3 gap-2">
            {/* AI 추천 프로그램 / 작업장 영역 */}
              <Dashboard2Section
                title="AI 추천 교육 및 교정/교화 프로그램"
                baseDateLabel={recommendation.baseDate}
                titleBadge={<AiBadge />}
                className="col-span-2"
              >
                <p className="mb-3 text-sm text-slate-600">{recommendation.reasonText}</p>
                <RecommendedProgramList
                  educationPrograms={recommendation.educationPrograms}
                  correctionPrograms={recommendation.correctionPrograms}
                />
              </Dashboard2Section>

              <Dashboard2Section
                title="AI 추천 작업장"
                baseDateLabel={recommendation.baseDate}
                titleBadge={<AiBadge />}
              >
                <RecommendedWorkplaceList workplaces={recommendation.workplaces} />
              </Dashboard2Section>
            </div>
  {/* ==================================================
                최근 30일 위험/보호요인 통계
            ================================================== */}
            {/* ★ 수정 5
                gap-4 → gap-2
            */}
            <div className="grid grid-cols-2 gap-2">
            {/* 최근 30일 위험/보호요인 통계 영역 */}
              <Dashboard2Section
                title="주요 위험요인/보호요인"
                baseDateLabel={data.factorAnalysis.periodLabel}
              >
                <RiskFactorTable rows={data.factorAnalysis.riskFactors} />
              </Dashboard2Section>
              <Dashboard2Section title="&nbsp;" baseDateLabel="">
                <ProtectiveFactorTable rows={data.factorAnalysis.protectiveFactors} />
              </Dashboard2Section>
            </div>


 {/* ==================================================
                최근 주요 사건 / AI 권고 / 메모
            ================================================== */}
            {/* ★ 수정 6
                gap-4 → gap-2
            */}
            <div className="grid grid-cols-3 gap-2">
            {/* 최근 주요 사건 타임라인 + 상담/징벌/특이수용자 탭 + AI 권고조치/메모 영역 */}
            
              <Dashboard2Section
                title="최근 주요 사건 타임라인 (최근 24시간)"
                baseDateLabel={eventTimeline.baseDate}
              >
                <EventTimelineList events={eventTimeline.recentEvents} />
              </Dashboard2Section>

              <Dashboard2Section
                title="AI 권고 조치"
                baseDateLabel={data.aiAction.baseDate}
                className="col-span-1"
              >
                <AiActionRecommendation
                  baseDate={data.aiAction.baseDate}
                  actions={data.aiAction.actions}
                  onToggle={toggleAiAction}
                />
              </Dashboard2Section>

              <Dashboard2Section title="특이사항/메모">
                <SpecialNoteMemo
                  content={data.memo.content}
                  authorName={data.memo.authorName}
                  updatedAt={data.memo.updatedAt}
                  isUpdating={isUpdatingMemo}
                  onEdit={() => {
                    const next = window.prompt("메모를 수정합니다.", data.memo.content);
                    if (next !== null) updateMemo(next);
                  }}
                />
              </Dashboard2Section>
            </div>

<div className="grid grid-cols-3 gap-2 items-start">
            {/* 상담기록 / 징벌·규율위반 / 특이수용자정보 탭 영역 */}
            <Dashboard2Section title="상세 기록" className="col-span-2">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <EventTimelineTabList
                    tabs={eventTimeline.tabs}
                    activeTab={eventTimeline.activeTab}
                    onChangeTab={eventTimeline.changeTab}
                  />
                  <MoreButton label="전체 보기" onClick={() => openPopup("counselingFull")} />
                </div>

                {eventTimeline.activeTab === "counseling" && (
                  <CounselingRecordTable
                    summary={eventTimeline.counselingSummary}
                    records={eventTimeline.counselingRecords}
                    onViewOriginal={(id) => openPopup("counselingFull", id)}
                    onViewAll={() => openPopup("counselingFull")}
                  />
                )}
                {eventTimeline.activeTab === "discipline" && (
                  <DisciplineRecordTable records={eventTimeline.disciplineRecords} />
                )}
                {eventTimeline.activeTab === "specialInfo" && (
                  <SpecialInmateInfoTable rows={eventTimeline.specialInfoRows} />
                )}
              </div>
            </Dashboard2Section>

            {/* 사회적 처우 현황 영역 */}
            <Dashboard2Section title="사회적 처우 현황" baseDateLabel={socialTreatment.baseDate}>
              <div className="space-y-4">
                <div className="text-center">
                  <p className="text-xs text-muted-foreground">교정성적</p>
                  <p className="text-xl font-bold text-emerald-600">{socialTreatment.currentGrade}</p>
                </div>
                <SocialTreatmentGradeTabs
                  gradeTabs={socialTreatment.gradeTabs}
                  activeGrade={socialTreatment.activeGrade}
                  onChangeGrade={socialTreatment.changeGrade}
                />
                <SocialTreatmentTable
                  reviewNote={socialTreatment.reviewNote}
                  rows={socialTreatment.rows}
                  onOpenDetail={() => openPopup("socialTreatmentDetail")}
                />
              </div>
            </Dashboard2Section>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
