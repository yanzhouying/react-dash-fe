import { Box, Avatar, Typography } from "@mui/material";
import type { MessageRole } from "../types/chat.types";

interface ChatBubbleProps {
  role: MessageRole;
  text: string;
  avatarColor?: string;
  pending?: boolean;
}

// 순수 UI 컴포넌트: props로 받은 값만 그린다. API/상태 로직 없음.
export function ChatBubble({ role, text, avatarColor = "#1C2230", pending }: ChatBubbleProps) {
  const isUser = role === "user";
  return (
    <Box display="flex" justifyContent={isUser ? "flex-end" : "flex-start"} gap={1} mb={2}>
      {!isUser && (
        <Avatar sx={{ width: 28, height: 28, bgcolor: avatarColor, fontSize: 11 }}>AI</Avatar>
      )}
      <Box
        sx={{
          maxWidth: "78%",
          px: 2,
          py: 1.25,
          borderRadius: 3,
          bgcolor: isUser ? "#1C2230" : "#F3F4F6",
          color: isUser ? "#fff" : "#1A1D23",
        }}
      >
        <Typography variant="body2" whiteSpace="pre-wrap">
          {pending ? "…" : text}
        </Typography>
      </Box>
    </Box>
  );
}
