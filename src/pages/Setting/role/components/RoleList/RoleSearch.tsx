import { Search } from "lucide-react";

interface RoleSearchProps {

    keyword: string;

    onKeywordChange: (keyword: string) => void;

    onSearch: () => void;

}

const RoleSearch = ({

    keyword,

    onKeywordChange,

    onSearch

}: RoleSearchProps) => {

    return (

        <div className="flex items-center gap-2">

            <input

                value={keyword}

                onChange={(e) =>
                    onKeywordChange(e.target.value)
                }

                placeholder="권한 검색"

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

};

export default RoleSearch;