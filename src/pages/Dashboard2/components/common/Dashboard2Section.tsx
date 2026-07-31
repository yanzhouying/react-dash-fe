import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface Dashboard2SectionProps {
  title: string;
  titleBadge?: ReactNode;
  baseDateLabel?: string;
  headerAction?: ReactNode;
  children: ReactNode;
  className?: string;
}

export function Dashboard2Section({
  title,
  titleBadge,
  baseDateLabel,
  headerAction,
  children,
  className,
}: Dashboard2SectionProps) {
  return (
  
<div
  className={cn(
    // 공통 외곽 스타일
    "border border-[#d9dde2] bg-white",
    className
  )}
>
  {/* Header */}
  <div
    className="
      flex h-9 items-center justify-between
      border-b border-[#d9dde2]
      px-2.5
    "
  >
    <div className="flex min-w-0 items-center gap-2">
      <h3 className="text-xs font-semibold text-slate-800">
        {title}
      </h3>

      {titleBadge}
    </div>

    <div className="flex shrink-0 items-center gap-3">
      {baseDateLabel && (
        <span className="text-[10px] text-slate-400">
          {baseDateLabel}
        </span>
      )}

      {headerAction}
    </div>
  </div>

  {/* Content */}
  <div className="p-2.5">
    {children}
  </div>
</div>


  );
}