import { useCallback, useState } from "react";
import { chatApi } from "../api/chatApi";
import type { ChatMessage } from "../types/chat.types";

interface UseSendMessageResult {
  sending: boolean;
  error: string | null;
  sendMessage: (
    sessionId: string,
    text: string,
    fileIds?: string[]
  ) => Promise<ChatMessage | null>;
  summarize: (sessionId: string, fileIds: string[]) => Promise<ChatMessage | null>;
}

/**
 * 메시지 전송/요약 요청과 관련된 로딩·에러 상태만 다루는 훅.
 * UI는 sending 상태를 받아 '전송 중' 표시만 하면 된다.
 */
export function useSendMessage(): UseSendMessageResult {
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sendMessage = useCallback(
    async (sessionId: string, text: string, fileIds?: string[]) => {
      setSending(true);
      setError(null);
      try {
        const { message } = await chatApi.sendMessage(sessionId, { text, fileIds });
        return message;
      } catch (e) {
        setError((e as Error).message);
        return null;
      } finally {
        setSending(false);
      }
    },
    []
  );

  const summarize = useCallback(async (sessionId: string, fileIds: string[]) => {
    setSending(true);
    setError(null);
    try {
      const { message } = await chatApi.summarize(sessionId, fileIds);
      return message;
    } catch (e) {
      setError((e as Error).message);
      return null;
    } finally {
      setSending(false);
    }
  }, []);

  return { sending, error, sendMessage, summarize };
}
