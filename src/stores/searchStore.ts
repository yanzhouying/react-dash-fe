/**
 * 검색 조건 전역 상태 관리 Store
 *
 * 사용 목적:
 * - 목록 조회 화면의 검색 조건 관리
 * - 검색어(keyword), 카테고리(category) 등
 *   여러 컴포넌트에서 공유해야 하는 상태 관리
 *
 * 사용 예:
 * - 게시판 검색
 * - 사용자 검색
 * - 상품 검색
 */

import { create } from "zustand";

/**
 * 검색 조건 데이터
 */
export interface SearchState {
  keyword: string;
  category?: string;
}

/**
 * Search Store
 *
 * SearchState + 상태 변경 함수(Action)
 */
interface SearchStore extends SearchState {

  setKeyword: (keyword: string) => void;

  setCategory: (category: string) => void;
  /**
   * 검색 조건 초기화
   *
   * 검색 화면 진입 또는 초기화 버튼 클릭 시 사용
   */
  reset: () => void;
}

/**
 * 검색 Store 생성
 *
 * Zustand Store 특징:
 * - 상태(state) 저장
 * - 상태 변경 함수(action) 포함
 *
 * 사용:
 * const keyword = useSearchStore(state => state.keyword)
 */
export const useSearchStore = create<SearchStore>((set) => ({

  /**
   * 초기 검색 조건
   */
  keyword: "",
  category: "",


  setKeyword: (keyword) =>
    set({
      keyword,
    }),


  setCategory: (category) =>
    set({
      category,
    }),

  /**
   * 검색 조건 전체 초기화
   */
  reset: () =>
    set({
      keyword: "",
      category: "",
    }),
}));