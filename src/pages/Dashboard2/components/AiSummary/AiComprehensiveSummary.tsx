// ============================================================
// AiComprehensiveSummary (퍼블리셔 전용 - 비즈니스 로직 없음)
// - AI 종합요약 텍스트 박스
// ============================================================
// import { Dashboard2Section } from "../common/Dashboard2Section";
// import { AiBadge } from "../common/AiBadge";

// interface AiComprehensiveSummaryProps {
//   baseDate: string;
//   summaryText: string;
// }

// export function AiComprehensiveSummary({ baseDate, summaryText }: AiComprehensiveSummaryProps) {
//   return (
//     <Dashboard2Section
//   title="AI 종합 요약"
//   titleBadge={<AiBadge />}
// >
//   <div className="min-h-[68px] max-h-[68px] overflow-hidden bg-[#f1f3f5] px-4 py-3">
//     <p className="line-clamp-3 text-xs leading-5 text-slate-700">
//       {summaryText || "AI 종합 요약 정보가 없습니다."}
//     </p>
//   </div>
// </Dashboard2Section>
//   );
// }
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface FactorItem {
  id: string | number;
  label: string;
}

interface AiComprehensiveSummaryProps {
  baseDate?: string;
  summaryText?: string;
  factorDate?: string;
  increasedRiskFactors?: (FactorItem | string)[];
  increasedProtectiveFactors?: (FactorItem | string)[];
  className?: string;
}

export function AiComprehensiveSummary({
  baseDate,
  summaryText,
  factorDate,
  increasedRiskFactors = [],
  increasedProtectiveFactors = [],
  className,
}: AiComprehensiveSummaryProps) {
  return (
    <section
      className={cn(
        "w-full border border-[#d9dde2] bg-white p-3 space-y-3",
        className
      )}
    >
      {/* ==================================================
          1. AI 종합 요약
      ================================================== */}
      <div className="border border-[#d9dde2] bg-white">
        {/* Header */}
        <div className="flex h-9 items-center justify-between border-b border-[#d9dde2] px-2.5">
          <div className="flex min-w-0 items-center gap-2">
            <h3 className="text-xs font-semibold text-slate-800">
              AI 종합 요약
            </h3>

            <span className="rounded bg-purple-600 px-1.5 py-0.5 text-[10px] font-bold text-white">
              AI
            </span>
          </div>

          {baseDate && (
            <span className="text-[10px] text-slate-400">
              {baseDate} 기준
            </span>
          )}
        </div>

        {/* Content */}
        <div className="p-2.5">
          <div className="min-h-[68px] max-h-[68px] overflow-hidden bg-[#f1f3f5] px-4 py-3">
            <p className="line-clamp-3 text-xs leading-5 text-slate-700">
              {summaryText || "AI 종합 요약 정보가 없습니다."}
            </p>
          </div>
        </div>
      </div>

      {/* ==================================================
          2. 전일 대비 증가 주요 위험 / 보호 요인
      ================================================== */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">

        {/* 위험 요인 */}
        <div className="border border-[#d9dde2] bg-white">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[#d9dde2] px-2.5 py-2">
            <h3 className="text-xs font-semibold text-slate-800">
              전일 대비 증가 주요 위험 요인
            </h3>

            <span className="text-[10px] text-slate-400">
              {factorDate}
            </span>
          </div>

          {/* Content */}
          <div className="flex flex-wrap gap-2 p-2.5">
            {increasedRiskFactors.length > 0 ? (
              increasedRiskFactors.map((tag, idx) => {
                const key = typeof tag === "object" ? tag.id : idx;
                const label = typeof tag === "object" ? tag.label : tag;

                return (
                  <Badge
                    key={key}
                    variant="outline"
                    className="border-slate-300 bg-white text-slate-700"
                  >
                    {label}
                  </Badge>
                );
              })
            ) : (
              <span className="text-xs text-slate-400">
                해당 요인이 없습니다.
              </span>
            )}
          </div>
        </div>

        {/* 보호 요인 */}
        <div className="border border-[#d9dde2] bg-white">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[#d9dde2] px-2.5 py-2">
            <h3 className="text-xs font-semibold text-slate-800">
              전일 대비 증가 주요 보호 요인
            </h3>

            <span className="text-[10px] text-slate-400">
              {factorDate}
            </span>
          </div>

          {/* Content */}
          <div className="flex flex-wrap gap-2 p-2.5">
            {increasedProtectiveFactors.length > 0 ? (
              increasedProtectiveFactors.map((tag, idx) => {
                const key = typeof tag === "object" ? tag.id : idx;
                const label = typeof tag === "object" ? tag.label : tag;

                return (
                  <Badge
                    key={key}
                    variant="outline"
                    className="border-slate-300 bg-white text-slate-700"
                  >
                    {label}
                  </Badge>
                );
              })
            ) : (
              <span className="text-xs text-slate-400">
                해당 요인이 없습니다.
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}