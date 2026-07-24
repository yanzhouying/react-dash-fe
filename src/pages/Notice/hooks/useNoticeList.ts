import { useEffect, useState } from "react";
import type { Notice,NoticeSearchRequest } from "../types/notice";
import { getNotices } from "../services/noticeService";


const PAGE_SIZE = 10;

const DEFAULT_SEARCH: NoticeSearchRequest = {
    searchType: "title",
    keyword: "",
    page: 1,
    size: PAGE_SIZE
};
type ScreenMode =
    | "list"
    | "create"
    | "detail";



const useNoticeList = () => {


    
// interface Props {

//     notices: Notice[];

//     totalCount: number;

//     search: NoticeSearchRequest;

//     onSearchTypeChange: (
//         value: NoticeSearchRequest["searchType"]
//     ) => void;

//     onKeywordChange: (
//         value: string
//     ) => void;

//     onSearch: () => void;

//     onSelect: (notice: Notice) => void;

//     onCreate?: () => void;
// }




    const [notices, setNotices] = useState<Notice[]>([]);
    const [totalCount, setTotalCount] = useState(0);

    const [search, setSearch] =
    useState<NoticeSearchRequest>(DEFAULT_SEARCH);

    const loadNotices = async () => {

        const result = await getNotices(search);

        setNotices(result.list);
        setTotalCount(result.total);

    };

    const handleKeywordChange = (keyword: string) => {

        setSearch(prev => ({
            ...prev,
            keyword
        }));

    };

    const handleSearchTypeChange = (
        searchType:NoticeSearchRequest['searchType']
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

        void loadNotices();

    }, [search]);

    return {

        mode,

        notices,

        totalCount,

        search,

        handleKeywordChange,

        handleSearchTypeChange,

        openCreate,

        handleSearch,

        handlePageChange

    };

};

export default useNoticeList;