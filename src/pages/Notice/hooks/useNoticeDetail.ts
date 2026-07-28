/**
 * 공지 상세 화면
 * 공지조회
    조회수 증가
    읽음 처리
    Header 알림 제거
 */
import { useEffect } from "react";

import { useAuthStore } from "@/auth/store/authStore";

import {useNoticeStore} from "@/stores/noticeStore";

import {
    
    markAsRead

} from "../services/noticeReadService";

import {

    increaseViewCount

} from "../services/noticeViewService";

import {

    NOTICE_MODE

} from "../types/notice";

/**
 * 공지 상세 진입 처리
 *
 * - 조회수 증가(하루 1회)
 * - 읽음 처리
 */
const useNoticeDetail = (

    mode: string,

    noticeId?: number

) => {

    const removeNotification = useNoticeStore(
        state => state.removeNotification
    );

    const user =

        useAuthStore(

            x => x.user

        );

    useEffect(() => {

        if ( mode !== NOTICE_MODE.DETAIL) {

            return;

        }

        if ( !noticeId ||!user) {

            return;

        }

        const execute = async () => {
            //조회수증가
            await increaseViewCount(

                noticeId,

                user.email

            );

            //읽음처리:알림감소
            markAsRead(

                noticeId,

                user.email

            );

        //목록제거, Badge감소
        removeNotification(noticeId);
          

        };

        execute();

    }, [
        mode,
        noticeId,
        user
    ]);

};

export default useNoticeDetail;