// ============================================================
// Dashboard2Filter (퍼블리셔 전용 - 비즈니스 로직 없음)
// - 지역 선택
// - 수용번호/이름 검색어 입력
// - 검색 버튼
// - 값 변경/검색 실행은 모두 props 콜백으로 위임
// ============================================================
// ============================================================
// Dashboard2Filter
// - 뒤로가기
// - 수용기관 선택
// - 수용번호/이름 검색
// - 검색
// ============================================================

import { Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface Dashboard2FilterProps {
  region: string;
  keyword: string;
  regionOptions: string[];

  onRegionChange: (region: string) => void;
  onKeywordChange: (keyword: string) => void;
  onSearch: () => void;
  onBack?: () => void;
}

export function Dashboard2Filter({
  region,
  keyword,
  regionOptions,
  onRegionChange,
  onKeywordChange,
  onSearch,
  onBack,
}: Dashboard2FilterProps) {
  return (
    <div className="bg-slate-200 px-5 py-3">

      {/* 뒤로가기 */}
      <div className="mb-2">
        <Button
          type="button"
          variant="outline"
          onClick={onBack}
          className="h-7 rounded-none bg-white px-3 text-xs"
        >
          뒤로가기
        </Button>
      </div>

      {/* 조회 영역 */}
      <div className="flex items-center gap-3">

        {/* 수용기관 */}
        <div className="w-[175px] shrink-0 bg-white p-2">
          <Select
            value={region}
            onValueChange={onRegionChange}
          >
            <SelectTrigger
              className="
                h-7
                rounded-none
                border-0
                bg-white
                px-2
                text-xs
                shadow-none
                focus:ring-0
              "
            >
              <SelectValue placeholder="서울 구치소" />
            </SelectTrigger>

            <SelectContent>
              {regionOptions.map((option) => (
                <SelectItem
                  key={option}
                  value={option}
                  className="text-xs"
                >
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* 검색창 */}
        <div className="flex flex-1 items-center bg-white px-3 py-2">

          <Search className="mr-2 size-4 shrink-0 text-slate-400" />

          <Input
            value={keyword}
            placeholder="김민수 (수용번호)"
            onChange={(e) => onKeywordChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                onSearch();
              }
            }}
            className="
              h-6
              flex-1
              rounded-none
              border-0
              px-0
              text-xs
              shadow-none
              focus-visible:ring-0
            "
          />

          {keyword && (
            <button
              type="button"
              onClick={() => onKeywordChange("")}
              className="ml-2 text-slate-400 hover:text-slate-700"
              aria-label="검색어 지우기"
            >
              <X className="size-4" />
            </button>
          )}
        </div>

        {/* 검색 버튼 */}
        <Button
          type="button"
          onClick={onSearch}
          variant="outline"
          className="
            h-9
            w-[54px]
            shrink-0
            rounded-none
            bg-white
            px-2
            text-xs
          "
        >
          검색
        </Button>
      </div>
    </div>
  );
}