// ============================================================
// SocialTreatmentTable (퍼블리셔 전용 - 비즈니스 로직 없음)
// - 사회적처우 항목별 값/상태 표, 해당영역 열기 버튼
// ============================================================
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { MoreButton } from "../common/MoreButton";
import type { SocialTreatmentRow, SocialTreatmentStatus } from "../../types/dashboard2";

const STATUS_STYLE: Record<SocialTreatmentStatus, string> = {
  "매우 우수": "bg-emerald-600 text-white",
  우수: "bg-emerald-100 text-emerald-700",
  보통: "bg-slate-100 text-slate-600",
  미흡: "bg-red-100 text-red-600",
};

interface SocialTreatmentTableProps {
  reviewNote: string;
  rows: SocialTreatmentRow[];
  onOpenDetail: () => void;
}

export function SocialTreatmentTable({ reviewNote, rows, onOpenDetail }: SocialTreatmentTableProps) {
  return (
    <div className="space-y-3">
      <p className="rounded-md bg-slate-50 px-3 py-2 text-xs text-muted-foreground">{reviewNote}</p>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>사회적 처우 항목</TableHead>
            <TableHead className="text-right">값</TableHead>
            <TableHead className="text-right">상태</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.id}>
              <TableCell>{row.itemName}</TableCell>
              <TableCell className="text-right">{row.value}</TableCell>
              <TableCell className="text-right">
                <Badge className={STATUS_STYLE[row.status]}>{row.status}</Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <div className="flex justify-end">
        <MoreButton label="범례 판단 조건 / 해당 영역 열기" onClick={onOpenDetail} />
      </div>
    </div>
  );
}
