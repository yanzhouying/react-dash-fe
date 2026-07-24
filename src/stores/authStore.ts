/**
 * 인증(Auth) 전역 상태 Store
 *
 * 관리 대상:
 * - 로그인 사용자 정보
 * - 로그인 여부
 * - 권한(Role)
 * - 로그아웃
 */
/***
 *  추가가면 좋을것같은 전역상태
 *  loadingStore.ts
    ↓
    API 호출중 로딩바

    permissionStore.ts
    ↓
    메뉴별 접근권한

    themeStore.ts
    ↓
    다크모드

    filterStore.ts
    ↓
    공통 검색조건
 */

import { create } from "zustand";


/**
 * 로그인 사용자 정보
 */
export interface UserInfo {

  /**
   * 사용자 아이디
   */
  userId: string;


  /**
   * 사용자 이름
   */
  userName: string;


  /**
   * 사용자 권한
   *
   * 예:
   * ADMIN
   * USER
   * MANAGER
   */
  role: string;

}



interface AuthStore {


  /**
   * 로그인 사용자
   */
  user: UserInfo | null;



  /**
   * 로그인 여부
   */
  isLogin: boolean;



  /**
   * 로그인 처리
   */
  login: (
    user: UserInfo
  ) => void;



  /**
   * 로그아웃 처리
   */
  logout: () => void;

}



/**
 * Auth Store
 */
export const useAuthStore = create<AuthStore>((set)=>({


  user:null,


  isLogin:false,



  /**
   * 로그인
   */
  login:(user)=>
    set({
      user,
      isLogin:true,
    }),



  /**
   * 로그아웃
   */
  logout:()=>
    set({
      user:null,
      isLogin:false,
    }),


}));