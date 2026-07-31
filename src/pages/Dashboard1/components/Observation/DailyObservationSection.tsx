/**
 * 
 */
import ObservationTargetCard
    from "./ObservationTargetCard";

import ObservationTrendChart
    from "./ObservationTrendChart";


const DailyObservationSection = () => {

    return (

        <section className="mb-3">

            {/* Section Header */}
            <div
                className="
                    mb-2
                    flex
                    items-center
                    justify-between
                "
            >

                <div className="text-sm font-semibold">
                    일일 중점관찰대상자 현황
                </div>


                <button
                    className="
                        text-xs
                        text-slate-500
                        hover:text-slate-800
                    "
                >
                    전체보기
                </button>

            </div>


            <div
                className="
                    grid
                    grid-cols-12
                    gap-2
                "
            >

                {/* 대상자 영역 */}
                <div
                    className="
                        col-span-8
                        grid
                        grid-cols-2
                        gap-2
                    "
                >

                    <ObservationTargetCard
                        name="홍길동"
                        inmateNumber="12345"
                        type="자살·자해"
                        description="최근 자해 위험성이 증가하여 중점관찰 대상으로 지정"
                    />


                    <ObservationTargetCard
                        name="김철수"
                        inmateNumber="12346"
                        type="폭력"
                        description="타 수용자와의 충돌 가능성이 높아 지속적인 관찰 필요"
                    />


                    <ObservationTargetCard
                        name="이영희"
                        inmateNumber="12347"
                        type="정신건강"
                        description="정신건강 관련 위험요인 증가로 집중적인 관찰 필요"
                    />


                    <ObservationTargetCard
                        name="박민수"
                        inmateNumber="12348"
                        type="도주"
                        description="도주 위험 관련 특이사항 발생"
                        level="MEDIUM"
                    />

                </div>


                {/* 최근 7일 차트 */}
                <div
                    className="
                        col-span-4
                        border
                        bg-white
                        rounded-sm
                    "
                >

                    <div
                        className="
                            h-10
                            px-3
                            border-b
                            flex
                            items-center
                            justify-between
                        "
                    >

                        <span className="text-sm font-semibold">
                            최근 7일 중점관찰대상자 유입 현황
                        </span>

                    </div>


                    <div className="px-2">

                        <ObservationTrendChart />

                    </div>

                </div>

            </div>

        </section>

    );

};

export default DailyObservationSection;