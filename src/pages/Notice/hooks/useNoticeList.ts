import { useEffect, useState } from "react";

import * as noticeService from "../services/noticeService";

import type {
    Notice,
    NoticeSearchRequest
} from "../types/notice";

const PAGE_SIZE = 10;

const useNoticeList = () => {

    /* ==========================================
       조회조건 (실제 API 조회용)
    ========================================== */

    const [search, setSearch] =
        useState<NoticeSearchRequest>({
            searchType: "title",
            keyword: "",
            page: 1,
            size: PAGE_SIZE
        });

    /* ==========================================
       입력중인 검색어
       (검색버튼 누르기 전까지는 조회하지 않는다.)
    ========================================== */

    const [keyword, setKeyword] =
        useState("");

    /* ==========================================
       목록
    ========================================== */

    const [notices, setNotices] =
        useState<Notice[]>([]);

    /* ==========================================
       전체 건수
    ========================================== */

    const [totalCount, setTotalCount] =
        useState(0);

    /* ==========================================
       목록 조회
    ========================================== */

    const loadNotices = async () => {

        const result =
            await noticeService.getNotices(search);

        setNotices(result.list);

        setTotalCount(result.total);

    };

    /* ==========================================
       검색조건이 변경될 때 조회
    ========================================== */

    useEffect(() => {

        loadNotices();

    }, [search]);
    /* ==========================================
       검색종류 변경
    ========================================== */

    const handleSearchTypeChange = (

        searchType: NoticeSearchRequest["searchType"]

    ) => {

        // 조회조건 변경
        setSearch(prev => ({

            ...prev,

            searchType

        }));

        // 입력창 초기화
        setKeyword("");

    };

    /* ==========================================
       검색어 입력만
       (조회 안함)
    ========================================== */

    const handleKeywordChange = (

        keyword: string

    ) => {

        setKeyword(keyword);

    };

    /* ==========================================
       검색 버튼
       입력값 → 조회조건 반영
    ========================================== */

    const handleSearch = () => {

        setSearch(prev => ({

            ...prev,

            keyword,

            page: 1

        }));

    };

    /* ==========================================
       페이지 이동
    ========================================== */

    const handlePageChange = (

        page: number

    ) => {

        setSearch(prev => ({

            ...prev,

            page

        }));

    };

    /* ==========================================
       외부 새로고침
    ========================================== */

    const reload = () => {

        loadNotices();

    };

    return {

        /* state */

        search,

        keyword,

        notices,

        totalCount,

        /* event */

        handleSearchTypeChange,

        handleKeywordChange,

        handleSearch,

        handlePageChange,

        reload

    };

};

export default useNoticeList;