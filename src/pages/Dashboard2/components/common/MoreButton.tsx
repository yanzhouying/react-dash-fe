// ============================================================
// MoreButton (퍼블리셔 전용)
// - '더보기', '전체보기', '해당 영역 열기/접기' 등 공통 버튼
// - 클릭 핸들러는 props 로 전달받아 실행만 함 (내부 로직 없음)
// ============================================================
import { ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";

interface MoreButtonProps {
  label: string;
  isExpanded?: boolean;
  onClick: () => void;
}

export function MoreButton({ label, isExpanded, onClick }: MoreButtonProps) {
  return (
    <Button variant="ghost" size="sm" className="h-7 gap-1 text-xs text-muted-foreground" onClick={onClick}>
      {label}
      {isExpanded !== undefined &&
        (isExpanded ? <ChevronUp className="size-3.5" /> : <ChevronDown className="size-3.5" />)}
    </Button>
  );
}
