// ============================================================
// SocialTreatmentGradeTabs (퍼블리셔 전용 - 비즈니스 로직 없음)
// - 일반/성실/우수/최우수 모범수용자 등급 탭
// - 탭 전환 로직은 useSocialTreatment 훅에서 관리
// ============================================================
import { cn } from "@/lib/utils";
import type { SocialTreatmentGrade } from "../../types/dashboard2";

interface SocialTreatmentGradeTabsProps {
  gradeTabs: SocialTreatmentGrade[];
  activeGrade: SocialTreatmentGrade;
  onChangeGrade: (grade: SocialTreatmentGrade) => void;
}

export function SocialTreatmentGradeTabs({
  gradeTabs,
  activeGrade,
  onChangeGrade,
}: SocialTreatmentGradeTabsProps) {
  const activeIndex = gradeTabs.indexOf(activeGrade);

  return (
    <div>
      <div className="flex overflow-hidden rounded-md border">
        {gradeTabs.map((grade) => (
          <button
            key={grade}
            type="button"
            onClick={() => onChangeGrade(grade)}
            className={cn(
              "flex-1 border-r px-2 py-1.5 text-center text-xs last:border-r-0",
              grade === activeGrade ? "bg-emerald-600 font-semibold text-white" : "bg-white text-slate-500"
            )}
          >
            {grade}
          </button>
        ))}
      </div>
      <div className="mt-1 flex justify-between text-[11px] text-muted-foreground">
        <span>교정성적 낮음</span>
        <span className={cn(activeIndex === gradeTabs.length - 1 && "font-semibold text-emerald-600")}>
          교정성적 높음
        </span>
      </div>
    </div>
  );
}
