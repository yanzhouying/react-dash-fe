// ============================================================
// AiFactorChangeList (퍼블리셔 전용 - 비즈니스 로직 없음)
// - 전일 대비 증가 주요 위험요인 / 보호요인 태그 리스트
// ============================================================
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { FactorChangeTag } from "../../types/dashboard2";

interface AiFactorChangeListProps {
  baseDate: string;
  increasedRiskFactors: FactorChangeTag[];
  increasedProtectiveFactors: FactorChangeTag[];
}

export function AiFactorChangeList({
  baseDate,
  increasedRiskFactors,
  increasedProtectiveFactors,
}: AiFactorChangeListProps) {
  return (
    <div className="grid grid-cols-2 gap-4">
      <Card className="shadow-sm">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-semibold">전일 대비 증가 주요 위험 요인</CardTitle>
          <span className="text-xs text-muted-foreground">{baseDate}</span>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          {increasedRiskFactors.map((tag) => (
            <Badge key={tag.id} variant="outline" className="border-red-300 text-red-600">
              {tag.label}
            </Badge>
          ))}
        </CardContent>
      </Card>

      <Card className="shadow-sm">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-semibold">전일 대비 증가 주요 보호 요인</CardTitle>
          <span className="text-xs text-muted-foreground">{baseDate}</span>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          {increasedProtectiveFactors.map((tag) => (
            <Badge key={tag.id} variant="outline" className="border-emerald-300 text-emerald-600">
              {tag.label}
            </Badge>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
