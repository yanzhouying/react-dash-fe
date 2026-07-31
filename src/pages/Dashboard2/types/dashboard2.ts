// ============================================================
// Dashboard2 (수용자 상세정보) 화면에서 사용하는 TypeScript 타입 정의
// InmateProfile / RiskAssessment / Recommendation /
// EventTimeline / SocialTreatment 등 데이터 타입
// ============================================================

/** 수용자 상단 상태 뱃지 (일일중점 위험대상, 특이수용자, 고위험 ML 등) */
export interface InmateStatusBadge {
  id: string;
  label: string;
  type: "warning" | "special" | "ml-risk";
  scoreLabel?: string; // ex) "고위험 ML"
}

/** 수용자 기본 신상 정보 */
export interface InmateBasicInfo {
  inmateId: string; // 수용번호 inmateNumber
  name: string; // 수용자명
  photoUrl?: string;
  facilityName: string; // 수용기관 institution
  age: number;
  gender: "남" | "여";
  nationality: string;
  status: string; // 현재 신분 (수형자 등)
  mainCharge: string; // 주요 죄명 mainCrime
  sentence: string; // 형명 및 형기
  admissionDate: string; // 입소일
  sentenceEndDate: string; // 형기종료일
  finalSentenceEndDate: string; // 최종 형기종료일
  securityGrade: string; // 경비처우급
  existingRepiGrade: string; // 기존 REPI 등급 repiGrade

  currentLocation: string; // 현재 수용거실/작업장명 cellName
  baseDateTime: string; // 기준일시
  disclaimerText?: string; // AI 분석 결과 안내 문구
}

/** AI 종합 요약 */
export interface AiComprehensiveSummary {
  baseDate: string;
  summaryText: string;
}

/** 전일 대비 증가한 위험요인 / 보호요인 태그 */
export interface FactorChangeTag {
  id: string;
  label: string;
}

export interface AiFactorChangeData {
  baseDate: string;
  increasedRiskFactors: FactorChangeTag[];
  increasedProtectiveFactors: FactorChangeTag[];
}

/** 7대 위험영역 등급 */
export type RiskLevel = "높음" | "주의" | "낮음";
export type RiskTrend = "up" | "down" | "flat";

export interface RiskDomain {
  id: string;
  name: string; // 폭력성, 정신건강 문제, 자살 위험성 등
  level: RiskLevel;
  trendValue: number; // 증감 수치 (+2 등)
  trend: RiskTrend;
}

/** AI 기반 재범예측지표 추정등급 (1~5등급) */
export interface RecidivismRiskGauge {
  baseDate: string;
  currentGrade: 1 | 2 | 3 | 4 | 5;
  gradeLabels: { grade: 1 | 2 | 3 | 4 | 5; label: string }[];
  description: string; // "제범률 낮음" ~ "제범률 높음"
}

/** AI 추천 프로그램 / 작업장 */
export interface RecommendedProgram {
  id: string;
  name: string;
}

export interface RecommendedWorkplace {
  id: string;
  name: string;
}

export interface RecommendationData {
  baseDate: string;
  reasonText: string; // 추천 사유 설명 텍스트
  educationPrograms: RecommendedProgram[];
  correctionPrograms: RecommendedProgram[];
  workplaces: RecommendedWorkplace[];
}

/** 최근 30일 위험요인/보호요인 통계 테이블 */
export interface FactorStatRow {
  id: string;
  factorName: string;
  occurrenceCount: number;
  changeCount: number;
  changeDirection: "up" | "down" | "flat";
}

export interface FactorAnalysisData {
  periodLabel: string; // "최근 30일 기준 (06.03 ~ 07.26)"
  riskFactors: FactorStatRow[];
  protectiveFactors: FactorStatRow[];
}

/** 최근 주요 사건 타임라인 (최근 24시간) */
export interface TimelineEvent {
  id: string;
  dateTime: string;
  title: string;
  description: string;
}

/** 상담기록 탭 */
export interface CounselingRecord {
  id: string;
  dateTime: string;
  type: string; // 상담 유형 (탐색상담, 집중상담 등)
  category: string; // 과 유형 (심리치료 등)
  counselor: string; // 상담자
  aiSummary: string; // 주요 상담 내용 AI 요약
  evaluation: string; // 상담자 평가
  followUp: string; // 후속조치
}

export interface CounselingSummaryCount {
  exploratory: number; // 탐색 상담
  intensive: number; // 집중 상담
  followUp: number; // 후속 상담
  suicideRiskAssessment: number; // 자살 위험 평가 상담
}

/** 징벌/규율위반 및 보호실/진정실 수용 탭 */
export interface DisciplineRecord {
  id: string;
  dateTime: string;
  type: string; // 징벌, 규율위반, 보호실 수용 등
  content: string;
  status: string;
}

/** 특이수용자 정보 및 기타 참고자료 탭 */
export interface SpecialInmateInfoRow {
  id: string;
  category: string;
  content: string;
  updatedAt: string;
}

export type EventTimelineTabKey = "counseling" | "discipline" | "specialInfo";

export interface EventTimelineData {
  baseDate: string;
  recentEvents: TimelineEvent[];
  counselingSummary: CounselingSummaryCount;
  counselingRecords: CounselingRecord[];
  disciplineRecords: DisciplineRecord[];
  specialInfoRows: SpecialInmateInfoRow[];
}

/** AI 권고 조치 */
export interface AiActionItem {
  id: string;
  label: string;
  checked: boolean;
}

export interface AiActionData {
  baseDate: string;
  actions: AiActionItem[];
}

/** 특이사항/메모 */
export interface SpecialNoteMemo {
  content: string;
  authorName: string;
  updatedAt: string;
}

/** 사회적 처우 현황 */
export type SocialTreatmentGrade = "일반 수용자" | "성실 수용자" | "우수 수용자" | "최우수 모범수용자";
export type SocialTreatmentStatus = "매우 우수" | "우수" | "보통" | "미흡";

export interface SocialTreatmentRow {
  id: string;
  itemName: string;
  value: string;
  status: SocialTreatmentStatus;
}

export interface SocialTreatmentData {
  baseDate: string;
  currentGrade: SocialTreatmentGrade;
  reviewNote: string; // 외부교통 또는 사회복귀 관련 검토사항
  rows: SocialTreatmentRow[];
}

/** Dashboard2 조회 조건 (필터) */
export interface Dashboard2FilterParams {
  region: string; // 지역 (서울구치소 등)
  keyword: string; // 수용번호/이름 검색어
}

/** Dashboard2 전체 응답 데이터 */
export interface Dashboard2ResponseData {
  weatherAlerts:weatherAlerts[];
  actionStatus:ActionStatus;
  basicInfo: InmateBasicInfo;
  statusBadges: InmateStatusBadge[];
  aiSummary: AiComprehensiveSummary;
  factorChange: AiFactorChangeData;
  riskDomains: RiskDomain[];
  recidivismGauge: RecidivismRiskGauge;
  recommendation: RecommendationData;
  factorAnalysis: FactorAnalysisData;
  eventTimeline: EventTimelineData;
  aiAction: AiActionData;
  memo: SpecialNoteMemo;
  socialTreatment: SocialTreatmentData;
}


export interface weatherAlerts{
  id: string;
   noticeText: string;
    levelText: string; 
}

export interface ActionStatus {
  completedCount: number;
  incompleteCount: number;
}