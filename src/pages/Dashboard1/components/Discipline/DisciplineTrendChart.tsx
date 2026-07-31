import ReactECharts from "echarts-for-react";

const DisciplineTrendChart = () => {
    const today = new Date();

    const formatDate = (date: Date) => {
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");

        return `${month}/${day}`;
    };

    // 최근 7일
    const dates = Array.from({ length: 7 }, (_, index) => {
        const date = new Date(today);

        date.setDate(today.getDate() - (6 - index));

        return formatDate(date);
    });

    /*
     * 일별 전체 유입 인원
     */
    const inflowData = [
        18,
        22,
        16,
        24,
        20,
        26,
        23,
    ];

    /*
     * 조사 대상자
     */
    const investigationData = [
        7,
        9,
        6,
        10,
        8,
        12,
        11,
    ];

    /*
     * 징벌 대상자
     */
    const punishmentData = [
        4,
        5,
        3,
        6,
        5,
        7,
        6,
    ];

    /*
     * 최근 조사 + 징벌 대상자
     */
    const recentTotal =
        investigationData[investigationData.length - 1] +
        punishmentData[punishmentData.length - 1];


    const option = {
        tooltip: {
            trigger: "axis",

            axisPointer: {
                type: "shadow",
            },
        },

        legend: {
            bottom: 0,

            itemWidth: 10,
            itemHeight: 10,

            textStyle: {
                fontSize: 11,
                color: "#6b7280",
            },

            data: [
                "일별 유입",
                "조사",
                "징벌",
            ],
        },

        grid: {
            top: 20,
            right: 15,
            bottom: 40,
            left: 35,
            containLabel: true,
        },

        xAxis: {
            type: "category",

            data: dates,

            axisLine: {
                lineStyle: {
                    color: "#d1d5db",
                },
            },

            axisLabel: {
                fontSize: 10,
                color: "#6b7280",
            },
        },

        yAxis: {
            type: "value",

            min: 0,

            name: "인원수",

            nameTextStyle: {
                fontSize: 10,
                color: "#6b7280",
            },

            axisLabel: {
                fontSize: 10,
                color: "#6b7280",
            },

            splitLine: {
                lineStyle: {
                    color: "#f3f4f6",
                },
            },
        },

        series: [
            /*
             * ① 일별 유입수
             */
            {
                name: "일별 유입",

                type: "bar",

                barMaxWidth: 18,

                data: inflowData,

                itemStyle: {
                    color: "#94a3b8",
                },
            },

            /*
             * ② 조사
             */
            {
                name: "조사",

                type: "bar",

                stack: "discipline",

                barMaxWidth: 18,

                data: investigationData,

                itemStyle: {
                    color: "#3b82f6",
                },
            },

            /*
             * ③ 징벌
             */
            {
                name: "징벌",

                type: "bar",

                stack: "discipline",

                barMaxWidth: 18,

                data: punishmentData,

                itemStyle: {
                    color: "#f97316",
                },
            },
        ],
    };


    return (
        <section className="rounded-lg border border-gray-200 bg-white p-5">

            {/* Header */}
            <div className="mb-1 flex items-center justify-between">

                <h2 className="text-base font-semibold text-gray-900">
                    조사/징벌 대상자 추이
                </h2>

                <span className="text-xs text-gray-500">
                    최근 7일
                </span>

            </div>


            {/* 최근 집계 */}
            <div className="mb-2 text-center">

                <div className="text-xs text-gray-500">
                    최근 집계 (
                    {today.toISOString().slice(0, 10)}
                    )
                </div>

                <div className="text-xl font-bold text-gray-900">
                    {recentTotal}
                    <span className="ml-1 text-xs font-normal text-gray-500">
                        명
                    </span>
                </div>

            </div>


            {/* Chart */}
            <div className="h-[220px]">

                <ReactECharts
                    option={option}
                    style={{
                        width: "100%",
                        height: "100%",
                    }}
                    opts={{
                        renderer: "svg",
                    }}
                />

            </div>

        </section>
    );
};

export default DisciplineTrendChart;