/**
 * 추천 프로그램/작업장 데이터 관리
 */

// ============================================================
// useRecommendation
// - AI 추천 교육/교정·교화 프로그램, 추천 작업장 데이터 관리
// ============================================================
import type { RecommendationData } from "../types/dashboard2";

interface UseRecommendationParams {
  recommendation?: RecommendationData;
}

export function useRecommendation({ recommendation }: UseRecommendationParams) {
  return {
    baseDate: recommendation?.baseDate ?? "",
    reasonText: recommendation?.reasonText ?? "",
    educationPrograms: recommendation?.educationPrograms ?? [],
    correctionPrograms: recommendation?.correctionPrograms ?? [],
    workplaces: recommendation?.workplaces ?? [],
  };
}
