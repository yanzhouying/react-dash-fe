import ReactECharts from "echarts-for-react";

const DisciplineSummary = () => {
    const total = 20;
    const investigation = 12;
    const punishment = 8;

    const option = {
        tooltip: {
            trigger: "item",
            formatter: "{b}<br/>대상자: {c}명 ({d}%)",
        },

        series: [
            {
                name: "조사/징벌 대상자",
                type: "pie",

                // 반원 형태
                startAngle: 180,

                // 반원만 표시
                clockwise: true,

                radius: ["55%", "75%"],

                center: ["50%", "75%"],

                // 하단 절반 숨김
                data: [
                    {
                        value: investigation,
                        name: "조사중",
                    },
                    {
                        value: punishment,
                        name: "징벌중",
                    },
                    {
                        value: total,
                        name: "hidden",
                        itemStyle: {
                            color: "transparent",
                        },
                        label: {
                            show: false,
                        },
                        tooltip: {
                            show: false,
                        },
                    },
                ],

                label: {
                    show: false,
                },

                itemStyle: {
                    borderColor: "#ffffff",
                    borderWidth: 2,
                },
            },
        ],
    };


    const today = new Date();

const todayText = today
    .toLocaleDateString("ko-KR", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
    })
    .replace(/\. /g, "-")
    .replace(".", "");

    return (
        <section className="p-5">

            {/* Header */}
            <div className="mb-2 flex items-center justify-between">

                <h2 className="text-base font-semibold text-gray-900">
                    조사/징벌 대상자 현황 및 통계
                     <span className="text-xs text-gray-500">
                        {todayText}
                    </span>
                </h2>

               

            </div>


            {/* Chart */}
            <div className="relative h-[190px]">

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

                {/* 중앙 수치 */}
                <div
                    className="
                        pointer-events-none
                        absolute
                        left-1/2
                        top-[58%]
                        -translate-x-1/2
                        -translate-y-1/2
                        text-center
                    "
                >
                    <div className="text-2xl font-bold text-gray-900">
                        {total}
                    </div>

                    <div className="text-xs text-gray-500">
                        전체 대상자
                    </div>
                </div>

            </div>


            {/* Legend */}
            <div className="mt-1 flex justify-center gap-6">

                <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />

                    <span className="text-xs text-gray-600">
                        조사중
                    </span>

                    <span className="text-xs font-semibold text-gray-900">
                        {investigation}명
                    </span>
                </div>

                <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-orange-400" />

                    <span className="text-xs text-gray-600">
                        징벌중
                    </span>

                    <span className="text-xs font-semibold text-gray-900">
                        {punishment}명
                    </span>
                </div>

            </div>

        </section>
    );
};

export default DisciplineSummary; 