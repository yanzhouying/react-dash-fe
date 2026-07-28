/**
 * 공지 자체만 관리 
 * 공지 CRUD
 * 공지 데이터 관리
 * 데이터를 저장하는 역할
 * createNotice()
    updateNotice()
    deleteNotice()
    getNotice()
    getNotices()
 */
import { useAuthStore } from "@/auth/store/authStore";

import { noticeMock} from "../mock/noticeMock";
import { clearNoticeRead } from "./noticeReadService";
import type {

    Notice,

    NoticeListResponse,

    NoticeSearchRequest,
    NoticeCreateRequest,
    NoticeUpdateRequest

} from "../types/notice";

const STORAGE_KEY = "NOTICE";

/**
 * LocalStorage에서 공지목록 조회
 * 최초 실행 시 Mock 데이터를 저장한다.
 */
export const loadNotices = (): Notice[] => {

    const saved =
        localStorage.getItem(STORAGE_KEY);

    if (saved) {

        return JSON.parse(saved);

    }

    localStorage.setItem(

        STORAGE_KEY,

        JSON.stringify(noticeMock)

    );

    return [...noticeMock];

};

/**
 * LocalStorage 저장
 */
export const saveNotices = (

    notices: Notice[]

) => {

    localStorage.setItem(

        STORAGE_KEY,

        JSON.stringify(notices)

    );

};

/**
 * 다음 일련번호 생성
 */
const getNextId = (

    notices: Notice[]

): number => {

    if (notices.length === 0) {

        return 1;

    }

    return Math.max(

        ...notices.map(

            x => x.id

        )

    ) + 1;

};
//상세
export const getNotice = async (

    id: number

): Promise<Notice | undefined> => {

    const notices = loadNotices();

    return notices.find(

        x => x.id === id

    );

};

//목록
export const getNotices = async (

    search: NoticeSearchRequest

): Promise<NoticeListResponse> => {

    //let list = [...noticeMock];
     let list = loadNotices();

    if (

        search.keyword.trim()

    ) {

        switch (

            search.searchType

        ) {

            case "title":

                list = list.filter(

                    x =>

                        x.title.includes(

                            search.keyword

                        )

                );

                break;

            case "content":

                list = list.filter(

                    x =>

                        x.content.includes(

                            search.keyword

                        )

                );

                break;

            case "writer":

                list = list.filter(

                    x =>

                        x.writerName.includes(

                            search.keyword

                        )

                );

                break;

            case "titleContent":

                list = list.filter(

                    x =>

                        x.title.includes(

                            search.keyword

                        )

                        ||

                        x.content.includes(

                            search.keyword

                        )

                );

                break;

        }

    }

    const start =

        (search.page - 1)

        *

        search.size;

    return {

        list:

            list.slice(

                start,

                start + search.size

            ),

        totalCount:

            list.length

    };

};


//등록
export const createNotice = async (

    request: NoticeCreateRequest

) => {

    const loginUser = useAuthStore.getState().user;

    const notices = loadNotices();

     notices.unshift({

        id: getNextId(notices),

        ...request,

        writer: loginUser!.email,

        writerName: loginUser!.userName,

        roleCode: loginUser!.roleCode,

        createdAt: new Date().toISOString(),

        updatedAt: new Date().toISOString(),
        viewCount: 0

    });

    saveNotices(notices);

};


/***
 * 공지 수정 저장
 * 다시 활성 시 읽음기록 삭제
 */
export const updateNotice = async (

    request: NoticeUpdateRequest

)=>{
const loginUser = useAuthStore.getState().user;

  
       
    const notices = loadNotices();


    const index= notices.findIndex(

        x=>x.id===request.id

    );

    if(index<0){

        return;

    }

    const before = notices[index];//기존값
    const after = request;//새값
    notices[index] = {

        // 기존 데이터 유지
        ...before,

        // 수정한 값만 덮어쓰기
        ...after,
        
        writer: loginUser!.email,

        // 수정일 변경
        updatedAt: new Date().toISOString()

    };

    saveNotices(notices);

    //공지가 다시 활성화되었다는 확정된결과를 전제로 동작한다.
    if (shouldResetReadHistory(before, request)) {
        clearNoticeRead(after.id);

    }
    

    


};






//삭제
export const deleteNotice = async (

    id:number

)=>{


     const notices = loadNotices()

     .filter(

            x => x.id !== id

        );

    saveNotices(notices);

};
//상단공지읽음
export const getTopNotices =  async(

    limit = 5

): Promise< Notice[]> => {

    return loadNotices()

        .filter(

            notice =>

                notice.isNotice

                &&

                notice.isActive

        )

        .sort(

            (a, b) =>

                b.id - a.id

        )

        .slice(0, limit);

 };
//읽음기록 삭제 여부조건
const shouldResetReadHistory = (

    before: Notice,

    after: NoticeUpdateRequest

) => {

    return (

        before.isNotice !== after.isNotice

        ||

        before.isActive !== after.isActive

    );

};

/**
 * 추후 Rest Api 만 호출
 * export const getNotices = async (...) => {

    return api.get("/notices");

};

export const getNotice = async (id: number) => {

    return api.get(`/notices/${id}`);

};

export const createNotice = async (...) => {

    return api.post("/notices", request);

};

export const updateNotice = async (...) => {

    return api.put(`/notices/${request.id}`, request);

};

export const deleteNotice = async (id: number) => {

    return api.delete(`/notices/${id}`);

};
 * 
 * 
 * 
 * 
 * 
 * 
 */