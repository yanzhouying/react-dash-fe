// ============================================================
// RecommendedWorkplaceList (퍼블리셔 전용 - 비즈니스 로직 없음)
// - 추천 작업장 리스트
// ============================================================
import type { RecommendedWorkplace } from "../../types/dashboard2";

interface RecommendedWorkplaceListProps {
  workplaces: RecommendedWorkplace[];
}

export function RecommendedWorkplaceList({ workplaces }: RecommendedWorkplaceListProps) {
  return (
    <div>
      <p className="mb-2 text-sm font-semibold text-slate-700">추천 작업장</p>
      <ul className="space-y-2">
        {workplaces.map((workplace) => (
          <li key={workplace.id} className="rounded-md border bg-slate-50 px-3 py-2 text-sm">
            {workplace.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
