import { Search } from "lucide-react";
import type { MemberSearchRequest ,MemberSearchType} from "../../types/member";
/***
 * 상태는 모르고 입력만 담당
 */
interface MemberSearchProps {

    search: MemberSearchRequest;

    onSearchTypeChange: (
        value: MemberSearchType
    ) => void;

    onKeywordChange: (
        value: string
    ) => void;


    onSearch: () => void;

}




const MemberSearch = ({
    search,
    onSearchTypeChange,
    onKeywordChange,
    onSearch
}: MemberSearchProps) => {


    return (

        <div className="flex items-center gap-2">

            <select
                value={search.searchType}
                onChange={(e) =>
                    onSearchTypeChange(
                        e.target.value as MemberSearchType
                    )
                }
                className="
                    h-10
                    rounded-md
                    border
                    border-slate-300
                    px-3
                "
            >
                <option value="nickname">닉네임</option>
                <option value="email">이메일</option>
                <option value="author">작성자</option>
            </select>

            <input

                value={search.keyword}
                onChange={(e) =>
                    onKeywordChange(e.target.value)
                }


                type="text"
                placeholder="검색어 입력"
                className="
                    h-10
                    w-72
                    rounded-md
                    border
                    border-slate-300
                    px-3
                "
            />

            <button
                onClick={onSearch}
                className="
                    h-10
                    px-4
                    rounded-md
                    bg-slate-900
                    text-white
                    flex
                    items-center
                    gap-2
                "
            >
                <Search size={16}/>
                검색
            </button>

        </div>

    );

}

export default MemberSearch;