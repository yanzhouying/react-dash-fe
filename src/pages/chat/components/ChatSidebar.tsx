import { Box, List, ListItemButton, ListItemText, Typography, Badge } from "@mui/material";
import { AppButton } from "./AppButton";
import type { Category } from "../constants/categories";

export interface ChatSidebarHistoryItem {
  id: string;
  label: string;
  active: boolean;
  unreadCount?: number;
}

interface ChatSidebarProps {
  chatbotName: string;
  categories: Category[];
  onSelectCategory: (categoryId: Category["id"]) => void;
  onNewChat: () => void;
  historyItems: ChatSidebarHistoryItem[];
  onSelectHistory: (id: string) => void;
  onDeleteHistory: (id: string) => void;
  onCloseSidebar: () => void;
}

/**
 * 챗봇 화면 안에서만 쓰이는 2차 사이드바(채팅 이력용).
 * 사이트 전역 Sidebar(src/layout/Sidebar)와는 별개이며, DashboardLayout의 <main> 영역 안에서만 렌더링된다.
 */
export function ChatSidebar({
  chatbotName,
  categories,
  onSelectCategory,
  onNewChat,
  historyItems,
  onSelectHistory,
  onDeleteHistory,
  onCloseSidebar,
}: ChatSidebarProps) {
  return (
    <Box width={260} bgcolor="#1C2230" color="#E8EAED" display="flex" flexDirection="column" height="100%">
      <Box p={2} display="flex" alignItems="center" justifyContent="space-between">
        <Typography variant="subtitle2" fontWeight={700}>{chatbotName}</Typography>
        <AppButton size="small" variant="outlined" onClick={onCloseSidebar} sx={{ color: "#E8EAED", borderColor: "#3A4257" }}>
          사이드바 닫기
        </AppButton>
      </Box>

      <Box px={2} pb={1}>
        <AppButton fullWidth variant="contained" onClick={onNewChat}>
          새 채팅
        </AppButton>
      </Box>

      {/* 새 채팅 시 카테고리 선택. 데모 편의상 목록 형태, 실서비스에서는 '새 채팅' 클릭 시 드롭다운/모달로 대체 가능 */}
      <List dense sx={{ display: "none" }}>
        {categories.map((cat) => (
          <ListItemButton key={cat.id} onClick={() => onSelectCategory(cat.id)} sx={{ mx: 1, borderRadius: 1 }}>
            <Box width={7} height={7} borderRadius="50%" bgcolor={cat.color} mr={1.5} />
            <ListItemText primaryTypographyProps={{ fontSize: 13 }} primary={cat.name} />
          </ListItemButton>
        ))}
      </List>

      <Box flex={1} overflow="auto" px={1}>
        <Typography variant="caption" color="#6B7280" pl={1}>최근 항목</Typography>
        <List dense>
          {historyItems.map((h) => (
            <ListItemButton
              key={h.id}
              selected={h.active}
              onClick={() => onSelectHistory(h.id)}
              sx={{ borderRadius: 1, display: "flex", justifyContent: "space-between", gap: 1 }}
            >
              <ListItemText primaryTypographyProps={{ fontSize: 13, noWrap: true }} primary={h.label} sx={{ overflow: "hidden" }} />
              <Box display="flex" alignItems="center" gap={0.75} flexShrink={0}>
                {!!h.unreadCount && (
                  <Badge badgeContent={h.unreadCount} color="error" sx={{ "& .MuiBadge-badge": { position: "static", transform: "none" } }} />
                )}
                <AppButton
                  size="small"
                  variant="text"
                  sx={{ color: "#9CA6B8", minWidth: "auto", px: 1 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteHistory(h.id);
                  }}
                >
                  삭제
                </AppButton>
              </Box>
            </ListItemButton>
          ))}
        </List>
      </Box>
    </Box>
  );
}
