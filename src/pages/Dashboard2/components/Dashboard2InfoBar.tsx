// ============================================================
// Dashboard2InfoBar
// - 기상/재난 정보
// - 폭염/재난 알림
// - 조치 완료 현황
// - 기준일시
// - 새로고침
// ============================================================

import { CloudSun } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Dashboard2InfoBarProps {
  temperature: string;
  weatherLabel: string;

  disasterMessage1: string;
  disasterMessage2: string;

  completedCount: number;
  incompleteCount: number;

  updatedAtLabel: string;

  onRefresh: () => void;
  onMoreWeather: () => void;
  onMoreDisaster: () => void;
}

export function Dashboard2InfoBar({
  temperature,
  weatherLabel,
  disasterMessage1,
  disasterMessage2,
  completedCount,
  incompleteCount,
  updatedAtLabel,
  onRefresh,
  onMoreWeather,
  onMoreDisaster,
}: Dashboard2InfoBarProps) {
  return (
    <div className="h-11 flex items-center border-b bg-white px-2 text-xs">

      {/* ======================================================
          기상 / 재난 정보
      ====================================================== */}
      <div className="flex h-full items-center whitespace-nowrap">

        {/* 영역 타이틀 */}
        <span className="mr-2 font-medium text-slate-700">
          기상/재난 정보
        </span>

        {/* 날씨 */}
        <div className="flex items-center gap-1.5">
          <CloudSun className="size-5 text-slate-500" />

          <span className="text-base font-bold text-slate-800">
            {temperature}
          </span>

          <span className="text-slate-700">
            {weatherLabel}
          </span>
        </div>

        {/* 날씨 더보기 */}
        <Button
          type="button"
          variant="secondary"
          size="sm"
          onClick={onMoreWeather}
          className="ml-2 h-6 rounded-none bg-slate-200 px-2 text-[11px] text-slate-700 hover:bg-slate-300"
        >
          더보기
        </Button>
      </div>

      {/* 구분 */}
      <div className="mx-3 h-5 border-l border-slate-200" />

      {/* ======================================================
          재난 정보 1
      ====================================================== */}
      <div className="flex min-w-0 flex-1 items-center whitespace-nowrap">

        <span className="mr-2 truncate text-slate-700">
          "{disasterMessage1}"
        </span>

        <Button
          type="button"
          variant="secondary"
          size="sm"
          className="h-6 shrink-0 rounded-none bg-slate-200 px-2 text-[11px] text-slate-700 hover:bg-slate-300"
        >
          온열질환 예방 강화
        </Button>
      </div>

      {/* ======================================================
          재난 정보 2
      ====================================================== */}
      <div className="flex min-w-0 flex-1 items-center whitespace-nowrap">

        <span className="mr-2 truncate text-slate-700">
          "{disasterMessage2}"
        </span>

        <Button
          type="button"
          variant="secondary"
          size="sm"
          className="h-6 shrink-0 rounded-none bg-slate-200 px-2 text-[11px] text-slate-700 hover:bg-slate-300"
        >
          온열질환 예방 강화
        </Button>
      </div>

      {/* ======================================================
          조치 완료 현황
      ====================================================== */}
      <div className="flex shrink-0 items-center whitespace-nowrap">

        <span className="text-slate-700">
          조치 완료 : {completedCount}개 / 미조치 : {incompleteCount}개
        </span>

        <Button
          type="button"
          variant="secondary"
          size="sm"
          onClick={onMoreDisaster}
          className="ml-2 h-6 rounded-none bg-slate-200 px-2 text-[11px] text-slate-700 hover:bg-slate-300"
        >
          더보기
        </Button>
      </div>

      {/* ======================================================
          기준일시
      ====================================================== */}
      <div className="ml-5 shrink-0 whitespace-nowrap text-slate-600">
        {updatedAtLabel}
      </div>

      {/* ======================================================
          새로고침
      ====================================================== */}
      <Button
        type="button"
        variant="secondary"
        size="sm"
        onClick={onRefresh}
        className="ml-2 h-6 shrink-0 rounded-none bg-slate-200 px-2 text-[11px] text-slate-700 hover:bg-slate-300"
      >
        새로고침
      </Button>
    </div>
  );
}