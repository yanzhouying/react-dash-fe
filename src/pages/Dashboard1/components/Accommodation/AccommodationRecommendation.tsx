interface RecommendationItem {
    accommodation: string;
    recommendation: string;
}

const recommendationData: RecommendationItem[] = [
    {
        accommodation: "A동",
        recommendation: "자살 고위험 대상자 집중 관찰",
    },
    {
        accommodation: "B동",
        recommendation: "폭행 위험 대상자 분리 및 순찰 강화",
    },
    {
        accommodation: "C동",
        recommendation: "수용자 간 갈등 관계 집중 관찰",
    },
    {
        accommodation: "D동",
        recommendation: "취약시간대 순찰 강화",
    },
];

const AccommodationRecommendation = () => {

    // 화면에는 최대 2건만 표시
    const visibleData = recommendationData.slice(0, 2);

    return (
        <section>

            {/* Section Header */}
            <div className="mb-3 flex items-center justify-between">

                <h3 className="text-base font-semibold text-gray-900">
                    수용동별 권고조치
                </h3>

                <div className="flex items-center gap-3">

                    {/* 전체 건수 */}
                    <span className="text-sm text-gray-500">
                        총 {recommendationData.length}건
                    </span>

                    {/* 더보기 */}
                    <button
                        type="button"
                        className="text-sm font-medium text-gray-600 hover:text-gray-900"
                    >
                        더보기
                    </button>

                </div>

            </div>

            {/* Recommendation List */}
            <div className="grid grid-cols-2 overflow-hidden rounded-md border border-gray-200">

                {visibleData.map((item, index) => (
                    <div
                        key={item.accommodation}
                        className={`
                            flex min-w-0 items-center
                            px-4 py-3
                            text-sm
                            ${index !== visibleData.length - 1
                                ? "border-r border-gray-200"
                                : ""}
                        `}
                    >

                        {/* 수용동 */}
                        <span className="mr-2 shrink-0 font-semibold text-gray-700">
                            {item.accommodation}
                        </span>

                        {/* 권고조치 */}
                        <span className="truncate text-gray-600">
                            {item.recommendation}
                        </span>

                    </div>
                ))}

            </div>

        </section>
    );
};

export default AccommodationRecommendation;