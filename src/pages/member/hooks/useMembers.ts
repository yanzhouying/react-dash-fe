import { useEffect, useState } from "react";
import type { Member,MemberSearchRequest ,MemberSearchType} from "../types/member";
import { getMembers } from "../services/memberService";


const PAGE_SIZE = 10;

const DEFAULT_SEARCH: MemberSearchRequest = {
    searchType: "nickname",
    keyword: "",
    page: 1,
    size: PAGE_SIZE
};
type ScreenMode =
    | "list"
    | "create"
    | "detail";



const useMember = () => {

    const [members, setMembers] = useState<Member[]>([]);
    const [totalCount, setTotalCount] = useState(0);

    const [search, setSearch] =
    useState<MemberSearchRequest>(DEFAULT_SEARCH);

    const loadMembers = async () => {

        const result = await getMembers(search);

        setMembers(result.list);
        setTotalCount(result.total);

    };

    const handleKeywordChange = (keyword: string) => {

        setSearch(prev => ({
            ...prev,
            keyword
        }));

    };

    const handleSearchTypeChange = (
        searchType: MemberSearchType
    ) => {

        setSearch(prev => ({
            ...prev,
            searchType
        }));

    };
const [mode, setMode] = useState<ScreenMode>("list");
    const openCreate = () => {

        setMode("create");

    };

    const handleSearch = () => {

        setSearch(prev => ({
            ...prev,
            page: 1
        }));

    };

    const handlePageChange = (page: number) => {

        setSearch(prev => ({
            ...prev,
            page
        }));

    };

    useEffect(() => {

        void loadMembers();

    }, [search]);

    return {

        mode,

        members,

        totalCount,

        search,

        handleKeywordChange,

        handleSearchTypeChange,

        openCreate,

        handleSearch,

        handlePageChange

    };

};

export default useMember;