import MemberSearch from "./MemberSearch";
import type { MemberSearchType,MemberSearchRequest } from "../../types/member";

interface MemberToolbarProps {

   

    search: MemberSearchRequest;

    onKeywordChange: (
        keyword: string
    ) => void;

    onSearchTypeChange: (
        searchType: MemberSearchType
    ) => void;

    onSearch: () => void;

    onCreate?: () => void;

}

/***
 * "Props는 구조분해할당받아 Search에 전달
 */
const MemberToolbar = ({
    
     search,
    onKeywordChange,
    onSearchTypeChange,
    onSearch,
    onCreate //handleCreate함수참조
}: MemberToolbarProps) => {
    return (

        <div
            className="
                flex
                justify-between
                items-center
                p-5
                border-b
            "
        >

            <MemberSearch
                search={search}
                onKeywordChange={onKeywordChange}
                onSearchTypeChange={onSearchTypeChange}
                onSearch={onSearch}
            />

            <button
                type="button"
                onClick={onCreate}
                className="
                    h-10
                    px-4
                    rounded-md
                    bg-slate-900
                    text-white
                "
            >

                등록

            </button>

        </div>

    );

}

export default MemberToolbar;