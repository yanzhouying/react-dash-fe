// ============================================================
// ProtectiveFactorTable (퍼블리셔 전용 - 비즈니스 로직 없음)
// - 보호요인 발생건수 / 전일대비 추이 표
// ============================================================
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ArrowUp, ArrowDown, Minus } from "lucide-react";
import type { FactorStatRow } from "../../types/dashboard2";

const DIRECTION_ICON = { up: ArrowUp, down: ArrowDown, flat: Minus } as const;
const DIRECTION_COLOR = { up: "text-emerald-500", down: "text-blue-500", flat: "text-slate-400" } as const;

interface ProtectiveFactorTableProps {
  rows: FactorStatRow[];
}

export function ProtectiveFactorTable({ rows }: ProtectiveFactorTableProps) {
  return (
    <div>
      <p className="mb-2 text-sm font-semibold text-slate-700">보호요인</p>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>보호요인</TableHead>
            <TableHead className="text-right">발생 건수</TableHead>
            <TableHead className="text-right">전일 대비 추이</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row) => {
            const Icon = DIRECTION_ICON[row.changeDirection];
            return (
              <TableRow key={row.id}>
                <TableCell>{row.factorName}</TableCell>
                <TableCell className="text-right">{row.occurrenceCount}건</TableCell>
                <TableCell className={`flex items-center justify-end gap-1 ${DIRECTION_COLOR[row.changeDirection]}`}>
                  {row.changeDirection === "flat" ? "유지" : `${row.changeCount}건 상승`}
                  <Icon className="size-3.5" />
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
