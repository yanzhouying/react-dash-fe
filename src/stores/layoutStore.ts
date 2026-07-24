/**
 * Layout 전역 상태 Store
 *
 * 관리 대상:
 * - 사이드 메뉴 열림/닫힘
 * - 현재 메뉴명
 * - 화면 제목
 */


import { create } from "zustand";


interface LayoutStore {


  /**
   * 사이드 메뉴 상태
   */
  sidebarOpen:boolean;



  /**
   * 현재 메뉴명
   */
  menuName:string;



  /**
   * 화면 제목
   */
  title:string;



  toggleSidebar:()=>void;


  setMenuName:(name:string)=>void;


  setTitle:(title:string)=>void;


}


// setTitle("공지사항");

// setMenuName("게시판");
export const useLayoutStore = create<LayoutStore>((set)=>({


  sidebarOpen:true,


  menuName:"",


  title:"",



  /**
   * 사이드바 열기/닫기
   */
  toggleSidebar:()=>


    set((state)=>({
      sidebarOpen:
        !state.sidebarOpen
    })),



  /**
   * 메뉴 변경
   */
  setMenuName:(name)=>
    set({
      menuName:name
    }),



  /**
   * 화면 제목 변경
   */
  setTitle:(title)=>
    set({
      title
    }),


}));