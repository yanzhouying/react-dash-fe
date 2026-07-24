import {
    Card,
    CardContent,
    CardHeader,
    CardTitle
} from "@/components/ui/card";


import {Pagination} from "@/components/Common";
import NoticeSearch from "./NoticeSearch";
import NoticeRow from "./NoticeRow";
//import type {Notice,NoticeSearchRequest } from "../../types/notice";
import useNoticeList from "../../hooks/useNoticeList";//목록 사용자훅


//UI만 담당

const NoticeList=() =>{


    const {
       
        notices,
        totalCount,
        search,
        handleKeywordChange,
        handleSearchTypeChange,
        openCreate,
        handleSearch,
        handlePageChange
    } = useNoticeList();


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

                    onSearchTypeChange={handleSearchTypeChange}

                    onKeywordChange={handleKeywordChange}

                    onSearch={handleSearch}

                    onCreate={openCreate}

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

                            notices.map(notice=>(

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
                onPageChange={handlePageChange}
            />

            </CardContent>

        </Card>

    );

}



export default NoticeList;