/**
 * 수용동 위험 현황 전체 영역 조합
 */
import AccommodationRiskSummary from "./AccommodationRiskSummary";

import DisciplineSection from "../Discipline/DisciplineSection";
import AccommodationTimeHeatmap from "./AccommodationTimeHeatmap";
import DisciplineSummary from "../Discipline/DisciplineSummary";
import DisciplineTargetTable from "../Discipline/DisciplineTargetTable";
import DisciplineTrendChart from "../Discipline/DisciplineTrendChart";

const AccommodationSection = () => {
    return (
        <section className="h-full min-h-0">

            <div className="grid h-full grid-cols-[2fr_1fr] gap-4">

                {/* =========================
                    LEFT : 2/3
                    수용동별 위험 현황
                ========================= */}
                <div className="flex min-w-0 flex-col gap-4">

                    {/* 왼쪽 영역 상단 */}
                    <AccommodationRiskSummary />

                    {/* 왼쪽 영역 하단 */}
                    <AccommodationTimeHeatmap />

                </div>



                {/* =========================
                    RIGHT
                    조사 / 징벌 대상자
                ========================= */}

                <DisciplineSection />

                

            </div>

        </section>
    );
};



export default AccommodationSection;