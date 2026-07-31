// ============================================================
// SpecialNoteMemo (퍼블리셔 전용 - 비즈니스 로직 없음)
// - 특이사항/메모 (작성자, 업데이트일시, 메모수정 버튼)
// - 실제 수정 로직은 onEdit 콜백으로 상위(useDashboard2.updateMemo)에 위임
// ============================================================
import { Button } from "@/components/ui/button";

interface SpecialNoteMemoProps {
  content: string;
  authorName: string;
  updatedAt: string;
  onEdit: () => void;
  isUpdating?: boolean;
}

export function SpecialNoteMemo({ content, authorName, updatedAt, onEdit, isUpdating }: SpecialNoteMemoProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold">특이사항/메모</span>
      </div>

      <p className="rounded-md border bg-amber-50 p-3 text-sm leading-relaxed text-slate-700">{content}</p>

      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>
          작성자 {authorName} &nbsp;|&nbsp; 업데이트 일시 {updatedAt}
        </span>
        <Button variant="outline" size="sm" className="h-7 text-xs" onClick={onEdit} disabled={isUpdating}>
          {isUpdating ? "저장 중..." : "메모 수정"}
        </Button>
      </div>
    </div>
  );
}
