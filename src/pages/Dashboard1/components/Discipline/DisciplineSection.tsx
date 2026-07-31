import DisciplineSummary from "./DisciplineSummary";
import DisciplineTargetTable from "./DisciplineTargetTable";
import DisciplineTrendChart from "./DisciplineTrendChart";

const DisciplineSection = () => {
    return (
        <section className="flex min-w-0 flex-col gap-4">

            {/* ============================
                오른쪽 영역 상단 세션
            ============================ */}
            <div className="flex flex-col gap-4">

                {/* 조사/징벌 대상자 현황 및 통계 */}
                <article className="rounded-lg border border-gray-200 bg-white">
                    <DisciplineSummary />
                </article>

                {/* 조사/징벌 대상자 목록 */}
                <article className="rounded-lg border border-gray-200 bg-white">
                    <DisciplineTargetTable />
                </article>

            </div>


            {/* ============================
                오른쪽 영역 하단 세션
            ============================ */}
            <div>

                <article className="rounded-lg border border-gray-200 bg-white">

                    {/* 하단 컴포넌트 */}
                <DisciplineTrendChart /> 

                </article>

            </div>

        </section>
    );
};

export default DisciplineSection;