/**
 * 사회적 처우 등급탭 및 항목별 데이터 관리
 */

// ============================================================
// useSocialTreatment
// - 사회적 처우 현황(교정성적 등급 탭, 항목별 값/상태) 데이터 관리
// ============================================================
import { useEffect, useState, useCallback } from "react";
import type { SocialTreatmentData, SocialTreatmentGrade } from "../types/dashboard2";

const GRADE_TABS: SocialTreatmentGrade[] = [
  "일반 수용자",
  "성실 수용자",
  "우수 수용자",
  "최우수 모범수용자",
];

interface UseSocialTreatmentParams {
  socialTreatment?: SocialTreatmentData;
}

export function useSocialTreatment({ socialTreatment }: UseSocialTreatmentParams) {
  const [activeGrade, setActiveGrade] = useState<SocialTreatmentGrade>(
    socialTreatment?.currentGrade ?? "일반 수용자"
  );

  // 서버 데이터가 뒤늦게 도착했을 때 실제 현재 등급으로 탭 동기화
  useEffect(() => {
    if (socialTreatment?.currentGrade) {
        setActiveGrade(
            socialTreatment.currentGrade
        );
    }
}, [
    socialTreatment?.currentGrade
]);

//useMemo의 목적은 값을 계산해서 반환하는 것입니다.
//렌더링 과정에서 상태를 변경하고 있습니다.
//사용자가 선택해서 변경하는 값이라면 useEffect+useState 조합으로 엄격히 하고있음
//   useMemo(() => {
//     if (socialTreatment?.currentGrade) {
//       setActiveGrade(socialTreatment.currentGrade);
//     }
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [socialTreatment?.currentGrade]);

  const changeGrade = useCallback((grade: SocialTreatmentGrade) => {
    setActiveGrade(grade);
  }, []);

  return {
    gradeTabs: GRADE_TABS,
    activeGrade,
    changeGrade,
    currentGrade: socialTreatment?.currentGrade,
    reviewNote: socialTreatment?.reviewNote ?? "",
    rows: socialTreatment?.rows ?? [],
    baseDate: socialTreatment?.baseDate ?? "",
  };
}
