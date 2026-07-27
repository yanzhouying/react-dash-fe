
/**
 * 헤더전용
 * 통보
 */


 import { useCallback, useEffect, useState } from "react";

import { useAuthStore } from "@/auth/store/authStore";

import { getUnreadCount,getTopNotices } from "../services/noticeReadService";

import { type Notice} from "../types/notice";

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
    const [notifications, setNotifications] = useState<Notice[]>([]);
    /** 읽지 않은 공지 개수 */
    const [unreadCount, setUnreadCount] =  useState(0);

    //     const [notifications, setNotifications] =    useState<Notice[]>([]);
    // const topNotices = getTopNotices();
    // setNotifications(topNotices);

    /**
     * 읽지 않은 공지 개수 조회
     */
    const refresh = useCallback(() => {

        if (!loginUser) {

            setUnreadCount(0);

            return;

        }

         const notices = getTopNotices();

         setNotifications(notices);


         const count = getUnreadCount(
            loginUser.email
        );

        setUnreadCount(count);

    }, [

        loginUser

    ]);

    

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