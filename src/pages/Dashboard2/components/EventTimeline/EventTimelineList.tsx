// ============================================================
// EventTimelineList (퍼블리셔 전용 - 비즈니스 로직 없음)
// - 최근 24시간 사건 타임라인 리스트
// ============================================================
import type { TimelineEvent } from "../../types/dashboard2";

interface EventTimelineListProps {
  events: TimelineEvent[];
}

export function EventTimelineList({ events }: EventTimelineListProps) {
  return (
    <ol className="space-y-4 border-l border-slate-200 pl-4">
      {events.map((event) => (
        <li key={event.id} className="relative">
          <span className="absolute -left-[21px] top-1 size-2.5 rounded-full bg-red-500" />
          <p className="text-xs text-muted-foreground">{event.dateTime}</p>
          <p className="text-sm font-semibold">{event.title}</p>
          <p className="text-xs text-slate-500">{event.description}</p>
        </li>
      ))}
    </ol>
  );
}
