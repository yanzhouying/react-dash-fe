// ============================================================
// CounselingRecordTable (퍼블리셔 전용 - 비즈니스 로직 없음)
// - 상담기록 탭 상세 표 (상담일시/유형/상담자/AI요약/평가/후속조치/원문)
// - 탐색/집중/후속/자살위험평가 상담 횟수 요약 포함
// ============================================================
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { AiBadge } from "../common/AiBadge";
import type { CounselingRecord, CounselingSummaryCount } from "../../types/dashboard2";

interface CounselingRecordTableProps {
  summary?: CounselingSummaryCount;
  records: CounselingRecord[];
  onViewOriginal: (recordId: string) => void;
  onViewAll: () => void;
}

export function CounselingRecordTable({
  summary,
  records,
  onViewOriginal,
  onViewAll,
}: CounselingRecordTableProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          탐색 상담 : {String(summary?.exploratory ?? 0).padStart(2, "0")}회 &nbsp;|&nbsp; 집중 상담 :{" "}
          {String(summary?.intensive ?? 0).padStart(2, "0")}회 &nbsp;|&nbsp; 후속 상담 :{" "}
          {String(summary?.followUp ?? 0).padStart(2, "0")}회 &nbsp;|&nbsp; 자살 위험 평가 상담 :{" "}
          {String(summary?.suicideRiskAssessment ?? 0).padStart(2, "0")}회
        </p>
        <AiBadge />
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>상담일시</TableHead>
            <TableHead>상담 유형</TableHead>
            <TableHead>과 유형</TableHead>
            <TableHead>상담자</TableHead>
            <TableHead>주요 상담 내용 (AI 요약)</TableHead>
            <TableHead>상담자 평가</TableHead>
            <TableHead>후속조치</TableHead>
            <TableHead className="text-right">원문</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {records.map((record) => (
            <TableRow key={record.id}>
              <TableCell>{record.dateTime}</TableCell>
              <TableCell>{record.type}</TableCell>
              <TableCell>{record.category}</TableCell>
              <TableCell>{record.counselor}</TableCell>
              <TableCell>{record.aiSummary}</TableCell>
              <TableCell>{record.evaluation}</TableCell>
              <TableCell>{record.followUp}</TableCell>
              <TableCell className="text-right">
                <Button variant="outline" size="sm" className="h-7 px-2 text-xs" onClick={() => onViewOriginal(record.id)}>
                  보기
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <div className="flex justify-center">
        <Button variant="ghost" size="sm" onClick={onViewAll}>
          상담 기록 전체 보기
        </Button>
      </div>
    </div>
  );
}
