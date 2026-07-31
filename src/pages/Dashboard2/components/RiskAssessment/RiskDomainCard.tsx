// ============================================================
// RiskDomainCard (퍼블리셔 전용 - 비즈니스 로직 없음)
// - 폭력성/정신건강/자살위험 등 개별 위험영역 카드 (등급, 증감표시)
// - 클릭 시 상세 팝업을 열 수 있도록 onClick 콜백만 전달받음
// ============================================================
import { ArrowUp, ArrowDown, Minus } from "lucide-react";
import { cn } from "@/lib/utils";
import type { RiskDomain } from "../../types/dashboard2";

const LEVEL_STYLE: Record<RiskDomain["level"], string> = {
  높음: "border-red-300 bg-red-50 text-red-600",
  주의: "border-amber-300 bg-amber-50 text-amber-600",
  낮음: "border-emerald-300 bg-emerald-50 text-emerald-600",
};

const TREND_ICON = {
  up: ArrowUp,
  down: ArrowDown,
  flat: Minus,
} as const;

interface RiskDomainCardProps {
  domain: RiskDomain;
  onClick: (domainId: string) => void;
}

export function RiskDomainCard({ domain, onClick }: RiskDomainCardProps) {
  const TrendIcon = TREND_ICON[domain.trend];

  return (
    <button
      type="button"
      onClick={() => onClick(domain.id)}
      className={cn(
        "flex flex-col items-start gap-2 rounded-lg border p-3 text-left transition-colors hover:brightness-95",
        LEVEL_STYLE[domain.level]
      )}
    >
      <span className="text-sm font-medium text-slate-700">{domain.name}</span>
      <span className="flex items-center gap-1 text-base font-bold">
        {domain.level}
        <TrendIcon className="size-3.5" />
        {domain.trendValue !== 0 && <span className="text-xs">{domain.trendValue}</span>}
      </span>
    </button>
  );
}
