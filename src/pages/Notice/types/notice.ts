




//공지사항
export interface Notice {

    id: number;

    title: string;

    content: string;

    writer: string;          // email

    writerName: string;

    roleCode: string;

    createdAt: string;

    updatedAt?: string;

    isNotice: boolean;

    isActive: boolean;

    viewCount: number;

}

//댓글
export interface NoticeComment {

    id: number;

    noticeId: number;

    writer: string;

    writerName: string;

    roleCode: string;

    content: string;

    createdAt: string;

}
//첨부파일
export interface NoticeAttachment {

    id: number;

    noticeId: number;

    fileName: string;

    fileUrl: string;

    fileSize: number;

}
//읽음여부
export interface NoticeRead{

    noticeId:number;

    userEmail:string;

    readAt:string;

}

export const NOTICE_MODE = {
    CREATE: "create",
    DETAIL: "detail"
} as const;
export type NoticeMode =
    typeof NOTICE_MODE[keyof typeof NOTICE_MODE];

// 검색
export interface NoticeSearchRequest {

    searchType:
        | "title"
        | "content"
        | "titleContent"
        | "writer";

    keyword: string;

    page: number;

    size: number;

}

// 목록
export interface NoticeListResponse {

    list: Notice[];

    totalCount: number;

    page?: number;

    size?: number;

}
// 등록 ← 등록 API에서만 사용
export interface NoticeCreateRequest {

    title: string;

    content: string;

    isNotice: boolean;

    isActive: boolean;

}
// 수정 ← 수정 API에서만 사용 
export interface NoticeUpdateRequest {

    id: number;

    title: string;

    content: string;

    isNotice: boolean;

    isActive: boolean;

}

// 화면상태 NoticeFormState   ← 화면에서만 사용
export interface NoticeFormState {

    title: string;

    content: string;

    isNotice: boolean;

    isActive: boolean;

}
