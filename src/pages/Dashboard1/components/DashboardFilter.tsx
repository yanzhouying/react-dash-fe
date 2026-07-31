/**
 * 
 */

const DashboardFilter = () => {

    return (

        <section
            className="
                px-3
                py-2
                bg-white
                border-b
            "
        >

            <div className="flex gap-2">

                <select
                    className="
                        w-32
                        h-8
                        px-2
                        border
                        rounded
                        text-sm
                    "
                    defaultValue=""
                >
                    <option value="" disabled>
                        서울 구치소
                    </option>

                    <option>
                        서울 구치소
                    </option>

                    <option>
                        부산 구치소
                    </option>

                </select>


                <select
                    className="
                        w-28
                        h-8
                        px-2
                        border
                        rounded
                        text-sm
                    "
                    defaultValue=""
                >
                    <option value="" disabled>
                        수용 번호
                    </option>

                    <option>
                        수용 번호
                    </option>

                </select>


                <input
                    type="text"
                    placeholder="검색어가 없습니다."
                    className="
                        flex-1
                        h-8
                        px-3
                        border
                        rounded
                        text-sm
                    "
                />


                <button
                    className="
                        w-12
                        h-8
                        border
                        rounded
                        bg-white
                        text-sm
                        hover:bg-slate-50
                    "
                >
                    검색
                </button>

            </div>

        </section>

    );

};

export default DashboardFilter;