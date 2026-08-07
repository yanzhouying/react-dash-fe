import { Box, Typography } from "@mui/material";
import { AppButton } from "./AppButton";

interface ChatTopbarProps {
  title: string;
  subtitle: string;
  sidebarCollapsed: boolean;
  onOpenSidebar: () => void;
  onDeleteConversation: () => void;
  deleteDisabled?: boolean;
}

export function ChatTopbar({
  title,
  subtitle,
  sidebarCollapsed,
  onOpenSidebar,
  onDeleteConversation,
  deleteDisabled,
}: ChatTopbarProps) {
  return (
    <Box height={54} display="flex" alignItems="center" gap={1.5} px={2} borderBottom="1px solid #E5E7EB" flexShrink={0}>
      {sidebarCollapsed && (
        <AppButton size="small" variant="outlined" onClick={onOpenSidebar}>
          사이드바 열기
        </AppButton>
      )}
      <Box flex={1}>
        <Typography variant="subtitle2">{title}</Typography>
        <Typography variant="caption" color="text.secondary">{subtitle}</Typography>
      </Box>
      <AppButton size="small" variant="outlined" color="error" onClick={onDeleteConversation} disabled={deleteDisabled}>
        대화 삭제
      </AppButton>
    </Box>
  );
}
