import NoticeList from "./components/NoticeList/NoticeList";
import { useEffect, useState} from "react";
import { useNavigate } from "react-router-dom";

import type {
    Notice,
    NoticeSearchRequest
} from "./types/notice";

import * as noticeService from "./services/noticeService";

const PAGE_SIZE = 10;


//화면 이동만 한다.
export default function NoticePage() {

    const navigate = useNavigate();

    const [search, setSearch] =
        useState<NoticeSearchRequest>({
            searchType: "title",
            keyword: "",
            page: 1,
            size: PAGE_SIZE
        });
      
    //신규
    const handleCreate = () => {
        navigate("/notice/create");
    };

    //상세
    const handleSelect = (notice: Notice) => {
        navigate(`/notice/${notice.id}`);
    };

    const [notices, setNotices] = useState<Notice[]>([]);


    const [totalCount, setTotalCount] = useState(0);

    const loadNotices = async () => {

        const result = await noticeService.getNotices(search);

        setNotices(result.list);

        setTotalCount(result.totalCount);

    };

    useEffect(() => {

        loadNotices();

    }, [search]);


    const handleSearchTypeChange = (
        searchType: NoticeSearchRequest["searchType"]
    ) => {

        setSearch(prev => ({

            ...prev,

            searchType,

            page: 1

        }));

    };

    const handleKeywordChange = (
        keyword: string
    ) => {

        setSearch(prev => ({

            ...prev,

            keyword,

            page: 1

        }));

    };

    const handleSearch = () => {
        loadNotices();
    };

    return (

            <div className="col-span-5">

              <NoticeList

                notices={notices}

                totalCount={totalCount}

                search={search}

                onSearchTypeChange={handleSearchTypeChange}

                onKeywordChange={handleKeywordChange}

                onSearch={handleSearch}

                onCreate={handleCreate}

                onSelect={handleSelect}

            />

            </div>


    );

}