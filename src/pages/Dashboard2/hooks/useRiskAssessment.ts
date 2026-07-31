/**
 * 7대 위험영역, 재범예측등급 데이터 관리
 */

// ============================================================
// useRiskAssessment
// - 7대 위험영역(RiskDomain) 목록과 AI 재범예측지표(RecidivismRiskGauge) 로직 관리
// - 위험영역 카드 클릭 시 선택된 카드(팝업 연동 등)를 관리
// ============================================================
import { useMemo, useState, useCallback } from "react";
import type { RiskDomain, RecidivismRiskGauge } from "../types/dashboard2";

interface UseRiskAssessmentParams {
  riskDomains?: RiskDomain[];
  recidivismGauge?: RecidivismRiskGauge;
}

export function useRiskAssessment({ riskDomains, recidivismGauge }: UseRiskAssessmentParams) {
  const [selectedDomainId, setSelectedDomainId] = useState<string | null>(null);

  const domains = useMemo(() => riskDomains ?? [], [riskDomains]);

  const selectDomain = useCallback((domainId: string) => {
    setSelectedDomainId(domainId);
  }, []);

  const selectedDomain = useMemo(
    () => domains.find((d) => d.id === selectedDomainId) ?? null,
    [domains, selectedDomainId]
  );

  return {
    domains,
    selectedDomain,
    selectDomain,
    recidivismGauge,
  };
}
