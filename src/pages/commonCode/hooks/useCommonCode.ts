import {
 useQuery
} from "@tanstack/react-query";

import type {
    CommonCodeSearchCondition
} from "../types/commonCode";
import {
 fetchCodeGroups,
 fetchCodes
}
from "../services/commonCodeService";

export function useCodeGroups(
    search:CommonCodeSearchCondition
){

    return useQuery({

        queryKey:[
            "codeGroups",
            search
        ],

        queryFn:()=>fetchCodeGroups(search)

    });

}

export function useCodeGroups(){

 return useQuery({

    queryKey:["codeGroups"],

    queryFn:fetchCodeGroups

 });

}



export function useCodes(
    groupCode:string
){

 return useQuery({

    queryKey:[
        "codes",
        groupCode
    ],

    queryFn:()=>fetchCodes(groupCode),

    enabled:
        !!groupCode

 });

}