/**
 * 조사·징벌 대상자 목록
 */
interface DisciplineTarget {
    type: "조사" | "징벌";
    name: string;
    reason: string;
}

const targetData: DisciplineTarget[] = [
    {
        type: "조사",
        name: "홍길동",
        reason: "폭행",
    },
    {
        type: "징벌",
        name: "김철수",
        reason: "규율 위반",
    },
    {
        type: "조사",
        name: "이영희",
        reason: "자해 위험",
    },
    {
        type: "징벌",
        name: "박민수",
        reason: "지시 불이행",
    },
    {
        type: "조사",
        name: "최준호",
        reason: "수용자 간 갈등",
    },
     {
        type: "조사",
        name: "홍길동",
        reason: "폭행",
    },
    {
        type: "징벌",
        name: "김철수",
        reason: "규율 위반",
    },
    {
        type: "조사",
        name: "이영희",
        reason: "자해 위험",
    },
    {
        type: "징벌",
        name: "박민수",
        reason: "지시 불이행",
    },
    {
        type: "조사",
        name: "최준호",
        reason: "수용자 간 갈등",
    },
     {
        type: "조사",
        name: "홍길동",
        reason: "폭행",
    },
    {
        type: "징벌",
        name: "김철수",
        reason: "규율 위반",
    },
    {
        type: "조사",
        name: "이영희",
        reason: "자해 위험",
    },
   
];

const DisciplineTargetTable = () => {
    return (
        <section className="border-t border-gray-200 p-5">

            {/* Header */}
            <div className="mb-3 flex items-center justify-between">

                <h2 className="text-base font-semibold text-gray-900">
                    조사/징벌 대상자 목록
                </h2>

                <button
                    type="button"
                    className="text-xs text-gray-500 hover:text-gray-900"
                >
                    더보기
                </button>

            </div>


            {/* Table */}
            <div className="overflow-hidden rounded-md border border-gray-200">

                <table className="w-full table-fixed text-sm">

                    <colgroup>
                        <col className="w-[22%]" />
                        <col className="w-[25%]" />
                        <col className="w-[53%]" />
                    </colgroup>

                    <thead>
                        <tr className="border-b border-gray-200 bg-gray-50">

                            <th className="px-3 py-2 text-center text-xs font-medium text-gray-500">
                                구분
                            </th>

                            <th className="px-3 py-2 text-center text-xs font-medium text-gray-500">
                                수용자명
                            </th>

                            <th className="px-3 py-2 text-left text-xs font-medium text-gray-500">
                                사유
                            </th>

                        </tr>
                    </thead>

                    <tbody>

                        {targetData.map((item, index) => (
                            <tr
                                key={`${item.name}-${index}`}
                                className="border-b border-gray-100 last:border-b-0"
                            >

                                {/* 구분 */}
                                <td className="px-3 py-2.5 text-center">

                                    <span
                                        className={`
                                            inline-flex
                                            rounded-full
                                            px-2
                                            py-0.5
                                            text-xs
                                            font-medium
                                            ${
                                                item.type === "조사"
                                                    ? "bg-blue-50 text-blue-600"
                                                    : "bg-orange-50 text-orange-600"
                                            }
                                        `}
                                    >
                                        {item.type}
                                    </span>

                                </td>

                                {/* 수용자명 */}
                                <td className="px-3 py-2.5 text-center text-xs font-medium text-gray-800">
                                    {item.name}
                                </td>

                                {/* 사유 */}
                                <td
                                    className="truncate px-3 py-2.5 text-xs text-gray-600"
                                    title={item.reason}
                                >
                                    {item.reason}
                                </td>

                            </tr>
                        ))}

                    </tbody>

                </table>

            </div>

        </section>
    );
};

export default DisciplineTargetTable;