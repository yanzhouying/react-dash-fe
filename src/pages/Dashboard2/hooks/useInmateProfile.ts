/**
 * 기본정보/상태뱃지 데이터 관리
 */

// ============================================================
// useInmateProfile
// - 수용자 기본정보(InmateBasicInfo) 및 상태뱃지(StatusBadge) 관련 로직
// - 현재는 상세정보 표시 영역 접기/펼치기 상태만 관리 (데이터는 부모로부터 받음)
// ============================================================
import { useState, useCallback } from "react";
import type { InmateBasicInfo, InmateStatusBadge } from "../types/dashboard2";

interface UseInmateProfileParams {
  basicInfo?: InmateBasicInfo;
  statusBadges?: InmateStatusBadge[];
}

export function useInmateProfile({ basicInfo, statusBadges }: UseInmateProfileParams) {
  // 기본정보 표 "해당 영역 열기/접기" 상태
  const [isExpanded, setIsExpanded] = useState(true);

  const toggleExpanded = useCallback(() => {
    setIsExpanded((prev) => !prev);
  }, []);

  return {
    basicInfo,
    statusBadges: statusBadges ?? [],
    isExpanded,
    toggleExpanded,
  };
}
