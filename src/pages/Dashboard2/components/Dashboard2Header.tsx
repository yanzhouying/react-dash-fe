// ============================================================
// Dashboard2Header (퍼블리셔 전용 - 비즈니스 로직 없음)
// - 플랫폼명, 기상정보, 기준일시, 새로고침 버튼 등 상단 헤더 UI
// - Dashboard1Header 와 동일한 레이아웃을 공유 (추후 shared 컴포넌트로 승격 가능)
// ============================================================
import { CloudSun, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

// ============================================================
// Dashboard2Header
// - 플랫폼명
// - 사용자명
// ============================================================

interface Dashboard2HeaderProps {
  userName: string;
}

export function Dashboard2Header({
  userName,
}: Dashboard2HeaderProps) {
  return (
    <header className="h-12 flex items-center justify-between bg-black px-5 text-white">
      {/* 플랫폼명 */}
      <h1 className="text-sm font-bold">
        교정데이터 통합분석 플랫폼
      </h1>

      {/* 사용자명 */}
      <span className="text-xs text-white">
        사용자명 ({userName})
      </span>
    </header>
  );
}