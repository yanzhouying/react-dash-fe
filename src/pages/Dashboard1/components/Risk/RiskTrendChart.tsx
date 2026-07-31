/**
 * 최근 7일 위험 현황
 */
import type { EChartsOption } from "echarts";

import DashboardChart from "../common/DashboardChart";

const RiskTrendChart = () => {

     const dates = [
        "07.20",
        "07.21",
        "07.22",
        "07.23",
        "07.24",
        "07.25",
        "07.26"
    ];


    const option: EChartsOption = {

        tooltip: {
            trigger: "axis"
        },

        legend: {
            bottom: 0,
            type: "scroll"
        },

        grid: {
            top: 20,
            left: 35,
            right: 15,
            bottom: 55
        },

        xAxis: {
            type: "category",
            data: dates
        },

        yAxis: {
            type: "value",

            splitLine: {
                lineStyle: {
                    color: "#e5e7eb"
                }
            }
        },

        series: [

            {
                name: "자살",
                type: "line",
                data: [10, 15, 20, 12, 30, 25, 35]
            },

            {
                name: "자해",
                type: "line",
                data: [5, 8, 12, 20, 10, 15, 22]
            },

            {
                name: "폭력",
                type: "line",
                data: [15, 20, 10, 30, 25, 18, 28]
            },

            {
                name: "도주",
                type: "line",
                data: [2, 5, 8, 4, 10, 7, 12]
            }

        ]

    };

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
                        최근 7일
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
                "
            >

                
                    <DashboardChart
                    option={option}
                    height={260}
                />
               

            </div>

        </section>
    );
};

export default RiskTrendChart;