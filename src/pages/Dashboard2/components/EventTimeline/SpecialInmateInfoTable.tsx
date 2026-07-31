// ============================================================
// SpecialInmateInfoTable (퍼블리셔 전용 - 비즈니스 로직 없음)
// - 특이수용자 정보 및 기타 참고자료 탭 상세 표
// ============================================================
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { SpecialInmateInfoRow } from "../../types/dashboard2";

interface SpecialInmateInfoTableProps {
  rows: SpecialInmateInfoRow[];
}

export function SpecialInmateInfoTable({ rows }: SpecialInmateInfoTableProps) {
  if (rows.length === 0) {
    return <p className="py-8 text-center text-sm text-muted-foreground">등록된 특이수용자 정보가 없습니다.</p>;
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>구분</TableHead>
          <TableHead>내용</TableHead>
          <TableHead className="text-right">갱신일시</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((row) => (
          <TableRow key={row.id}>
            <TableCell>{row.category}</TableCell>
            <TableCell>{row.content}</TableCell>
            <TableCell className="text-right">{row.updatedAt}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
