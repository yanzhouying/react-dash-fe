

import { ChatBubble } from "./ChatBubble";
import { SummaryCard } from "./SummaryCard";
import { Box } from "@mui/material";
import {TypingIndicator} from "./TypingIndicator";
import { CounselingSummaryCard } from "./CounselingSummaryCard";
import type { ChatMessage } from "../types/chat.types";

interface MessageListProps {
  messages: ChatMessage[];
  isWaitingReply: boolean;
  accentColor: string;
}

// 메시지 배열을 받아 그리기만 한다 (상태를 소유하지 않음)
export function MessageList({ messages, isWaitingReply, accentColor }: MessageListProps) {
  return (
    <Box sx={{
    flex: 1,
    overflow: "auto",
    py: 3,
    px: 2.5,
    maxWidth: 720,
    mx: "auto",
    width: "100%",
  }}>
      {messages.map((m) => {
        // 서버가 "심리상담" 항목으로 판별한 경우: 구조화된 상담결과 요약 카드
        if (m.counselingSummary) {
          return (
            <Box key={m.id}  sx={{    mb: 2,  }}>
              <CounselingSummaryCard
                intro={m.text}
                summary={m.counselingSummary}
                accentColor={accentColor}
              />
            </Box>
          );
        }
        // 그 외 일반 문서 요약(판결문 요약 등 단순 텍스트 요약)
        if (m.isSummary) {
          return (
            <Box key={m.id}  sx={{    mb: 2,  }}>
              <SummaryCard text={m.text} accentColor={accentColor} />
            </Box>
          );
        }
        return <ChatBubble key={m.id} role={m.role} text={m.text} avatarColor={accentColor} />;
      })}
        {isWaitingReply && (
          <Box
            sx={{
              mb: 2,
            }}
          >
            <TypingIndicator />
          </Box>
        )}
    </Box>
  );
}
