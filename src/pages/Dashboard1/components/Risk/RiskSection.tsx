/**
 * 
 */

import RiskSummary from "./RiskSummary";
import RiskOverviewChart from "./RiskOverviewChart";
import RiskTrendChart from "./RiskTrendChart";

const RiskSection = () => {

    return (

        <section className="mb-3">

            {/* Section 제목 */}
            <div className="mb-2 text-sm font-semibold">
                위험 현황
            </div>


            <div
                className="
                    grid
                    grid-cols-12
                    gap-2
                "
            >

                {/* AI 요약 */}
                <div className="col-span-3">
                    <RiskSummary />
                </div>


                {/* 위험 현황 */}
                <div className="col-span-5">
                    <RiskOverviewChart />
                </div>


                {/* 최근 7일 */}
                <div className="col-span-4">
                    <RiskTrendChart />
                </div>

            </div>

        </section>

    );
};

export default RiskSection;