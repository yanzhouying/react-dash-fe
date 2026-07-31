/**
 * 공통 wrapper 역할만
 * EChart를 화면에 표시
 */

import ReactECharts from "echarts-for-react";
import type { EChartsOption } from "echarts";

interface DashboardChartProps {
    option: EChartsOption;
    height?: number | string;
}

const DashboardChart = ({
    option,
    height = 250
}: DashboardChartProps) => {

    return (
        <ReactECharts
            option={option}
            style={{
                width: "100%",
                height
            }}
            opts={{
                renderer: "canvas"
            }}
        />
    );
};

export default DashboardChart;