// ============================================================
// MLBadge (퍼블리셔 전용)
// - 고위험(ML) 등 머신러닝 모델 기반 판정 결과를 표시하는 뱃지
// ============================================================
import { Badge } from "@/components/ui/badge";

export function MLBadge() {
  return (
    <Badge variant="outline" className="border-slate-400 text-slate-600 px-2 py-0.5 text-xs">
      ML
    </Badge>
  );
}
