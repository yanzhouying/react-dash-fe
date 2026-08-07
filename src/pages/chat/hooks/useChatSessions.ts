import { useCallback, useState } from "react";
import { chatApi } from "../api/chatApi";
import type { ChatSession } from "../types/chat.types";
import type { CategoryId } from "../constants/categories";

/**
 * 세션 목록 조회/생성/선택을 담당하는 비즈니스 로직 훅.
 * 컴포넌트는 이 훅이 반환하는 값만 사용하고, axios/chatApi를 직접 알 필요가 없다.
 */
export function useChatSessions() {
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadSessions = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await chatApi.getSessions();
      setSessions(data);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }, []);

  const createSession = useCallback(async (categoryId: CategoryId) => {
    setLoading(true);
    setError(null);
    try {
      const session = await chatApi.createSession({ categoryId });
      setSessions((prev) => [session, ...prev]);
      setCurrentSessionId(session.id);
      return session;
    } catch (e) {
      setError((e as Error).message);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteSession = useCallback(
    async (sessionId: string) => {
      try {
        await chatApi.deleteSession(sessionId);
        setSessions((prev) => prev.filter((s) => s.id !== sessionId));
        if (currentSessionId === sessionId) setCurrentSessionId(null);
      } catch (e) {
        setError((e as Error).message);
      }
    },
    [currentSessionId]
  );

  const currentSession = sessions.find((s) => s.id === currentSessionId) ?? null;

  return {
    sessions,
    currentSession,
    currentSessionId,
    loading,
    error,
    loadSessions,
    createSession,
    deleteSession,
    selectSession: setCurrentSessionId,
  };
}
