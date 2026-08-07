import { useEffect, useState } from "react";
import { Box, Typography } from "@mui/material";
import { ChatSidebar } from "./components/ChatSidebar";
import { ChatTopbar } from "./components/ChatTopbar";
import { ChatShell } from "./components/ChatShell";
import { MessageList } from "./components/MessageList";
import { MessageInput } from "./components/MessageInput";
import { CATEGORIES } from "./constants/categories";
import { useChatSessions } from "./hooks/useChatSessions";
import { useSendMessage } from "./hooks/useSendMessage";
import { useFileAttachment } from "./hooks/useFileAttachment";

/**
 * 컨테이너(Container) 컴포넌트.
 * - 훅에서 상태/로직을 가져오고
 * - 그 값을 순수 UI 컴포넌트(Sidebar, Topbar, MessageList, MessageInput)에 props로 내려줄 뿐
 * - 화면을 어떻게 그릴지는 여기서 결정하지 않는다 (그건 각 컴포넌트의 책임)
 */
export function ChatPage() {
  const {
    sessions,
    currentSession,
    currentSessionId,
    loadSessions,
    createSession,
    deleteSession,
    selectSession,
  } = useChatSessions();

  const { sending, sendMessage, summarize } = useSendMessage();
  const { files, addFiles, removeFile, clearFiles } = useFileAttachment(currentSessionId);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  useEffect(() => {
    loadSessions();
  }, [loadSessions]);

  const currentCategory =
    CATEGORIES.find((c) => c.id === currentSession?.categoryId) ?? CATEGORIES[0];

  const handleSend = async (text: string) => {
    if (!currentSessionId) return;
    await sendMessage(currentSessionId, text, files.map((f) => f.id));
    clearFiles();
    // 실제 구현에서는 sendMessage 응답을 세션 메시지 목록에 반영(react-query 등 사용 권장)
  };

  const handleSummarize = async () => {
    if (!currentSessionId || files.length === 0) return;
    await summarize(currentSessionId, files.map((f) => f.id));
    clearFiles();
  };

  return (
    <MainLayout
      sidebar={
        !sidebarCollapsed && (
          <Sidebar
            chatbotName="챗봇 이름"
            categories={CATEGORIES}
            onSelectCategory={(categoryId) => createSession(categoryId)}
            onNewChat={() => createSession(CATEGORIES[0].id)}
            historyItems={sessions.map((s) => ({
              id: s.id,
              label: s.title,
              active: s.id === currentSessionId,
              unreadCount: s.unreadCount,
            }))}
            onSelectHistory={selectSession}
            onDeleteHistory={deleteSession}
            onCloseSidebar={() => setSidebarCollapsed(true)}
          />
        )
      }
    >
      <Topbar
        title={currentSession ? currentCategory.name : "새 채팅"}
        subtitle="교정행정 챗봇"
        sidebarCollapsed={sidebarCollapsed}
        onOpenSidebar={() => setSidebarCollapsed(false)}
        onDeleteConversation={() => currentSessionId && deleteSession(currentSessionId)}
        deleteDisabled={!currentSessionId}
      />

      {currentSession ? (
        <>
          <MessageList
            messages={currentSession.messages}
            isWaitingReply={sending}
            accentColor={currentCategory.color}
          />
          <MessageInput
            onSend={handleSend}
            onAttachFiles={addFiles}
            pendingFiles={files}
            onRemoveFile={removeFile}
            showSummarizeButton={!!currentCategory.fileSummarize && files.length > 0}
            onSummarize={handleSummarize}
            disabled={sending}
          />
        </>
      ) : (
        <Box flex={1} display="flex" alignItems="center" justifyContent="center">
          <Typography color="text.secondary">왼쪽에서 카테고리를 선택해 새 채팅을 시작하세요.</Typography>
        </Box>
      )}
    </MainLayout>
  );
}
