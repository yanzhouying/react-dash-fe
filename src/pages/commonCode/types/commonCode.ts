export interface CodeGroup {

    id:number;

    groupCode:string;

    groupName:string;

    description:string;

    useYn:boolean;

}


export interface CommonCode {

    id:number;

    groupCode:string;

    code:string;

    codeName:string;

    sortOrder:number;

    useYn:boolean;

}

export interface CommonCodeSearchCondition {

    keyword:string;


    searchType:
        | "all"
        | "groupCode"
        | "groupName";


    useYn:
        | "ALL"
        | "Y"
        | "N";

}