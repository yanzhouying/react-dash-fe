import NoticeList from "./components/NoticeList/NoticeList";
//import { useEffect, useState} from "react";
import { useNavigate } from "react-router-dom";
import useNoticeList from "./hooks/useNoticeList";
// import type {
//     Notice,
//     NoticeSearchRequest
// } from "./types/notice";

// import * as noticeService from "./services/noticeService";

//const PAGE_SIZE = 10;


//화면 이동만 한다.
export default function NoticePage() {



const navigate = useNavigate();

const {

    search,

    keyword,

    notices,

    totalCount,

    handleSearchTypeChange,

    handleKeywordChange,

    handleSearch,

    handlePageChange

} = useNoticeList();

return (

    <NoticeList

        notices={notices}

        totalCount={totalCount}

        search={search}

        keyword={keyword}

        onSearchTypeChange={handleSearchTypeChange}

        onKeywordChange={handleKeywordChange}

        onSearch={handleSearch}

        onPageChange={handlePageChange}

        onCreate={() => navigate("/notice/create")}

        onSelect={(notice)=>

            navigate(`/notice/${notice.id}`)

        }

    />

);

}