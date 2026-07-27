import {
    Card,
    CardContent,
    CardHeader,
    CardTitle
} from "@/components/ui/card";

import { Pagination } from "@/components/Common";

import NoticeSearch from "./NoticeSearch";
import NoticeRow from "./NoticeRow";

import type {
    Notice,
    NoticeSearchRequest
} from "../../types/notice";

interface Props {

    notices: Notice[];

    totalCount: number;

    keyword: string;

    search: NoticeSearchRequest;

    onSearchTypeChange: (
        value: NoticeSearchRequest["searchType"]
    ) => void;

    onKeywordChange: (
        keyword: string
    ) => void;

    onSearch: () => void;

    onCreate: () => void;

    onSelect: (
        notice: Notice
    ) => void;

    onPageChange: (
        page: number
    ) => void;

}

//UI만 담당
const NoticeList = ({

    notices,

    totalCount,

    search,

    onSearchTypeChange,

    onKeywordChange,

    onSearch,

    onCreate,

    onSelect,

    onPageChange

}: Props) => {




    return(

        <Card className="h-full">

            <CardHeader>

                <CardTitle>

                    공지목록

                </CardTitle>

            </CardHeader>

            <CardContent className="space-y-4">

                <NoticeSearch

                    

                    search={search}

                    onSearchTypeChange={onSearchTypeChange}

                    onKeywordChange={onKeywordChange}

                    onSearch={onSearch}

                    onCreate={onCreate}

                />

              
                <div className="rounded-md border">

                    <table className="w-full text-sm">

                        <thead className="bg-slate-100">

                            <tr>

                                <th className="w-16 p-2">번호</th>

                                <th>제목</th>

                                <th className="w-24">작성자</th>

                                <th className="w-28">등록일</th>

                                <th className="w-20">조회수</th>

                            </tr>

                        </thead>

                        <tbody>

                            {

                                notices.map(notice => (

                                    <NoticeRow

                                        key={notice.id}

                                        notice={notice}

                                        onClick={onSelect}

                                    />

                                ))

                            }

                        </tbody>


                    </table>

                </div>


                  <Pagination

                    page={search.page}

                    totalCount={totalCount}

                    pageSize={search.size}

                    onPageChange={onPageChange}

                />

            </CardContent>

        </Card>

    );

}



export default NoticeList;