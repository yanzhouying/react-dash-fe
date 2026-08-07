import { useRef, useState } from "react";
import { Box, TextField, Stack, Typography } from "@mui/material";
import { FileChip } from "./FileChip";
import { AppButton } from "./AppButton";

interface MessageInputProps {
  onSend: (text: string) => void;
  onAttachFiles: (files: FileList) => void;
  pendingFiles: { id: string; name: string }[];
  onRemoveFile: (id: string) => void;
  showSummarizeButton: boolean;
  onSummarize: () => void;
  disabled?: boolean;
}

// 입력창은 로컬 텍스트 상태만 가지고, 실제 전송은 부모(컨테이너)에게 위임한다.
export function MessageInput({
  onSend,
  onAttachFiles,
  pendingFiles,
  onRemoveFile,
  showSummarizeButton,
  onSummarize,
  disabled,
}: MessageInputProps) {
  const [text, setText] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSend = () => {
    if (!text.trim() && pendingFiles.length === 0) return;
    onSend(text.trim());
    setText("");
  };

  return (
    <Box sx={{borderTop:"1px solid #E5E7EB", px:2.5 , py:2}} >
      <Box sx={{maxWidth:720, mx:"auto"}}>
        {pendingFiles.length > 0 && (
          <Stack sx={{ direction:"row" ,spacing:1, mb:1, flexWrap:"wrap"}}>
            {pendingFiles.map((f) => (
              <FileChip key={f.id} name={f.name} onDelete={() => onRemoveFile(f.id)} />
            ))}
          </Stack>
        )}
        <Stack direction="row" spacing={1} sx={{ mb: 1 }}>
          <AppButton variant="outlined" onClick={() => fileInputRef.current?.click()}>
            파일 추가
          </AppButton>
          <input
            ref={fileInputRef}
            type="file"
            multiple
            hidden
            onChange={(e) => e.target.files && onAttachFiles(e.target.files)}
          />
          {showSummarizeButton && (
            <AppButton variant="contained" onClick={onSummarize} disabled={disabled}>
              요약하기
            </AppButton>
          )}
        </Stack>

       <Stack direction="row" spacing={1} sx={{ alignItems: "flex-end" }}>
          <TextField
            fullWidth
            multiline
            maxRows={5}
            size="small"
            placeholder="물어보기"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
          />
          <AppButton variant="contained" onClick={handleSend} disabled={disabled}>
            프롬프트 보내기
          </AppButton>
        </Stack>

        <Typography variant="caption" sx={{ color: "text.secondary", display: "block", textAlign: "center", mt: 1 }}>
          AI는 참고 정보이며, 실제 사실 또는 최종 판단은 다를 수 있습니다.
        </Typography>
      </Box>
    </Box>
  );
}
