/**
 * AI 위험요약
 * 왼쪽의 AI 위험요약 영역입니다.
 */

interface RiskSummaryProps {
    date?: string;
}

const RiskSummary = ({
    date = "07.26"
}: RiskSummaryProps) => {

    return (
        <section
            className="
                h-full
                border
                bg-white
                rounded-sm
                overflow-hidden
            "
        >

            {/* 제목 */}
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

                <div className="text-sm font-semibold">
                    {date} 기준 수용기관 위험 요약
                </div>

                <span
                    className="
                        px-1.5
                        py-0.5
                        rounded
                        bg-purple-600
                        text-white
                        text-[10px]
                    "
                >
                    AI
                </span>

            </div>


            {/* 내용 */}
            <div className="p-3">

                <div
                    className="
                        min-h-36
                        p-4
                        bg-slate-50
                        border
                        text-sm
                        leading-6
                        text-slate-700
                    "
                >

                    현재 자살/자해 및 폭력 관련
                    고위험 이벤트가 연속적으로
                    발생하고 있습니다.

                    <br />

                    다수의 자살 시도 증가된
                    00등에 대한 보완 인력 집중 배치와
                    잦은 폭력 성향을 보이는 특급
                    수용자에 대한 즉각적인 적절 조치를
                    권고합니다.

                </div>

            </div>

        </section>
    );
};

export default RiskSummary;