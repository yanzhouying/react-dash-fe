
/**
 * Header 알림 관리
 * 읽지 않은 공지 조회
    Badge 표시
    알림 목록 표시
 */


 import { useCallback, useEffect } from "react";

import { useAuthStore } from "@/auth/store/authStore";

import {useNoticeStore} from "@/stores/noticeStore";

import { getUnreadNotices } from "../services/noticeReadService";


/**
 * Header 공지 알림
 *
 * 역할
 * 1. 로그인 사용자의 읽지 않은 상단공지 개수 조회
 * 2. Header Badge 숫자 제공
 * 3. 필요 시 refresh()로 재조회
 */
const useHeaderNotice = () => {

    /** 로그인 사용자 */
    const loginUser = useAuthStore(

        state => state.user

    );

    const notifications = useNoticeStore(
    state => state.notifications
    );
    /** 읽지 않은 공지 개수 : zustand 사용 */
    const unreadCount = useNoticeStore(
        state => state.unreadCount
    );

    const setNotifications = useNoticeStore(
        state => state.setNotifications
    );



    /**
     * 읽지 않은 공지 개수 조회
     */
    const refresh = useCallback(async () => {

        if (!loginUser) {

            setNotifications([]);

            return;

        }
         
        const notices = getUnreadNotices(

            loginUser.email

        );
        setNotifications(notices);

    }, [ loginUser,
    setNotifications]);

    

    /**
     * 로그인 변경 시 재조회
     */
    useEffect(() => {

        refresh();

    }, [

        refresh

    ]);



                                                                        

    return {

        /** Header Badge */

        unreadCount,

        notifications,

        /** 외부에서 강제 재조회 */

        refresh

    };

};

export default useHeaderNotice;