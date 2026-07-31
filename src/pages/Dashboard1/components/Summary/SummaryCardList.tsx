/**
 *  수용기관 현황 요약
 */

import SummaryCard from "./SummaryCard";

const SummaryCardList = () => {

    return (

        <section className="mb-3">

            <div className="mb-2 text-sm font-semibold">
                수용기관 현황 요약
            </div>

            <div className="flex gap-1">

                <SummaryCard
                    label="총 수용자"
                    value={2125}
                />

                <SummaryCard
                    label="신규 입소"
                    value={5}
                />

                <SummaryCard
                    label="특이수용자"
                    value={125}
                />

                <SummaryCard
                    label="조사/징벌"
                    value={125}
                />

                <SummaryCard
                    label="환자"
                    value={25}
                />

                <SummaryCard
                    label="출정"
                    value={13}
                />

            </div>

        </section>

    );

};

export default SummaryCardList;