import {
    useState
} from "react";


import CommonCodeSearch from "./components/CommonCodeSearch";

import CodeGroupTable from "./components/CodeGroupTable";
import CodeDetailTable from "./components/CodeDetailTable";


import {
    useCodeGroups,
    useCodes
} from "./hooks/useCommonCode";


import type {
    CommonCodeSearchCondition,
    CodeGroup
} from "./types/commonCode";



const DEFAULT_SEARCH:CommonCodeSearchCondition = {

    keyword:"",

    searchType:"all",

    useYn:"ALL"

};



export default function CommonCodePage(){



    /**
     * 조회 조건
     */
    const [
        search,
        setSearch
    ]
    =
    useState<CommonCodeSearchCondition>(
        DEFAULT_SEARCH
    );



    /**
     * 그룹 목록 조회
     */
    const {
        data:groups = [],
        isLoading:groupLoading,
        refetch
    }
    =
    useCodeGroups(
        search
    );




    /**
     * 선택 그룹
     */
    const [
        selectedGroup,
        setSelectedGroup
    ]
    =
    useState("");




    /**
     * 상세코드 조회
     */
    const {
        data:codes = [],
        isLoading:codeLoading
    }
    =
    useCodes(
        selectedGroup
    );





    /**
     * 그룹 선택
     */
    const handleSelectGroup = (
        group:CodeGroup
    )=>{


        setSelectedGroup(
            group.groupCode
        );


    };






    /**
     * 조회
     */
    const handleSearch = ()=>{


        refetch();


    };





    /**
     * 초기화
     */
    const handleReset = ()=>{


        setSearch(
            DEFAULT_SEARCH
        );


    };






    if(groupLoading){

        return (

            <div>

                그룹 조회중...

            </div>

        );

    }





    return (

    <div className="p-5">



        <h1
        className="
        text-xl
        font-bold
        mb-5
        "
        >

            공통코드 관리

        </h1>





        {/* 조회 영역 */}

        <CommonCodeSearch

            search={search}

            setSearch={setSearch}

            onSearch={handleSearch}

            onReset={handleReset}

        />






        <div
        className="
        grid
        grid-cols-2
        gap-5
        "
        >



            {/* 코드 그룹 */}

            <CodeGroupTable


                groups={groups}


                selectedCode={
                    selectedGroup
                }


                onSelect={
                    handleSelectGroup
                }


            />







            {/* 상세 코드 */}


            {

                codeLoading

                ?

                (

                    <div>

                        코드 조회중...

                    </div>

                )

                :

                (

                    <CodeDetailTable

                        codes={codes}

                    />

                )

            }




        </div>


    </div>


    );


}