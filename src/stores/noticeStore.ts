import { create } from "zustand";

import type { Notice } from "@/pages/Notice/types/notice";

interface NoticeStore {

    notifications: Notice[];

    unreadCount: number;

    setNotifications: (

        list: Notice[]

    ) => void;

    removeNotification: (

        noticeId: number

    ) => void;

}

export const useNoticeStore = create<NoticeStore>((set) => ({

    notifications: [],

    unreadCount: 0,

    setNotifications: (list) =>

        set({

            notifications: list,

            unreadCount: list.length

        }),

    removeNotification: (noticeId) =>

        set((state) => {

            const notifications = state.notifications.filter(

                x => x.id !== noticeId

            );

            return {

                notifications,

                unreadCount: notifications.length

            };

        })

}));