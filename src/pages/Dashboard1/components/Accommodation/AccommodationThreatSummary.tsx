interface ThreatItem {
    accommodation: string;
    riskType: string;
    count: number;
}

const threatData: ThreatItem[] = [
    {
        accommodation: "A동",
        riskType: "자살시도 다수 발생",
        count: 12,
    },
    {
        accommodation: "B동",
        riskType: "폭행 위험 다수 발생",
        count: 8,
    },
    {
        accommodation: "C동",
        riskType: "수용자 갈등 다수 발생",
        count: 6,
    },
    {
        accommodation: "D동",
        riskType: "폭행 위험 발생",
        count: 3,
    },
];

const AccommodationThreatSummary = () => {
    return (
        <section>

            {/* Section Title */}
            <div className="mb-3">
                <h3 className="text-base font-semibold text-gray-900">
                    수용동별 주요 위험요인 요약
                </h3>
            </div>

            {/* 가로형 요약 테이블 */}
            <div className="grid grid-cols-4 overflow-hidden rounded-md border border-gray-200">

                {threatData.map((item, index) => (
                    <div
                        key={item.accommodation}
                        className={`
                            flex items-center justify-center
                            px-4 py-3
                            text-sm
                            ${index !== threatData.length - 1
                                ? "border-r border-gray-200"
                                : ""}
                        `}
                    >
                        <span className="font-medium text-gray-800">
                            {item.riskType}
                        </span>

                        <span className="ml-2 whitespace-nowrap font-semibold text-gray-700">
                            {item.accommodation} ({item.count}건)
                        </span>
                    </div>
                ))}

            </div>

        </section>
    );
};

export default AccommodationThreatSummary;