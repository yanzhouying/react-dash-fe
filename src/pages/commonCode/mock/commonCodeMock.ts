import type {
    CodeGroup,
    CommonCode
} from "../types/commonCode";


export const mockCodeGroups:CodeGroup[] = [

{
    id:1,
    groupCode:"USER_ROLE",
    groupName:"사용자 권한",
    description:"사용자 권한 코드",
    useYn:true
},

{
    id:2,
    groupCode:"GENDER",
    groupName:"성별",
    description:"성별 코드",
    useYn:true
}

];


export const mockCodes:CommonCode[]=[

{
 id:1,
 groupCode:"USER_ROLE",
 code:"ADMIN",
 codeName:"관리자",
 sortOrder:1,
 useYn:true
},

{
 id:2,
 groupCode:"USER_ROLE",
 code:"USER",
 codeName:"사용자",
 sortOrder:2,
 useYn:true
}

];