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

const accommodations = [
    "A동",
    "B동",
    "C동",
    "D동",
    "E동",
    "F동",
    "G동",
    "H동",
    "I동",
    "J동",
    "K동",
    "L동",
    "M동",
    "N동",
    "O동",
    "P동",
    "Q동",
    "R동",
    "S동",
    "T동",
    "U동",
    "V동",
    "W동",
    "X동",
];

const getRiskValue = (
    riskIndex: number,
    accommodationIndex: number
) => {
    return (
        (riskIndex * 17 +
            accommodationIndex * 13 +
            riskIndex * accommodationIndex * 3) %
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

const AccommodationRiskHeatmap = () => {
    const [selectedRisk, setSelectedRisk] = useState("all");
    const [selectedAccommodation, setSelectedAccommodation] =
        useState("all");

    const visibleRisks =
        selectedRisk === "all"
            ? riskItems
            : riskItems.filter(
                  (item) => item.key === selectedRisk
              );

    const visibleAccommodations =
        selectedAccommodation === "all"
            ? accommodations
            : accommodations.filter(
                  (item) => item === selectedAccommodation
              );

    return (
        <section>

            {/* ========================================
                Header
            ======================================== */}
            <div className="mb-3 flex items-center justify-between">

                <h3 className="text-base font-semibold text-gray-900">
                    수용동별 위험 발생 히트맵
                </h3>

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

                    {/* 수용동 */}
                    <select
                        value={selectedAccommodation}
                        onChange={(e) =>
                            setSelectedAccommodation(
                                e.target.value
                            )
                        }
                        className="h-8 rounded-md border border-gray-300 bg-white px-2 text-xs text-gray-700 outline-none"
                    >
                        <option value="all">
                            전체 수용동
                        </option>

                        {accommodations.map((accommodation) => (
                            <option
                                key={accommodation}
                                value={accommodation}
                            >
                                {accommodation}
                            </option>
                        ))}
                    </select>

                </div>

            </div>


            {/* ========================================
                Heatmap
            ======================================== */}
            <div className="overflow-x-auto">

                <div className="min-w-[1200px]">

                    {/* --------------------------------
                        Heatmap Body
                    -------------------------------- */}
                    <div
                        className="grid"
                        style={{
                            gridTemplateColumns:
                                `90px repeat(${visibleAccommodations.length}, minmax(40px, 1fr))`,
                        }}
                    >

                      

                        {/* 위험요소별 행 */}
                        {visibleRisks.map(
                            (risk, riskIndex) => (
                                <div
                                    key={risk.key}
                                    className="contents"
                                >

                                    {/* Y축 위험요소 */}
                                    <div
                                        className="
                                            flex h-10
                                            items-center
                                            justify-end
                                            pr-3
                                            text-xs
                                            font-medium
                                            text-gray-700
                                        "
                                    >
                                        {risk.label}
                                    </div>

                                    {/* Heatmap Cells */}
                                    {visibleAccommodations.map(
                                        (accommodation) => {
                                            const accommodationIndex =
                                                accommodations.indexOf(
                                                    accommodation
                                                );

                                            const value =
                                                getRiskValue(
                                                    riskIndex,
                                                    accommodationIndex
                                                );

                                            return (
                                                <div
                                                    key={`${risk.key}-${accommodation}`}
                                                    className={`
                                                        flex h-10
                                                        items-center
                                                        justify-center
                                                        border
                                                        border-white
                                                        text-xs
                                                        font-semibold
                                                        ${getHeatmapClass(
                                                            value
                                                        )}
                                                    `}
                                                    title={`${risk.label} / ${accommodation} : ${value}건`}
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


                    {/* --------------------------------
                        X축 : 수용동
                    -------------------------------- */}
                    <div
                        className="grid"
                        style={{
                            gridTemplateColumns:
                                `90px repeat(${visibleAccommodations.length}, minmax(40px, 1fr))`,
                        }}
                    >

                        {/* Y축 영역 */}
                        <div />

                        {/* A동 ~ X동 */}
                        {visibleAccommodations.map(
                            (accommodation) => (
                                <div
                                    key={accommodation}
                                    className="
                                        flex h-9
                                        items-center
                                        justify-center
                                        text-xs
                                        font-medium
                                        text-gray-600
                                    "
                                >
                                    {accommodation}
                                </div>
                            )
                        )}

                    </div>

                </div>

            </div>


            {/* ========================================
                Legend
            ======================================== */}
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

        </section>
    );
};

export default AccommodationRiskHeatmap;