import { apiClient } from "@services/axiosInstance";
import { ENDPOINTS } from "@services/endpoints";
import type {
  ChatSession,
  CreateSessionRequest,
  SendMessageRequest,
  SendMessageResponse,
} from "../types/chat.types";

/**
 * 이 파일은 오직 "REST 호출"만 담당한다.
 * 상태 관리, 로딩/에러 처리는 hooks 레이어의 책임이다.
 */
export const chatApi = {
  createSession: (payload: CreateSessionRequest) =>
    apiClient
      .post<ChatSession>(ENDPOINTS.CHAT.SESSIONS, payload)
      .then((res) => res.data),

  getSessions: () =>
    apiClient.get<ChatSession[]>(ENDPOINTS.CHAT.SESSIONS).then((res) => res.data),

  getSession: (sessionId: string) =>
    apiClient
      .get<ChatSession>(ENDPOINTS.CHAT.SESSION_DETAIL(sessionId))
      .then((res) => res.data),

  deleteSession: (sessionId: string) =>
    apiClient.delete<void>(ENDPOINTS.CHAT.SESSION_DETAIL(sessionId)).then(() => undefined),

  sendMessage: (sessionId: string, payload: SendMessageRequest) =>
    apiClient
      .post<SendMessageResponse>(ENDPOINTS.CHAT.MESSAGES(sessionId), payload)
      .then((res) => res.data),

  // 파일 업로드는 multipart/form-data 로 별도 전송 후 fileId를 돌려받는다고 가정
  uploadFile: (sessionId: string, file: File) => {
    const form = new FormData();
    form.append("file", file);
    return apiClient
      .post<{ fileId: string }>(
        `${ENDPOINTS.CHAT.MESSAGES(sessionId)}/files`,
        form,
        { headers: { "Content-Type": "multipart/form-data" } }
      )
      .then((res) => res.data);
  },

  summarize: (sessionId: string, fileIds: string[]) =>
    apiClient
      .post<SendMessageResponse>(ENDPOINTS.CHAT.SUMMARIZE(sessionId), { fileIds })
      .then((res) => res.data),
};
