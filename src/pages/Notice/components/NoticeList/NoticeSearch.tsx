import {
    Button
} from "@/components/ui/button";

import {
    Input
} from "@/components/ui/input";

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue
} from "@/components/ui/select";
import type { NoticeSearchRequest } from "../../types/notice";

interface NoticeSearchProps {


    search: NoticeSearchRequest;

    onSearchTypeChange: (
        value: NoticeSearchRequest["searchType"]
    ) => void;

    onKeywordChange: (
        value: string
    ) => void;


    onSearch: () => void;

    onCreate?: () => void;

}

const  NoticeSearch =({
    
    search,
    onSearchTypeChange,
    onKeywordChange,
    onSearch,
    onCreate
}: NoticeSearchProps)=>{

    return(

        <div className="flex gap-2">

            <Select
                    value={search.searchType}

                    onValueChange={(value)=>

                        onSearchTypeChange(

                            value as NoticeSearchRequest["searchType"]

                        )

                    }
                >

                <SelectTrigger className="w-36">

                    <SelectValue/>

                </SelectTrigger>

                <SelectContent>

                    <SelectItem value="title">

                        제목

                    </SelectItem>

                    <SelectItem value="content">

                        내용

                    </SelectItem>

                    <SelectItem value="titleContent">

                        제목+내용

                    </SelectItem>

                    <SelectItem value="writer">

                        작성자

                    </SelectItem>

                </SelectContent>

            </Select>

           <Input
                value={search.keyword}
                onChange={(e)=>
                    onKeywordChange(e.target.value)
                }
                onKeyDown={(e) => {

                    if (e.key === "Enter") {

                        onSearch();

                    }

                }}
                placeholder="검색어"
            />

            <Button  onClick={onSearch}
                className="
                    h-10
                    px-4
                    rounded-md
                    bg-slate-900
                    text-white
                    flex
                    items-center
                    gap-2
                ">

                검색

            </Button>

            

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


export default NoticeSearch;