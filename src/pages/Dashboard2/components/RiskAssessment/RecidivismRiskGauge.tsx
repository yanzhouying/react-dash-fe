// ============================================================
// RecidivismRiskGauge (퍼블리셔 전용 - 비즈니스 로직 없음)
// - AI 기반 재범예측지표 추정등급을 Apache ECharts 게이지 차트로 표시
// - 1~5등급 탭으로 등급별 값을 확인 가능 (탭 클릭 시 부모로 이벤트 전달하지 않고
//   단순 하이라이트만 표시 - 실제 등급 값은 서버 데이터 기준)
// ============================================================
import ReactECharts from "echarts-for-react";
import { cn } from "@/lib/utils";
import type { RecidivismRiskGauge as RecidivismRiskGaugeType } from "../../types/dashboard2";

interface RecidivismRiskGaugeProps {
  gauge?: RecidivismRiskGaugeType;
}

export function RecidivismRiskGauge({ gauge }: RecidivismRiskGaugeProps) {
  if (!gauge) return null;

  // 등급이 낮을수록(1등급) 재범률이 낮음 -> 게이지 값은 역으로 환산 (5등급=100, 1등급=20)
  const gaugeValue = (6 - gauge.currentGrade) * 20;

  const option = {
    series: [
      {
        type: "gauge",
        startAngle: 200,
        endAngle: -20,
        min: 0,
        max: 100,
        radius: "90%",
        progress: { show: true, width: 12, itemStyle: { color: "#2563eb" } },
        axisLine: { lineStyle: { width: 12, color: [[1, "#e2e8f0"]] } },
        axisTick: { show: false },
        splitLine: { show: false },
        axisLabel: { show: false },
        pointer: { show: false },
        detail: {
          valueAnimation: true,
          formatter: () => `${gauge.currentGrade}등급`,
          fontSize: 22,
          fontWeight: "bold",
          color: "#0f172a",
          offsetCenter: [0, "10%"],
        },
        data: [{ value: gaugeValue }],
      },
    ],
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <span className="text-xs text-muted-foreground self-start">{gauge.baseDate}</span>
      <p className="text-sm text-muted-foreground">현재 추정등급</p>
      <ReactECharts option={option} style={{ height: 160, width: "100%" }} />

      <div className="flex w-full gap-1">
        {gauge.gradeLabels.map((g) => (
          <div
            key={g.grade}
            className={cn(
              "flex-1 rounded-md border py-1 text-center text-xs",
              g.grade === gauge.currentGrade
                ? "border-blue-500 bg-blue-50 font-semibold text-blue-600"
                : "border-slate-200 text-slate-500"
            )}
          >
            {g.label}
          </div>
        ))}
      </div>

      <p className="text-xs text-muted-foreground">{gauge.description}</p>
    </div>
  );
}
