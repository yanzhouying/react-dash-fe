// ============================================================
// AiActionRecommendation (퍼블리셔 전용 - 비즈니스 로직 없음)
// - AI 권고 조치 체크리스트/칩 리스트
// - 체크 토글은 onToggle 콜백으로 위임 (useDashboard2 훅의 toggleAiAction 사용)
// ============================================================
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { AiBadge } from "../common/AiBadge";
import type { AiActionItem } from "../../types/dashboard2";

interface AiActionRecommendationProps {
  baseDate: string;
  actions: AiActionItem[];
  onToggle: (actionId: string, checked: boolean) => void;
}

export function AiActionRecommendation({ baseDate, actions, onToggle }: AiActionRecommendationProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold">AI 권고 조치</span>
          <AiBadge />
        </div>
        <span className="text-xs text-muted-foreground">{baseDate}</span>
      </div>

      <div className="flex flex-wrap gap-2">
        {actions.map((action) => (
          <button
            key={action.id}
            type="button"
            onClick={() => onToggle(action.id, !action.checked)}
            className={cn(
              "flex items-center gap-1 rounded-full border px-3 py-1.5 text-xs transition-colors",
              action.checked
                ? "border-blue-500 bg-blue-50 text-blue-600"
                : "border-slate-200 text-slate-600 hover:bg-slate-50"
            )}
          >
            {action.checked && <Check className="size-3.5" />}
            {action.label}
          </button>
        ))}
      </div>
    </div>
  );
}
