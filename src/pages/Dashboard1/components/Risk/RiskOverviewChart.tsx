/**
 * 수용기관 위험 현황
 */
import type { EChartsOption } from "echarts";

import DashboardChart from "../common/DashboardChart";

const RiskOverviewChart = () => {

    const categories = [
        "자살",
        "자해",
        "폭력",
        "도주",
        "정신건강",
        "신체건강",
        "관리불량",
        "부정물품반입",
        "집중 교화 필요",
        "출소 후 위험"
    ];

    const currentData = [
        50,
        48,
        45,
        43,
        40,
        38,
        35,
        32,
        28,
        25
    ];

    const previousData = [
        10,
        8,
        12,
        9,
        11,
        10,
        8,
        7,
        6,
        5
    ];


    const option: EChartsOption = {

        tooltip: {
            trigger: "axis",
            axisPointer: {
                type: "shadow"
            }
        },

        legend: {
            bottom: 0,
            data: [
                "최근 집계 (07.26)",
                "이전 집계 (07.25)"
            ]
        },

        grid: {
            top: 20,
            left: 45,
            right: 20,
            bottom: 55
        },

        xAxis: {
            type: "category",
            data: categories,

            axisLabel: {
                fontSize: 10
            }
        },

        yAxis: {
            type: "value",

            axisLabel: {
                fontSize: 10
            },

            splitLine: {
                lineStyle: {
                    color: "#e5e7eb"
                }
            }
        },

        series: [

            {
                name: "최근 집계 (07.26)",

                type: "bar",

                data: currentData,

                barMaxWidth: 14
            },

            {
                name: "이전 집계 (07.25)",

                type: "bar",

                data: previousData,

                barMaxWidth: 14
            }

        ]

    };
//const RiskOverviewChart = () => {

    return (
        <section
            className="
                h-full
                border
                bg-white
                rounded-sm
                overflow-hidden
            "
        >

            {/* Header */}
            <div
                className="
                    h-10
                    px-3
                    border-b
                    flex
                    items-center
                    justify-between
                "
            >

                <div className="flex items-center gap-2">

                    <span className="text-sm font-semibold">
                        수용기관 위험 현황
                    </span>

                    <span className="text-xs text-slate-400">
                        07.26 기준
                    </span>

                </div>


                <span
                    className="
                        px-1.5
                        py-0.5
                        rounded
                        bg-emerald-600
                        text-white
                        text-[10px]
                    "
                >
                    ML
                </span>

            </div>


            {/* Chart 영역 */}
            <div
                className="
                    h-[260px]
                    p-4
                    flex
                    items-center
                    justify-center
                    bg-white
                "
            >

                <DashboardChart
                    option={option}
                    height={260}
                />

                {/* <div className="text-xs text-slate-400">
                    Risk Overview Chart
                </div> */}

            </div>

        </section>
    );
};

export default RiskOverviewChart;