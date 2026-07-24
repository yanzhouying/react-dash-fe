
import { Search } from "lucide-react";
import { useSearchStore } from "../../stores/searchStore";

function HeaderSearch() {

//컴포넌트 사용
const { keyword,  setKeyword } = useSearchStore();

    return (

        <div className="relative">

            <Search
                className="absolute left-3 top-2.5  text-gray-400"
                size={18}
            />

            <input
                value={keyword}
                 onChange={(e) =>
                    setKeyword(e.target.value)
                }
                placeholder="검색..."
                className="
                    w-60
                    h-10
                    pl-10
                    rounded-lg
                    border
                    outline-none
                "
            />

        </div>

    );

}

export default HeaderSearch;