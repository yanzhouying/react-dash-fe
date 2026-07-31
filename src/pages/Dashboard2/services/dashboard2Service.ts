/**
 * 수용자 상세조회 API (추후 REST API로 교체)
 */
// ============================================================
// Dashboard2 조회 API 서비스
// - axios 인스턴스를 통해 자바 REST API 호출 (추후 교체)
// - 현재는 USE_MOCK = true 로 두어 Mock 데이터 사용
// - 컴포넌트/훅은 이 서비스만 참조하고 axios/mock 을 직접 알지 못함
// ============================================================
import axios from "axios";
import type { Dashboard2FilterParams, Dashboard2ResponseData } from "../types/dashboard2";
import { mockDashboard2Response } from "./dashboard2Mock";

// 추후 REST API 교체 시 실제 base url 로 변경
const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? "/api",
  timeout: 10000,
});

// 실제 백엔드(REST API) 연동 전까지는 Mock 데이터를 사용
const USE_MOCK = true;

/** 임의 지연 (Mock 환경에서 실제 네트워크 호출처럼 로딩 상태를 확인하기 위함) */
function delay<T>(value: T, ms = 300): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

/**
 * 수용자 상세정보(Dashboard2) 조회
 * GET /api/dashboard2/inmates?region=&keyword=
 */
export async function fetchDashboard2Data(
  params: Dashboard2FilterParams
): Promise<Dashboard2ResponseData> {
  if (USE_MOCK) {
    return delay(mockDashboard2Response);
  }

  const { data } = await apiClient.get<Dashboard2ResponseData>("/dashboard2/inmates", {
    params,
  });
  return data;
}

/**
 * 특이사항/메모 수정
 * PUT /api/dashboard2/inmates/{inmateId}/memo
 */
export async function updateInmateMemo(inmateId: string, content: string): Promise<void> {
  if (USE_MOCK) {
    await delay(undefined, 200);
    return;
  }

  await apiClient.put(`/dashboard2/inmates/${inmateId}/memo`, { content });
}

/**
 * AI 권고 조치 체크 상태 변경
 * PATCH /api/dashboard2/inmates/{inmateId}/actions/{actionId}
 */
export async function updateAiActionChecked(
  inmateId: string,
  actionId: string,
  checked: boolean
): Promise<void> {
  if (USE_MOCK) {
    await delay(undefined, 150);
    return;
  }

  await apiClient.patch(`/dashboard2/inmates/${inmateId}/actions/${actionId}`, { checked });
}
