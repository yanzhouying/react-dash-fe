// ============================================================
// Dashboard2 Mock 데이터
// - 현재는 Mock 데이터를 사용하고, 추후 자바 REST API 응답으로 교체 예정
// - dashboard2Service.ts 에서만 참조하고, 컴포넌트/훅에서는 직접 참조하지 않음
// ============================================================
import type { Dashboard2ResponseData } from "../types/dashboard2";

export const mockDashboard2Response: Dashboard2ResponseData = {
   weatherAlerts: [
    { id: "w1", noticeText: "기상 재난으로 인한 특보발생", levelText: "온열질환 강함" },
    { id: "w2", noticeText: "기상 재난으로 인한 특보발생", levelText: "온열질환 강함" },
  ],
  actionStatus: { completedCount: 0, incompleteCount: 0 },
  basicInfo: {
    inmateId: "00기0000",
    name: "김아무개",
    photoUrl: "",
    facilityName: "서울구치소",
    age: 32,
    gender: "남",
    nationality: "대한민국",
    status: "수형자",
    mainCharge: "아동·청소년의 성보호에 관한 법률 위반",
    sentence: "징역 90년 6개월",
    admissionDate: "yyyy.mm.dd",
    sentenceEndDate: "yyyy.mm.dd",
    finalSentenceEndDate: "yyyy.mm.dd",
    securityGrade: "S1급",
    existingRepiGrade: "REPI-5",
    currentLocation: "A동 2층 2-3/금속가공 1반",
    baseDateTime: "2027.07.27 hh:mm:ss",
    disclaimerText:
      "※ AI 분석 결과는 업무 판단 지원을 위한 참고 정보이며, 실제 사실 또는 최종 판단을 의미하지 않습니다.",
  },
  statusBadges: [
    { id: "b1", label: "일일중점 위험 대상", type: "warning" },
    { id: "b2", label: "특이수용자", type: "special" },
    { id: "b3", label: "고위험", type: "ml-risk", scoreLabel: "ML" },
  ],
  aiSummary: {
    baseDate: "07.26 기준",
    summaryText:
      "김OO 수용자는 현재 폭력성, 자해·자살 및 권리남용 위험이 높거나 주의가 필요한 상태입니다. 최근 징벌·규율위반이 증가하고 상담기록에서 절망감과 분노 관련 표현이 확인되었습니다. 반면 가족 교류, 작업 참여 및 프로그램 참여 등 보호요인은 유지되고 있습니다. 집중상담과 생활지도, 관찰 수준의 재검토가 필요합니다.",
  },
  factorChange: {
    baseDate: "07.26 기준",
    increasedRiskFactors: [
      { id: "rf1", label: "징벌 발생" },
      { id: "rf2", label: "규율위반 발생" },
      { id: "rf3", label: "동료 수용자와의 갈등" },
    ],
    increasedProtectiveFactors: [
      { id: "pf1", label: "가족 면회 및 접견" },
      { id: "pf2", label: "직업 참여" },
      { id: "pf3", label: "종교 또는 상담 참여" },
    ],
  },
  riskDomains: [
    { id: "d1", name: "폭력성", level: "높음", trendValue: 2, trend: "up" },
    { id: "d2", name: "정신건강 문제", level: "높음", trendValue: 2, trend: "up" },
    { id: "d3", name: "자살 위험성", level: "높음", trendValue: 2, trend: "up" },
    { id: "d4", name: "자해 위험성", level: "높음", trendValue: 2, trend: "up" },
    { id: "d5", name: "신체건강 문제", level: "주의", trendValue: 0, trend: "flat" },
    { id: "d6", name: "도주", level: "낮음", trendValue: 2, trend: "up" },
    { id: "d7", name: "부정물품수수", level: "낮음", trendValue: 2, trend: "up" },
    { id: "d8", name: "권리 남용", level: "낮음", trendValue: 2, trend: "up" },
  ],
  recidivismGauge: {
    baseDate: "07.26 기준",
    currentGrade: 1,
    gradeLabels: [
      { grade: 1, label: "1등급" },
      { grade: 2, label: "2등급" },
      { grade: 3, label: "3등급" },
      { grade: 4, label: "4등급" },
      { grade: 5, label: "5등급" },
    ],
    description: "재범률 낮음 ~ 재범률 높음",
  },
  recommendation: {
    baseDate: "07.26 기준",
    programReasonText:
      "장기 수용자로 기본 성폭력 치료 교육은 완료된 상태입니다. AI 기반 재범예측지표 추등급이 '1등급'으로 평가되었고 출소 잔여일이 6개월 미만이므로, '출소예정자 사회적응 훈련' 및 '성범죄 재발방지 심화/사후관리', '취업·복지 연계' 프로그램을 최우선 배치합니다.",
    workplaceReasonText:
      "S1 개방처우급 달성 수용자로 무징벌 6개월 이상 유지, 용접기능사 자격 보유, 도주 위험도 최저(0점). 외부 기업 통근작업 및 구외작업장 추천 대상자입니다.",
    educationPrograms: [
      { id: "e1", name: "출소예정자 정보화 및 스마트 사회적응 교육" },
      { id: "e2", name: "출소자 주거·복지 및 권리·의무 법률 교육" },
      { id: "e3", name: "HUG 취업 준비 및 이력서 작성 클리닉" },
    ],
    correctionPrograms: [
      { id: "c1", name: "성폭력 재발방지 심화 및 자기통제 과정" },
      { id: "c2", name: "장기수용자 출소전 정서안정 및 불안완화 집단상담" },
      { id: "c3", name: "피해자 이해 및 자발적 성찰 회복재판 과정" },
    ],
    workplaces: [
      { id: "w1", name: "(주)OOO기업 (외부기업 통근작업장)" },
      { id: "w2", name: "교도소 구외 스마트팜 (구외작업장)" },
      { id: "w3", name: "벽돌 제작 공장 (구외작업장)" },
    ],
  },
  factorAnalysis: {
    periodLabel: "최근 30일 기준 (06.03 ~ 07.26)",
    riskFactors: [
      { id: "r1", factorName: "징벌 발생", occurrenceCount: 1, changeCount: 1, changeDirection: "up" },
      { id: "r2", factorName: "규율위반 발생", occurrenceCount: 5, changeCount: 3, changeDirection: "up" },
      { id: "r3", factorName: "상담 거부/희피", occurrenceCount: 1, changeCount: 0, changeDirection: "flat" },
      { id: "r4", factorName: "자살/자해 관련 표현", occurrenceCount: 1, changeCount: 0, changeDirection: "flat" },
      { id: "r5", factorName: "동료 수용자와의 갈등", occurrenceCount: 1, changeCount: 1, changeDirection: "up" },
      { id: "r6", factorName: "보호실 또는 진정실 수용", occurrenceCount: 0, changeCount: 0, changeDirection: "flat" },
      { id: "r7", factorName: "접견/전화", occurrenceCount: 1, changeCount: 1, changeDirection: "up" },
      { id: "r8", factorName: "작업 취소", occurrenceCount: 1, changeCount: 1, changeDirection: "up" },
      { id: "r9", factorName: "위험 관련 비정형 기록", occurrenceCount: 1, changeCount: 1, changeDirection: "up" },
    ],
    protectiveFactors: [
      { id: "p1", factorName: "가족 면회 및 접견", occurrenceCount: 1, changeCount: 1, changeDirection: "up" },
      { id: "p2", factorName: "작업 참여", occurrenceCount: 5, changeCount: 3, changeDirection: "up" },
      { id: "p3", factorName: "교정/교화 프로그램 참여", occurrenceCount: 1, changeCount: 0, changeDirection: "flat" },
      { id: "p4", factorName: "교육 참여", occurrenceCount: 1, changeCount: 0, changeDirection: "flat" },
      { id: "p5", factorName: "종교 또는 상담 참여", occurrenceCount: 10, changeCount: 9, changeDirection: "up" },
      { id: "p6", factorName: "징벌 발생", occurrenceCount: 0, changeCount: 0, changeDirection: "flat" },
      { id: "p7", factorName: "직원 지시 이행", occurrenceCount: 1, changeCount: 0, changeDirection: "flat" },
      { id: "p8", factorName: "자격증 취득/직업훈련 참여", occurrenceCount: 1, changeCount: 0, changeDirection: "flat" },
      { id: "p9", factorName: "심리치료 교육 참여", occurrenceCount: 1, changeCount: 0, changeDirection: "flat" },
    ],
  },
  eventTimeline: {
    baseDate: "07.26 기준",
    recentEvents: [
      { id: "t1", dateTime: "07.26 14:55", title: "징벌 발생", description: "동료 OOO(수용번호)와 폭행으로 인한 징벌 발생" },
      { id: "t2", dateTime: "07.26 08:30", title: "가족 면회 및 접견", description: "아내와 어머니 면회" },
      { id: "t3", dateTime: "07.25 16:00", title: "작업 참여", description: "종이 상자 제작 작업 참여" },
    ],
    counselingSummary: {
      exploratory: 0,
      intensive: 0,
      followUp: 0,
      suicideRiskAssessment: 0,
    },
    counselingRecords: Array.from({ length: 10 }).map((_, idx) => ({
      id: `c${idx + 1}`,
      dateTime: "yyyy.mm.dd",
      type: ["탐색 상담", "집중 상담", "후속 상담", "자살 위험 평..."][idx % 4],
      category: "심리치료",
      counselor: "교사 000",
      aiSummary: "최근 우울감",
      evaluation: "자살위험 상승",
      followUp: "집중 상담 필요",
    })),
    disciplineRecords: [],
    specialInfoRows: [],
  },
  aiAction: {
    baseDate: "07.26 기준",
    actions: [
      { id: "a1", label: "집중상담 지속", checked: false },
      { id: "a2", label: "자살위험 모니터링 및 안전계획 수립", checked: true },
      { id: "a3", label: "최근 상담/동정관찰 기록 확인", checked: true },
      { id: "a4", label: "분노조절 또는 충동관리 프로그램 참여", checked: true },
      { id: "a5", label: "야간 관찰 수준 재검토", checked: false },
      { id: "a6", label: "의료/심리치료 연계", checked: false },
      { id: "a7", label: "가족 교류 및 보호요인 유지", checked: false },
      { id: "a8", label: "사회복귀 준비 지원", checked: false },
      { id: "a9", label: "위험 관련 비정형 기록", checked: false },
    ],
  },
  memo: {
    content:
      "재판 일정 임박으로 인해 심리적 불안이 급격히 증가한 상태. 최근 약물 복용 중단으로 인해 증상 악화, 자해 가능성 높음.",
    authorName: "OOO 교도관",
    updatedAt: "2026.07.26 18:20",
  },
  socialTreatment: {
    baseDate: "07.26 기준",
    currentGrade: "최우수 모범수용자",
    reviewNote: "외부교통 또는 사회복귀 관련 검토사항 검토중",
    rows: [
      { id: "s1", itemName: "작업 참여 및 성실도", value: "10건", status: "매우 우수" },
      { id: "s2", itemName: "직업훈련 참여", value: "2건", status: "우수" },
      { id: "s3", itemName: "교육 참여", value: "2건", status: "우수" },
      { id: "s4", itemName: "교정/교화 프로그램 참여", value: "1건", status: "보통" },
      { id: "s5", itemName: "종교활동", value: "8건", status: "매우 우수" },
      { id: "s6", itemName: "봉사 또는 자원활동", value: "10건", status: "매우 우수" },
      { id: "s7", itemName: "가족 면회/접견/전화", value: "1건", status: "매우 우수" },
      { id: "s8", itemName: "포상/격려", value: "6개월 이상", status: "매우 우수" },
      { id: "s9", itemName: "징벌 없이 생활한 기간", value: "1건", status: "매우 우수" },
      { id: "s10", itemName: "자격증 취득 또는 교육성과", value: "1건", status: "보통" },
      { id: "s11", itemName: "진로/직업교육 참여", value: "2건", status: "우수" },
    ],
  },
};
