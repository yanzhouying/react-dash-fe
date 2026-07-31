// ============================================================
// InmateBasicInfo
// - 수용자 기본정보
// - 좌측 사진 영역
// - 우측 5행 × 6열 기본정보 테이블
// - 퍼블리셔 전용 - 비즈니스 로직 없음
// ============================================================

import type { ReactNode } from "react";
import type {
  InmateBasicInfo as InmateBasicInfoType,
} from "../../types/dashboard2";

interface InmateBasicInfoProps {
  info: InmateBasicInfoType;
}

export function InmateBasicInfo({
  info,
}: InmateBasicInfoProps) {
  return (
    // ★ 수정 1
    // 사진과 기본정보 테이블을 가로로 배치
    // 이미지처럼 전체 영역을 사용
    <div className="flex w-full gap-3">

      {/* ======================================================
          좌측 사진
      ====================================================== */}

      {/* ★ 수정 2
          사진을 테이블과 완전히 분리
          이미지의 사진 영역 크기에 맞춤
      */}
      <div className="w-[112px] shrink-0">

        <div
          className="
            h-[162px]
            w-full
            overflow-hidden
            bg-slate-100
          "
        >
          {info.photoUrl ? (
            <img
              src={info.photoUrl}
              alt={`${info.name} 사진`}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-xs text-slate-400">
              사진 없음
            </div>
          )}
        </div>

      </div>


      {/* ======================================================
          우측 기본정보 테이블
          ★ 5행 × 6열
      ====================================================== */}

      {/* ★ 수정 3
          사진과 별도의 5행 × 6열 테이블
          테이블 선을 매우 얇게 표시
      */}
      <div className="min-w-0 flex-1 overflow-hidden">

        <table
          className="
            w-full
            table-fixed
            border-collapse
            border
            border-slate-300
            text-xs
          "
        >
          <tbody>

            {/* ==================================================
                1행
                수용자명 | 김아무개 | 수용기관 | 서울구치소 | 수용번호 | 00가0000
            ================================================== */}
            <tr>
              <InfoLabel>수용자명</InfoLabel>
              <InfoValue>{info.name}</InfoValue>

              <InfoLabel>수용기관</InfoLabel>
              <InfoValue>{info.facilityName}</InfoValue>

              <InfoLabel>수용번호</InfoLabel>
              <InfoValue>{info.inmateId}</InfoValue>
            </tr>


            {/* ==================================================
                2행
                나이 | 32세 | 성별 | 남 | 국적 | 대한민국
            ================================================== */}
            <tr>
              <InfoLabel>나이</InfoLabel>
              <InfoValue>
                {info.age}
                {info.age !== undefined && "세"}
              </InfoValue>

              <InfoLabel>성별</InfoLabel>
              <InfoValue>{info.gender}</InfoValue>

              <InfoLabel>국적</InfoLabel>
              <InfoValue>{info.nationality}</InfoValue>
            </tr>


            {/* ==================================================
                3행
                현재 신분 | 수형자 | 주요 죄명 | ... | 형명 및 형기 | ...
            ================================================== */}
            <tr>
              <InfoLabel>현재 신분</InfoLabel>
              <InfoValue>{info.status}</InfoValue>

              <InfoLabel>주요 죄명</InfoLabel>
              <InfoValue className="whitespace-nowrap">
                {info.mainCharge}
              </InfoValue>

              <InfoLabel>형명 및 형기</InfoLabel>
              <InfoValue>
                {info.sentence}
              </InfoValue>
            </tr>


            {/* ==================================================
                4행
                입소일 | 날짜 | 형기종료일 | 날짜 | 최종 형기종료일 | 날짜
            ================================================== */}
            <tr>
              <InfoLabel>입소일</InfoLabel>
              <InfoValue>
                {info.admissionDate}
              </InfoValue>

              <InfoLabel>형기종료일</InfoLabel>
              <InfoValue>
                {info.sentenceEndDate}
              </InfoValue>

              <InfoLabel>최종 형기종료일</InfoLabel>
              <InfoValue>
                {info.finalSentenceEndDate}
              </InfoValue>
            </tr>


            {/* ==================================================
                5행
                경비처우급 | S1급 | 기준 REPI 등급 | REPI-5 | 현재 수용실/작업장명 | ...
            ================================================== */}
            <tr>
              <InfoLabel>경비처우급</InfoLabel>
              <InfoValue>
                {info.securityGrade}
              </InfoValue>

              <InfoLabel>기준 REPI 등급</InfoLabel>
              <InfoValue>
                {info.existingRepiGrade}
              </InfoValue>

              <InfoLabel>현재 수용실/작업장명</InfoLabel>
              <InfoValue>
                {info.currentLocation}
              </InfoValue>
            </tr>

          </tbody>
        </table>

      </div>
    </div>
  );
}


// ============================================================
// Label Cell
// ============================================================

// ★ 수정 4
// 이미지의 회색 셀
// - 얇은 테두리
// - 아주 연한 회색
// - 중앙 정렬
function InfoLabel({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <th
      className="
        w-[120px]
        h-[32px]
        border
        border-slate-300
        bg-slate-200
        px-2
        py-1
        text-center
        align-middle
        text-[11px]
        font-normal
        text-slate-700
        whitespace-nowrap
      "
    >
      {children}
    </th>
  );
}


// ============================================================
// Value Cell
// ============================================================

// ★ 수정 5
// 이미지의 흰색 데이터 셀
// - 얇은 테두리
// - 가운데 정렬
// - 작은 글자
function InfoValue({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <td
      className={`
        h-[32px]
        border
        border-slate-300
        bg-white
        px-2
        py-1
        text-center
        align-middle
        text-[11px]
        text-slate-800
        ${className}
      `}
    >
      {children}
    </td>
  );
}