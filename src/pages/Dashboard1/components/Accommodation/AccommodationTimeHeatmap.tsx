/**
 * 시간대별 위험 발생 현황
 */
import { useState } from "react";

interface RiskItem {
    key: string;
    label: string;
}

const riskItems: RiskItem[] = [
    { key: "selfHarm", label: "자해" },
    { key: "suicide", label: "자살" },
    { key: "violence", label: "폭력" },
    { key: "escape", label: "도주" },
    { key: "physicalHealth", label: "신체건강" },
    { key: "mentalHealth", label: "정신건강" },
    { key: "abuseOfPower", label: "권력남용" },
    { key: "contraband", label: "부정물품수수" },
];

const timeSlots = Array.from(
    { length: 24 },
    (_, index) => `${String(index).padStart(2, "0")}시`
);

const getRiskValue = (
    riskIndex: number,
    timeIndex: number
) => {
    return (
        (riskIndex * 19 +
            timeIndex * 11 +
            riskIndex * timeIndex * 2) %
        101
    );
};

const getHeatmapClass = (value: number) => {
    if (value <= 10) {
        return "bg-green-100 text-gray-700";
    }

    if (value <= 30) {
        return "bg-yellow-300 text-gray-800";
    }

    if (value <= 60) {
        return "bg-orange-400 text-white";
    }

    return "bg-red-500 text-white";
};

const AccommodationTimeHeatmap = () => {
    const [selectedRisk, setSelectedRisk] = useState("all");
    const [selectedTime, setSelectedTime] = useState("all");

    const visibleRisks =
        selectedRisk === "all"
            ? riskItems
            : riskItems.filter(
                  (item) => item.key === selectedRisk
              );

    const visibleTimes =
        selectedTime === "all"
            ? timeSlots
            : timeSlots.filter(
                  (time) => time === selectedTime
              );

    return (
        <section className="rounded-lg border border-gray-200 bg-white">

            {/* Header */}
            <header className="flex items-center justify-between border-b border-gray-200 px-5 py-4">

                <h2 className="text-base font-semibold text-gray-900">
                    시간대별 위험 발생 현황
                </h2>

                {/* 조회 조건 */}
                <div className="flex items-center gap-2">

                    {/* 위험요소 */}
                    <select
                        value={selectedRisk}
                        onChange={(e) =>
                            setSelectedRisk(e.target.value)
                        }
                        className="h-8 rounded-md border border-gray-300 bg-white px-2 text-xs text-gray-700 outline-none"
                    >
                        <option value="all">
                            전체 위험요소
                        </option>

                        {riskItems.map((item) => (
                            <option
                                key={item.key}
                                value={item.key}
                            >
                                {item.label}
                            </option>
                        ))}
                    </select>

                    {/* 시간대 */}
                    <select
                        value={selectedTime}
                        onChange={(e) =>
                            setSelectedTime(e.target.value)
                        }
                        className="h-8 rounded-md border border-gray-300 bg-white px-2 text-xs text-gray-700 outline-none"
                    >
                        <option value="all">
                            전체 시간대
                        </option>

                        {timeSlots.map((time) => (
                            <option
                                key={time}
                                value={time}
                            >
                                {time}
                            </option>
                        ))}
                    </select>

                </div>

            </header>

            {/* Content */}
            <div className="p-5">

                {/* Heatmap */}
                <div className="overflow-x-auto">

                    <div className="min-w-[1200px]">

                        <div
                            className="grid"
                            style={{
                                gridTemplateColumns:
                                    `90px repeat(${visibleTimes.length}, minmax(40px, 1fr))`,
                            }}
                        >

                            {visibleRisks.map(
                                (risk, riskIndex) => (
                                    <div
                                        key={risk.key}
                                        className="contents"
                                    >

                                        {/* Y축 위험요소 */}
                                        <div className="flex h-10 items-center justify-end border-b border-gray-200 pr-3 text-xs font-medium text-gray-700">
                                            {risk.label}
                                        </div>

                                        {/* 시간대별 발생 건수 */}
                                        {visibleTimes.map(
                                            (time) => {

                                                const timeIndex =
                                                    timeSlots.indexOf(
                                                        time
                                                    );

                                                const value =
                                                    getRiskValue(
                                                        riskIndex,
                                                        timeIndex
                                                    );

                                                return (
                                                    <div
                                                        key={`${risk.key}-${time}`}
                                                        className={`
                                                            flex h-10
                                                            items-center
                                                            justify-center
                                                            border-b
                                                            border-r
                                                            border-white
                                                            text-xs
                                                            font-semibold
                                                            ${getHeatmapClass(
                                                                value
                                                            )}
                                                        `}
                                                        title={`${risk.label} / ${time} : ${value}건`}
                                                    >
                                                        {value}
                                                    </div>
                                                );
                                            }
                                        )}

                                    </div>
                                )
                            )}

                        </div>


                        {/* X축 시간대 */}
                        <div
                            className="grid"
                            style={{
                                gridTemplateColumns:
                                    `90px repeat(${visibleTimes.length}, minmax(40px, 1fr))`,
                            }}
                        >

                            {/* Y축 영역 */}
                            <div />

                            {visibleTimes.map((time) => (
                                <div
                                    key={time}
                                    className="flex h-9 items-center justify-center text-xs font-medium text-gray-600"
                                >
                                    {time}
                                </div>
                            ))}

                        </div>

                    </div>

                </div>


                {/* Legend */}
                <div className="mt-4 flex items-center justify-center gap-6">

                    <div className="flex items-center gap-2">
                        <span className="h-3 w-3 rounded-sm bg-green-100" />
                        <span className="text-xs text-gray-600">
                            0~10
                        </span>
                    </div>

                    <div className="flex items-center gap-2">
                        <span className="h-3 w-3 rounded-sm bg-yellow-300" />
                        <span className="text-xs text-gray-600">
                            11~30
                        </span>
                    </div>

                    <div className="flex items-center gap-2">
                        <span className="h-3 w-3 rounded-sm bg-orange-400" />
                        <span className="text-xs text-gray-600">
                            31~60
                        </span>
                    </div>

                    <div className="flex items-center gap-2">
                        <span className="h-3 w-3 rounded-sm bg-red-500" />
                        <span className="text-xs text-gray-600">
                            61~100
                        </span>
                    </div>

                </div>

            </div>

        </section>
    );
};

export default AccommodationTimeHeatmap;