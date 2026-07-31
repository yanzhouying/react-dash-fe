/**
 * 페이지 전체 데이터 및 조회 상태 관리 (추후 TanStack Query 연동)
 */
// ============================================================
// useDashboard2
// - Dashboard2 페이지 전체 데이터 및 조회조건(필터) 상태 관리
// - TanStack Query 로 서버 상태(data/isLoading/error) 관리
// - 컴포넌트는 이 훅이 반환하는 값만 props 로 전달받아 사용 (UI 로직 없음)
// ============================================================
import { useState, useCallback } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  fetchDashboard2Data,
  updateAiActionChecked,
  updateInmateMemo,
} from "../services/dashboard2Service";
import type { Dashboard2FilterParams } from "../types/dashboard2";

const DEFAULT_FILTER: Dashboard2FilterParams = {
  region: "서울구치소",
  keyword: "",
};

export function useDashboard2() {
  const queryClient = useQueryClient();
  const [filter, setFilter] = useState<Dashboard2FilterParams>(DEFAULT_FILTER);

  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useQuery({
    queryKey: ["dashboard2", filter],
    queryFn: () => fetchDashboard2Data(filter),
    enabled: !!filter.keyword, // 검색어가 있어야 조회 (수용번호/이름 검색 후 상세 진입)
    staleTime: 1000 * 60, // 1분
  });

  /** 조회조건 변경 (지역 선택) */
  const changeRegion = useCallback((region: string) => {
    setFilter((prev) => ({ ...prev, region }));
  }, []);

  /** 검색어 변경 (수용번호/이름 입력) */
  const changeKeyword = useCallback((keyword: string) => {
    setFilter((prev) => ({ ...prev, keyword }));
  }, []);

  /** 검색 버튼 클릭 -> 재조회 */
  const search = useCallback(() => {
    refetch();
  }, [refetch]);

  /** 새로고침 버튼 클릭 */
  const refresh = useCallback(() => {
    refetch();
  }, [refetch]);

  /** AI 권고 조치 체크 상태 변경 (낙관적 업데이트 없이 완료 후 재조회) */
  const actionCheckMutation = useMutation({
    mutationFn: ({ actionId, checked }: { actionId: string; checked: boolean }) =>
      updateAiActionChecked(data?.basicInfo.inmateId ?? "", actionId, checked),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["dashboard2", filter] });
    },
  });

  /** 특이사항/메모 수정 */
  const memoUpdateMutation = useMutation({
    mutationFn: (content: string) =>
      updateInmateMemo(data?.basicInfo.inmateId ?? "", content),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["dashboard2", filter] });
    },
  });

  return {
    filter,
    changeRegion,
    changeKeyword,
    search,
    refresh,
    data,
    isLoading,
    isFetching,
    isError,
    error,
    toggleAiAction: (actionId: string, checked: boolean) =>
      actionCheckMutation.mutate({ actionId, checked }),
    isTogglingAction: actionCheckMutation.isPending,
    updateMemo: (content: string) => memoUpdateMutation.mutate(content),
    isUpdatingMemo: memoUpdateMutation.isPending,
  };
}
