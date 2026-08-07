import { Box } from "@mui/material";
import type { ReactNode } from "react";

interface ChatShellProps {
  sidebar: ReactNode;
  children: ReactNode;
}

/**
 * 챗봇 화면 전용 레이아웃 뼈대.
 * 주의: 이 컴포넌트는 사이트 전역 레이아웃(DashboardLayout)을 대체하지 않는다.
 * DashboardLayout의 <Outlet />(= <main> 영역) 안에서만 자신의 높이를 100%로 채운다.
 */
export function ChatShell({ sidebar, children }: ChatShellProps) {
  return (
    <Box display="flex" height="100%" minHeight={0} overflow="hidden" borderRadius={1} sx={{ bgcolor: "#fff" }}>
      {sidebar}
      <Box flex={1} display="flex" flexDirection="column" minWidth={0} minHeight={0}>
        {children}
      </Box>
    </Box>
  );
}
