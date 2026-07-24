/**
 * Notice 전역 상태 Store
 *
 * 관리 대상:
 * - 읽지 않은 공지 개수
 *
 * 주의:
 * 공지 목록 데이터는 TanStack Query 사용
 * 여기서는 화면 표시용 상태만 관리
 */


import { create } from "zustand";


interface NoticeStore {


  /**
   * 읽지 않은 공지 개수
   */
  unreadCount:number;



  /**
   * 개수 변경
   */
  setUnreadCount:
    (count:number)=>void;



  /**
   * 읽음 처리 후 감소
   */
  decreaseUnread:
    ()=>void;


}


// const count =
// useNoticeStore(
//  state=>state.unreadCount
// );
export const useNoticeStore = create<NoticeStore>((set)=>({


  unreadCount:0,



  setUnreadCount:(count)=>
    set({
      unreadCount:count
    }),



  decreaseUnread:()=>
    set((state)=>({

      unreadCount:
        Math.max(
          0,
          state.unreadCount-1
        )

    })),

}));