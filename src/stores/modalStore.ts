/**
 * 공통 Modal Store
 *
 * 모든 화면에서 사용하는 전역 모달
 *  열림 여부
    모달 종류
    제목
    메시지
    확인 버튼 이벤트
 */


import { create } from "zustand";


interface ModalStore {


  /**
   * 모달 표시 여부
   */
  open:boolean;



  /**
   * 모달 제목
   */
  title:string;



  /**
   * 메시지
   */
  message:string;



  /**
   * 모달 열기
   */
  show:
  (
    title:string,
    message:string
  )=>void;



  /**
   * 모달 닫기
   */
  close:
  ()=>void;


}


// const {show}=useModalStore();


// show(
//  "삭제",
//  "삭제하시겠습니까?"
// );
export const useModalStore =
create<ModalStore>((set)=>({


  open:false,


  title:"",


  message:"",



  show:(title,message)=>
    set({

      open:true,

      title,

      message

    }),



  close:()=>
    set({

      open:false

    }),


}));