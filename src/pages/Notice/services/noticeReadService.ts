/**
 * 사용자별 읽음 관리
 * 읽음 처리
    읽음 여부
    읽지 않은 공지 조회
    읽음기록 삭제
 */
import { loadNotices } from "./noticeService";
import type { Notice } from "../types/notice";

export interface NoticeRead {

    noticeId: number;

    userEmail: string;

    readAt: string;

}

const STORAGE_KEY = "NOTICE_READ";

/**
 * 읽음목록 조회
 */
const loadReads = (): NoticeRead[] => {

    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved) {

        return JSON.parse(saved);

    }

    return [];

};

/**
 * 읽음목록 저장
 */
const saveReads = (

    reads: NoticeRead[]

) => {

    localStorage.setItem(

        STORAGE_KEY,

        JSON.stringify(reads)

    );

};



/**
 * 읽음 처리
 */
export const markAsRead =  (

    noticeId: number,

    userEmail: string

) => {

    const reads = loadReads();

    const exist = reads.some(

        x =>

            x.noticeId === noticeId

            &&

            x.userEmail === userEmail

    );

    if (exist) {

        return;

    }

    reads.push({

        noticeId,

        userEmail,

        readAt: new Date().toISOString()

    });

    saveReads(reads);

};

/**
 * 읽음 여부
 */
export const isRead = (

    noticeId: number,

    userEmail: string

): boolean => {

    return loadReads().some(

        x =>

            x.noticeId === noticeId

            &&

            x.userEmail === userEmail

    );

};

/**
 * 읽지 않은 상단공지 개수
 */
/**
 * 읽지 않은 상단공지 개수
 */
export const getUnreadCount = (

    userEmail: string

): number => {

    return getUnreadNotices(

        userEmail,

        Number.MAX_SAFE_INTEGER

    ).length;

};





/**
 * 공지 읽음기록 전체 삭제
 *← 공지 1건 읽음기록 삭제
 * 용도
 * - 공지를 다시 활성화하면
 *   모든 사용자가 다시 읽지 않은 상태가 된다.
 */
export const clearNoticeRead = (

    noticeId: number

) => {

    const reads = loadReads()

        .filter(

            x => x.noticeId !== noticeId

        );

    saveReads(reads);

};

/**
 * 읽지 않은 상단공지 목록
 * 기준 함수로 만든다
 * @param userEmail 
 * @param limit 
 * @returns 
 */
export const getUnreadNotices = (

    userEmail: string,

    limit = 5

): Notice[] => {

    const reads = loadReads();

    return loadNotices()
     .filter(notice => {

        const result =

            notice.isNotice &&

            notice.isActive &&

            notice.writer !== userEmail &&

            !reads.some(

                read =>

                    read.noticeId === notice.id &&

                    read.userEmail === userEmail

            );

       

        return result;

    })


        .sort(

            (a, b) =>

                b.id - a.id

        )

        .slice(0, limit);

};

