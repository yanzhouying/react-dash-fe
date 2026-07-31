// ============================================================
// RecommendedProgramList (퍼블리셔 전용 - 비즈니스 로직 없음)
// - 추천 교육 프로그램 / 추천 교정·교화 프로그램 리스트 (2열)
// ============================================================
import type { RecommendedProgram } from "../../types/dashboard2";

interface RecommendedProgramListProps {
  educationPrograms: RecommendedProgram[];
  correctionPrograms: RecommendedProgram[];
}

function ProgramColumn({ title, programs }: { title: string; programs: RecommendedProgram[] }) {
  return (
    <div className="flex-1">
      <p className="mb-2 text-sm font-semibold text-slate-700">{title}</p>
      <ul className="space-y-2">
        {programs.map((program) => (
          <li key={program.id} className="rounded-md border bg-slate-50 px-3 py-2 text-sm">
            {program.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function RecommendedProgramList({
  educationPrograms,
  correctionPrograms,
}: RecommendedProgramListProps) {
  return (
    <div className="flex gap-4">
      <ProgramColumn title="추천 교육 프로그램" programs={educationPrograms} />
      <ProgramColumn title="추천 교정/교화 프로그램" programs={correctionPrograms} />
    </div>
  );
}
