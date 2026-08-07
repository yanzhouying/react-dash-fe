import { useCallback, useState } from "react";
import { chatApi } from "../api/chatApi";

interface PendingFile {
  id: string; // 서버가 발급한 fileId
  name: string;
}

/**
 * 전송 전 파일 첨부 상태와 업로드 로직을 담당.
 * 컴포넌트는 files 배열과 add/remove 함수만 사용한다.
 */
export function useFileAttachment(sessionId: string | null) {
  const [files, setFiles] = useState<PendingFile[]>([]);
  const [uploading, setUploading] = useState(false);

  const addFiles = useCallback(
    async (fileList: FileList) => {
      if (!sessionId) return;
      setUploading(true);
      try {
        const uploaded = await Promise.all(
          Array.from(fileList).map(async (file) => {
            const { fileId } = await chatApi.uploadFile(sessionId, file);
            return { id: fileId, name: file.name };
          })
        );
        setFiles((prev) => [...prev, ...uploaded]);
      } finally {
        setUploading(false);
      }
    },
    [sessionId]
  );

  const removeFile = useCallback((id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id));
  }, []);

  const clearFiles = useCallback(() => setFiles([]), []);

  return { files, uploading, addFiles, removeFile, clearFiles };
}
