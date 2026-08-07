export type CategoryId =
  | "general"
  | "admin"
  | "voice"
  | "observation"
  | "summary";

export interface Category {
  id: CategoryId;
  name: string;
  color: string;
  greeting: string;
  fileSummarize?: boolean;
}

// 실제 카테고리 메타(이름/색상/문구)는 화면(UI) 관심사이므로
// 여기 상수로만 관리하고, 서버에는 categoryId만 실어보낸다.
//
// "summary"(상담결과요약) 카테고리 동작 방식:
//   사용자의 질의 텍스트 또는 첨부 파일 내용을 서버가 분석해 "심리상담" 항목으로
//   판별하면, 응답 메시지에 counselingSummary 필드가 채워져 내려온다.
//   프론트는 이 필드 유무만으로 구조화 카드(CounselingSummaryCard) 렌더링 여부를 결정하며,
//   판별 로직 자체는 프론트 책임이 아니다.
export const CATEGORIES: Category[] = [
  { id: "general", name: "공통", color: "#6B7280", greeting: "일반적인 업무 문의나 요청 사항을 무엇이든 말씀해 주세요." },
  { id: "admin", name: "일반(교정행정질의)", color: "#3E6FA8", greeting: "교정행정 관련 법령, 절차, 지침에 대해 질문해 주세요." },
  { id: "voice", name: "음성분석", color: "#3EB6A0", greeting: "분석할 상담·면담 녹취록(텍스트)을 붙여넣거나 첨부해 주세요." },
  { id: "observation", name: "동정관찰", color: "#C9962E", greeting: "수용자 동정관찰 기록을 입력하시면 정리해 드립니다." },
  { id: "summary", name: "상담결과요약", color: "#E4572E", greeting: "상담결과서나 판결문 등 문서를 첨부하고 '요약하기'를 눌러 주세요.", fileSummarize: true },
];
