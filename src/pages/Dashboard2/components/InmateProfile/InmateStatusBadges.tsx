// ============================================================
// InmateStatusBadges (퍼블리셔 전용 - 비즈니스 로직 없음)
// - 일일중점 위험 대상 / 특이수용자 / 고위험(ML) 등 상단 태그뱃지 목록
// ============================================================
// ============================================================
// InmateStatusBadges
// - 일일중점 위험 대상 / 특이수용자 / 고위험(ML) 상태 표시
// - 수용자명 / 기준일시 표시
// - 퍼블리셔 전용 - 비즈니스 로직 없음
// ============================================================

import { Badge } from "@/components/ui/badge";
import { MLBadge } from "../common/MLBadge";
import type { InmateStatusBadge } from "../../types/dashboard2";

const TYPE_STYLE: Record<InmateStatusBadge["type"], string> = {
  // 일일중점 위험 대상
  warning:
    "rounded-none border-0 bg-red-600 px-3 py-1 text-xs font-semibold text-white hover:bg-red-600",

  // 특이수용자
  special:
    "rounded-none border-0 bg-red-600 px-3 py-1 text-xs font-semibold text-white hover:bg-red-600",

  // 고위험 ML
  "ml-risk":
    "rounded-none border-0 bg-red-600 px-3 py-1 text-xs font-semibold text-white hover:bg-red-600",
};

interface InmateStatusBadgesProps {
  badges: InmateStatusBadge[];
  inmateName: string;
  updatedAtLabel: string;
}

export function InmateStatusBadges({
  badges,
  inmateName,
  updatedAtLabel,
}: InmateStatusBadgesProps) {
  return (
    <div className="flex items-center gap-2">

      {/* ======================================================
          상태 뱃지
      ====================================================== */}
      {badges.map((badge) => (
        <Badge
          key={badge.id}
          className={TYPE_STYLE[badge.type]}
        >
          <span>{badge.label}</span>

          {badge.scoreLabel && (
            <span className="ml-1">
              <MLBadge />
            </span>
          )}
        </Badge>
      ))}

      {/* ======================================================
          수용자명
      ====================================================== */}
      <span className="ml-2 whitespace-nowrap text-sm font-bold text-slate-800">
        {inmateName}
      </span>

      {/* ======================================================
          기준일시
      ====================================================== */}
      <span className="whitespace-nowrap text-[10px] text-slate-600">
        {updatedAtLabel}
      </span>
    </div>
  );
}