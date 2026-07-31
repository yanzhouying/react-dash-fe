// ============================================================
// RiskDomainCardList (퍼블리셔 전용 - 비즈니스 로직 없음)
// - RiskDomainCard 여러 개를 그리드로 배치
// ============================================================
import { RiskDomainCard } from "./RiskDomainCard";
import type { RiskDomain } from "../../types/dashboard2";

interface RiskDomainCardListProps {
  domains: RiskDomain[];
  onSelectDomain: (domainId: string) => void;
}

export function RiskDomainCardList({ domains, onSelectDomain }: RiskDomainCardListProps) {
  return (
    <div className="grid grid-cols-4 gap-3">
      {domains.map((domain) => (
        <RiskDomainCard key={domain.id} domain={domain} onClick={onSelectDomain} />
      ))}
    </div>
  );
}
