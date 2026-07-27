/**
 * 읽음 처리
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

    return saved ? JSON.parse(saved) : [];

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
export const markAsRead = async (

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
export const getUnreadCount = (

    userEmail: string

): number => {

    const notices: Notice[] =

        loadNotices()

        .filter(

            x =>

                x.isNotice

                &&

                x.isActive

        );

    const reads = loadReads();

    return notices.filter(

        notice =>

            !reads.some(

                x =>

                    x.noticeId === notice.id

                    &&

                    x.userEmail === userEmail

            )

    ).length;

};

export const getTopNotices =  (

    limit = 5

): Notice[] => {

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


