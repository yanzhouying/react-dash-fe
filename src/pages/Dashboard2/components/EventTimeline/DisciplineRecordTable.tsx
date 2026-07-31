// ============================================================
// DisciplineRecordTable (퍼블리셔 전용 - 비즈니스 로직 없음)
// - 징벌/규율위반 및 보호실/진정실 수용 탭 상세 표
// ============================================================
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { DisciplineRecord } from "../../types/dashboard2";

interface DisciplineRecordTableProps {
  records: DisciplineRecord[];
}

export function DisciplineRecordTable({ records }: DisciplineRecordTableProps) {
  if (records.length === 0) {
    return <p className="py-8 text-center text-sm text-muted-foreground">징벌/규율위반 이력이 없습니다.</p>;
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>일시</TableHead>
          <TableHead>유형</TableHead>
          <TableHead>내용</TableHead>
          <TableHead className="text-right">상태</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {records.map((record) => (
          <TableRow key={record.id}>
            <TableCell>{record.dateTime}</TableCell>
            <TableCell>{record.type}</TableCell>
            <TableCell>{record.content}</TableCell>
            <TableCell className="text-right">{record.status}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
