/**
 * 
 */
import type { EChartsOption } from "echarts";

import DashboardChart from "../common/DashboardChart";

const ObservationTrendChart = () => {

    const option: EChartsOption = {

        tooltip: {
            trigger: "axis"
        },

        grid: {
            top: 20,
            left: 35,
            right: 15,
            bottom: 30
        },

        xAxis: {
            type: "category",

            data: [
                "07.20",
                "07.21",
                "07.22",
                "07.23",
                "07.24",
                "07.25",
                "07.26"
            ],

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
                name: "중점관찰대상자",

                type: "line",

                smooth: true,

                data: [
                    18,
                    22,
                    20,
                    27,
                    24,
                    31,
                    28
                ],

                symbol: "circle",

                symbolSize: 5
            }

        ]

    };


    return (

        <div className="w-full">

            <DashboardChart
                option={option}
                height={190}
            />

        </div>

    );

};

export default ObservationTrendChart;