/**
 * 조회수 처리
 */
import { loadNotices, saveNotices } from "./noticeService";

export interface NoticeView {

    noticeId: number;

    userEmail: string;

    viewDate: string;

}

const STORAGE_KEY = "NOTICE_VIEW";

/**
 * 조회기록 조회
 */
const loadViews = (): NoticeView[] => {

    const saved = localStorage.getItem(STORAGE_KEY);

    return saved ? JSON.parse(saved) : [];

};

/**
 * 조회기록 저장
 */
const saveViews = (

    views: NoticeView[]

) => {

    localStorage.setItem(

        STORAGE_KEY,

        JSON.stringify(views)

    );

};

/**
 * 금일 조회 여부
 */
const hasViewedToday = (

    noticeId: number,

    userEmail: string

): boolean => {

    const today =

        new Date()

        .toISOString()

        .substring(0, 10);

    return loadViews().some(

        x =>

            x.noticeId === noticeId

            &&

            x.userEmail === userEmail

            &&

            x.viewDate === today

    );

};

/**
 * 조회수 증가
 * 동일 사용자는 하루 1회만 증가
 */
export const increaseViewCount = async (

    noticeId: number,

    userEmail: string

) => {

    if (

        hasViewedToday(

            noticeId,

            userEmail

        )

    ) {

        return;

    }

    const notices = loadNotices();

    const notice = notices.find(

        x => x.id === noticeId

    );

    if (!notice) {

        return;

    }

    notice.viewCount++;

    saveNotices(notices);

    const views = loadViews();

    views.push({

        noticeId,

        userEmail,

        viewDate: new Date()

            .toISOString()

            .substring(0, 10)

    });

    saveViews(views);

};


/**
 * 오늘 조회

↓

있다

↓

종료



없다

↓

공지 조회

↓

viewCount++

↓

saveNotices()

↓

VIEW 저장
 */




// //읽음 처리
// export const markAsRead = async (

//     noticeId:number,

//     userEmail:string

// )=>{

//     const exist=

//         noticeReadMock.find(

//             x=>

//                 x.noticeId===noticeId

//                 &&

//                 x.userEmail===userEmail

//         );

//     if(exist){

//         return;

//     }

//     noticeReadMock.push({

//         noticeId,

//         userEmail,

//         readAt:new Date().toISOString()

//     });

// }

// //읽기여부
// export const isRead = (

//     noticeId:number,

//     userEmail:string

// )=>{

//     return noticeReadMock.some(

//         x=>

//             x.noticeId===noticeId

//             &&

//             x.userEmail===userEmail

//     );

// }

// //않읽은개수
// export const getUnreadCount=(

//     userEmail:string

// )=>{

//     const notices = loadNotices();
    
//     return notices.filter(

//         notice =>

//             !noticeReadMock.some(

//                 x =>

//                     x.noticeId === notice.id

//                     &&

//                     x.userEmail === userEmail

//             )

//     ).length;

//     return noticeMock.filter(

        

//         notice=>

//             !noticeReadMock.some(

//                 x=>

//                     x.noticeId===notice.id

//                     &&

//                     x.userEmail===userEmail

//             )

//     ).length;

// }


// /**
//  * 상단공지 조회
//  */
// export const getTopNotices = async (): Promise<Notice[]> => {

//     return loadNotices()

//         .filter(x => x.isNotice && x.isActive);

// };
