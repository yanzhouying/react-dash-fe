import AccommodationThreatSummary from "./AccommodationThreatSummary";
import AccommodationRecommendation from "./AccommodationRecommendation";
import AccommodationRiskHeatmap from "./AccommodationRiskHeatmap";

const AccommodationRiskSummary = () => {

     // 오늘 날짜
    const today = new Date();

    const todayDate = today.toLocaleDateString("ko-KR", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
    });


    return (
        <section className="flex flex-col rounded-lg border border-gray-200 bg-white">

            {/* Header */}
            <header className="shrink-0 border-b border-gray-200 px-5 py-4">
                <h2 className="text-lg font-semibold text-gray-900">
                    수용동 위협 현황
                    <span className="ml-2 text-sm font-normal text-gray-500">
                        {todayDate}
                    </span>
                </h2>
                 
            </header>

            {/* Content */}
            <div className="flex flex-col">

                {/* 수용동별 주요 위험요인 요약 */}
                <div className="border-b border-gray-200 p-5">
                    <AccommodationThreatSummary />
                </div>

                {/* 수용동별 권고조치 */}
                <div className="border-b border-gray-200 p-5">
                    <AccommodationRecommendation />
                </div>

                {/* 수용동별 위험 발생 히트맵 */}
                <div className="p-5">
                    <AccommodationRiskHeatmap />
                </div>

            </div>

        </section>
    );
};

export default AccommodationRiskSummary;