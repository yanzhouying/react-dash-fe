import type { CategoryId } from "../constants/categories";

export type MessageRole = "user" | "assistant";

export interface ChatFile {
  id: string;
  name: string;
  mimeType: string;
}

/**
 * 서버가 "심리상담" 항목으로 판별한 경우 내려주는 구조화된 상담결과 요약.
 * (질의 텍스트든 업로드 파일이든 상관없이, 분류 결과가 심리상담이면 이 형태로 응답)
 */
export interface CounselingSummary {
  targetName: string; // 예: "OOO 수용자"
  overview: string; // 상담 개요
  diagnosis: string; // 임상적 진단
  keyPoints: string[]; // 핵심 특이사항 (불릿, 하위 항목 포함 가능)
  riskLevel: string; // 위험도 평가 (예: "자해/자살 위험도: 고위험")
}

export interface ChatMessage {
  id: string;
  role: MessageRole;
  text: string;
  files?: ChatFile[];
  isSummary?: boolean;
  counselingSummary?: CounselingSummary;
  createdAt: string;
}

export interface ChatSession {
  id: string;
  categoryId: CategoryId;
  title: string;
  messages: ChatMessage[];
  unreadCount?: number; // 사이드바 항목 옆 빨간 배지 (예: 새 응답 1건)
}

// --- 서버 REST 계약(스펙)은 UI 타입과 분리해서 관리 ---
export interface SendMessageRequest {
  text: string;
  fileIds?: string[];
}

export interface SendMessageResponse {
  message: ChatMessage;
}

export interface CreateSessionRequest {
  categoryId: CategoryId;
}
