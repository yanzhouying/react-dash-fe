// ============================================================
// InmateProfileSection
// - 수용자 기본 프로필 전체 영역
// - 상태 뱃지 / 수용자명 / 기준일시
// - AI 분석 안내
// - 기본정보 Header
// - 수용자 사진 + 기본정보 테이블
//
// - 퍼블리셔 전용
// - 비즈니스 로직 없음
// ============================================================

import { InmateStatusBadges } from "./InmateStatusBadges";
import { InmateBasicInfo } from "./InmateBasicInfo";

import type {
  InmateBasicInfo as InmateBasicInfoType,
  InmateStatusBadge,
} from "../../types/dashboard2";

interface InmateProfileSectionProps {
  basicInfo?: InmateBasicInfoType;

  statusBadges: InmateStatusBadge[];

  isExpanded: boolean;

  onToggleExpanded: () => void;
}

export function InmateProfileSection({
  basicInfo,
  statusBadges,
  isExpanded,
  onToggleExpanded,
}: InmateProfileSectionProps) {
  // ==========================================================
  // 기본정보가 없으면 영역 자체를 표시하지 않음
  // ==========================================================

  if (!basicInfo) {
    return null;
  }

  return (
    <section
      className="
        w-full
        border
        border-slate-300
        bg-white
      "
    >
      {/* ======================================================
          ① 수용자 상태 / 이름 / 기준일시 영역
      ====================================================== */}

      <div
        className="
          flex
          min-h-[52px]
          items-center
          justify-between
          border-b
          border-slate-200
          px-5
          py-2
        "
      >
        {/* ----------------------------------------------------
            상태 뱃지 + 수용자명 + 기준일시
        ---------------------------------------------------- */}

        <InmateStatusBadges
          badges={statusBadges}
          inmateName={`${basicInfo.name} (수용번호)`}
          updatedAtLabel={`오늘 ${basicInfo.baseDateTime}`}
        />

        {/* ----------------------------------------------------
            AI 분석 안내
        ---------------------------------------------------- */}

        {basicInfo.disclaimerText && (
          <p
            className="
              ml-4
              whitespace-nowrap
              text-[10px]
              text-slate-500
            "
          >
            ※ {basicInfo.disclaimerText}
          </p>
        )}
      </div>


      {/* ======================================================
          ② 기본 정보 Header
          이미지:
          [기본 정보] 07.26 기준
                              [해당 영역 열기/접기]
      ====================================================== */}

      <div
        className="
          flex
          h-[34px]
          items-center
          justify-between
          border-b
          border-slate-300
          bg-white
          px-5
        "
      >
        {/* ----------------------------------------------------
            왼쪽
        ---------------------------------------------------- */}

        <div className="flex items-center gap-2">
          <span
            className="
              text-[11px]
              font-semibold
              text-slate-700
            "
          >
            기본 정보
          </span>

          <span
            className="
              text-[10px]
              text-slate-500
            "
          >
            07.26 기준
          </span>
        </div>


        {/* ----------------------------------------------------
            오른쪽 열기 / 접기
        ---------------------------------------------------- */}

        <button
          type="button"
          onClick={onToggleExpanded}
          className="
            h-[22px]
            border
            border-slate-300
            bg-slate-200
            px-2
            text-[10px]
            text-slate-700
            hover:bg-slate-300
          "
        >
          해당 영역 {isExpanded ? "접기" : "열기"}
        </button>
      </div>


      {/* ======================================================
          ③ 기본정보 내용

          사진 + 5행 × 6열 테이블
      ====================================================== */}

      {isExpanded && (
        <div
          className="
            w-full
            p-3
          "
        >
          <InmateBasicInfo
            info={basicInfo}
          />
        </div>
      )}
    </section>
  );
}