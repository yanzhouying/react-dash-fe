/**
 * 탭 전환(상담/징벌/특이수용자) 및 타임라인·표 데이터 관리
 */

// ============================================================
// useEventTimeline
// - 최근 24시간 사건 타임라인 데이터 관리
// - 상담기록 / 징벌·규율위반 및 보호실·진정실 수용 / 특이수용자정보 탭 전환 관리
// ============================================================
import { useState, useCallback, useMemo } from "react";
import type { EventTimelineData, EventTimelineTabKey } from "../types/dashboard2";

interface UseEventTimelineParams {
  eventTimeline?: EventTimelineData;
}

const TAB_LABELS: Record<EventTimelineTabKey, string> = {
  counseling: "상담 기록",
  discipline: "징벌/규율 위반 및 보호실/진정실 수용",
  specialInfo: "특이수용자 정보 및 기타 참고자료",
};

export function useEventTimeline({ eventTimeline }: UseEventTimelineParams) {
  const [activeTab, setActiveTab] = useState<EventTimelineTabKey>("counseling");

  const changeTab = useCallback((tab: EventTimelineTabKey) => {
    setActiveTab(tab);
  }, []);

  const tabs = useMemo(
    () =>
      (Object.keys(TAB_LABELS) as EventTimelineTabKey[]).map((key) => ({
        key,
        label: TAB_LABELS[key],
      })),
    []
  );

  return {
    recentEvents: eventTimeline?.recentEvents ?? [],
    counselingSummary: eventTimeline?.counselingSummary,
    counselingRecords: eventTimeline?.counselingRecords ?? [],
    disciplineRecords: eventTimeline?.disciplineRecords ?? [],
    specialInfoRows: eventTimeline?.specialInfoRows ?? [],
    baseDate: eventTimeline?.baseDate ?? "",
    tabs,
    activeTab,
    changeTab,
  };
}
