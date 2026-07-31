/**
 * 수용기관 현황 요약
 */


const Dashboard1Header = () => {

    return (

        <header>

            {/* 플랫폼 Header */}
            <div
                className="
                    h-10
                    px-4
                    bg-slate-900
                    text-white
                    flex
                    items-center
                    justify-between
                "
            >

                <h1 className="text-sm font-semibold">
                    교정데이터 통합분석 플랫폼
                </h1>

                <div className="text-xs">
                    사용자명 (Admin)
                </div>

            </div>


            {/* 긴급 알림 영역 */}
            <div
                className="
                    h-8
                    px-3
                    bg-slate-700
                    text-white
                    flex
                    items-center
                    justify-between
                    text-xs
                "
            >

                <div className="flex items-center gap-2">

                    <span
                        className="
                            px-2
                            py-0.5
                            bg-white
                            text-slate-700
                            rounded
                        "
                    >
                        긴급
                    </span>

                    <button>
                        전국 폭염특보
                    </button>

                    <button>
                        온열질환 예방 강화
                    </button>

                    <button>
                        작업장 야외활동 자제 및 이동 통제
                    </button>

                </div>

                <div>
                    폭염주의보로 인한 취약 수용자 8명
                </div>

            </div>

        </header>

    );

};

export default Dashboard1Header;