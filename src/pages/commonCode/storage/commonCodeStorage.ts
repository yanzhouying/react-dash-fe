import {
 mockCodeGroups,
 mockCodes
} from "../mock/commonCodeMock";
import type {
    CommonCodeSearchCondition
} from "../types/commonCode";

const GROUP_KEY="COMMON_CODE_GROUP";

const CODE_KEY="COMMON_CODE";


export function initCommonCode(){

    if(!localStorage.getItem(GROUP_KEY)){

        localStorage.setItem(
            GROUP_KEY,
            JSON.stringify(mockCodeGroups)
        );

    }


    if(!localStorage.getItem(CODE_KEY)){

        localStorage.setItem(
            CODE_KEY,
            JSON.stringify(mockCodes)
        );

    }

}



export function getGroups(){

    return JSON.parse(
        localStorage.getItem(GROUP_KEY) || "[]"
    );

}



export function getCodes(groupCode:string){

    const codes =
        JSON.parse(
            localStorage.getItem(CODE_KEY) || "[]"
        );


    return codes.filter(
        (item:any)=>
            item.groupCode===groupCode
    );

}

export function fetchCodeGroups(
    search:CommonCodeSearchCondition
){

    let groups = getGroups();


    if(search.keyword){

        groups =
        groups.filter(
            item=>

            search.searchType==="groupCode"

            ?
            item.groupCode.includes(search.keyword)

            :

            search.searchType==="groupName"

            ?
            item.groupName.includes(search.keyword)

            :

            item.groupCode.includes(search.keyword)
            ||
            item.groupName.includes(search.keyword)

        );

    }


    if(search.useYn !== "ALL"){

        groups =
        groups.filter(
            item=>
                search.useYn==="Y"
                ?
                item.useYn
                :
                !item.useYn
        );

    }


    return groups;

}