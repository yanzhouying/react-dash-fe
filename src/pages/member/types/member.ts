export interface Member {

    userId: number;

    nickname: string;

    email: string;          // 로그인 ID

    password: string;

    roleCode: string;       // ADMIN

    roleName?: string;       // 시스템관리자

    createdAt: string;

    isActive: boolean;

    photoUrl?: string;

    passwordChanged: boolean;

}

export type MemberSearchType =
    | "nickname"
    | "roleCode"
    | "email";

export interface MemberSearchRequest {

    searchType: MemberSearchType
    keyword: string;
    page:number;
    size:number;

}

export interface MemberListResponse {
    
    list: Member[];
    total: number;
}

export type ScreenMode =
    | "list"
    | "create"
    | "detail";

export interface MemberCreateRequest {
   
    nickname: string;

    email: string;

    password: string;

    roleCode: string;

    isActive: boolean;

    photoUrl?: string;

    passwordChanged: boolean;

}



