import { useEffect } from "react";

import { useAuthStore } from "@/auth/store/authStore";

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

    const user =

        useAuthStore(

            x => x.user

        );

    useEffect(() => {

        if (

            mode !== NOTICE_MODE.DETAIL

        ) {

            return;

        }

        if (

            !noticeId ||

            !user

        ) {

            return;

        }

        const execute = async () => {

            await increaseViewCount(

                noticeId,

                user.email

            );

            await markAsRead(

                noticeId,

                user.email

            );

        };

        execute();

    }, [

        mode,

        noticeId,

        user

    ]);

};

export default useNoticeDetail;