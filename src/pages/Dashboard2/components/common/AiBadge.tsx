// ============================================================
// AiBadge (퍼블리셔 전용)
// - 여러 카드/섹션에서 공통으로 사용하는 'AI' 분석 결과 표시 뱃지
// ============================================================
import { Badge } from "@/components/ui/badge";

export function AiBadge() {
  return (
    <Badge className="bg-violet-600 hover:bg-violet-600 text-white px-2 py-0.5 text-xs">
      AI
    </Badge>
  );
}
