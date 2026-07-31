/**
 * Popup 열기/닫기 및 선택 대상 관리
 */
// ============================================================
// useDashboard2Popup
// - Dashboard2 에서 사용하는 Popup(Popup01~10) 열기/닫기 및 선택 대상 관리
// - Popup 컴포넌트는 이 훅이 반환하는 open/close/target 을 props 로 전달받아 사용
// ============================================================
import { useState, useCallback } from "react";

export type Dashboard2PopupKey =
  | "riskFactorDetail" // 위험요인 상세 (Popup01)
  | "counselingFull" // 상담기록 전체보기 (Popup02)
  | "socialTreatmentDetail" // 사회적 처우 상세 (Popup03)
  | null;

export function useDashboard2Popup() {
  const [openPopupKey, setOpenPopupKey] = useState<Dashboard2PopupKey>(null);
  const [popupTargetId, setPopupTargetId] = useState<string | null>(null);

  const openPopup = useCallback((key: Dashboard2PopupKey, targetId?: string) => {
    setOpenPopupKey(key);
    setPopupTargetId(targetId ?? null);
  }, []);

  const closePopup = useCallback(() => {
    setOpenPopupKey(null);
    setPopupTargetId(null);
  }, []);

  return {
    openPopupKey,
    popupTargetId,
    openPopup,
    closePopup,
  };
}
