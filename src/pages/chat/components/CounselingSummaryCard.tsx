import { useState } from "react";
import { Box, Typography, Stack } from "@mui/material";
import { AppButton } from "./AppButton";
import type { CounselingSummary } from "../types/chat.types";

interface CounselingSummaryCardProps {
  intro: string; // "요청하신 OOO 수용자의 상담결과 요약본입니다." 같은 도입 문구
  summary: CounselingSummary;
  accentColor?: string;
}

// 텍스트로 변환 (복사 버튼용). 화면 렌더링과 별개로 순수 함수로 분리.
function toPlainText(intro: string, s: CounselingSummary): string {
  return [
    intro,
    "[상담결과 요약 보고]",
    `- 상담 개요: ${s.overview}`,
    `- 임상적 진단: ${s.diagnosis}`,
    "- 핵심 특이사항:",
    ...s.keyPoints.map((p) => `  · ${p}`),
    `- 위험도 평가: ${s.riskLevel}`,
  ].join("\n");
}

/**
 * 순수 UI 컴포넌트: 심리상담 판별 시의 구조화된 요약 카드.
 * 판별 로직/데이터 생성은 백엔드 책임이며, 여기서는 CounselingSummary를 받아 그리기만 한다.
 */
export function CounselingSummaryCard({
  intro,
  summary,
  accentColor = "#E4572E",
}: CounselingSummaryCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(toPlainText(intro, summary));
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // 클립보드 권한이 없는 환경 대비 (조용히 무시)
    }
  };

  return (
    <Box
      sx={{
        border: `1.5px dashed ${accentColor}`,
        borderRadius: 2,
        p: 2.5,
        bgcolor: "#FFF7F4",
      }}
    >
      <Typography variant="body2" sx={{ mb: 1.5 }}>
        {intro}
      </Typography>

<Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
        [상담결과 요약 보고]
      </Typography>

      <Stack spacing={0.75} sx={{ mb: 1 }}>
        <Typography variant="body2">
          <strong>상담 개요:</strong> {summary.overview}
        </Typography>
        <Typography variant="body2">
          <strong>임상적 진단:</strong> {summary.diagnosis}
        </Typography>
      </Stack>

      <Typography variant="body2" sx={{ fontWeight: 600, mt: 1 }}>
        핵심 특이사항:
      </Typography>
      <Box component="ul" sx={{ m: 0, pl: 2.5 }}>
        {summary.keyPoints.map((point, i) => (
          <Typography component="li" variant="body2" key={i}>
            {point}
          </Typography>
        ))}
      </Box>

      <Typography variant="body2" sx={{ mt: 1.5 }}>
        <strong>위험도 평가:</strong> {summary.riskLevel}
      </Typography>

      <AppButton size="small" variant="outlined" onClick={handleCopy} sx={{ mt: 2 }}>
        {copied ? "복사됨" : "복사"}
      </AppButton>
    </Box>
  );
}
      