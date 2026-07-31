// ============================================================
// EventTimelineTabList (퍼블리셔 전용 - 비즈니스 로직 없음)
// - 상담기록 / 징벌·규율위반 및 보호실·진정실 수용 / 특이수용자정보 탭 UI
// - 탭 전환 로직은 useEventTimeline 훅에서 관리, 이 컴포넌트는 표시만 담당
// ============================================================
//import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
//import { SocialTreatmentGradeTabs } from "./components/SocialTreatment/SocialTreatmentGradeTabs";
import type { EventTimelineTabKey } from "../../types/dashboard2";

interface EventTimelineTabListProps {
  tabs: { key: EventTimelineTabKey; label: string }[];
  activeTab: EventTimelineTabKey;
  onChangeTab: (tab: EventTimelineTabKey) => void;
}

export function EventTimelineTabList({ tabs, activeTab, onChangeTab }: EventTimelineTabListProps) {
  return (

    <div className="flex border-b border-slate-200">

    {tabs.map((tab) => {

        const isActive =
            activeTab === tab.key;

        return (
            <button
                key={tab.key}
                type="button"
                onClick={() =>
                    onChangeTab(
                        tab.key as EventTimelineTabKey
                    )
                }
                className={`
                    px-3
                    py-2
                    text-xs
                    font-medium
                    border-b-2
                    transition-colors
                    ${
                        isActive
                            ? "border-blue-600 text-blue-600"
                            : "border-transparent text-slate-500 hover:text-slate-800"
                    }
                `}
            >
                {tab.label}
            </button>
        );

    })}

</div>
    // <Tabs value={activeTab} onValueChange={(v) => onChangeTab(v as EventTimelineTabKey)}>
    //   <TabsList>
    //     {tabs.map((tab) => (
    //       <TabsTrigger key={tab.key} value={tab.key} className="text-xs">
    //         {tab.label}
    //       </TabsTrigger>
    //     ))}
    //   </TabsList>
    // </Tabs>
  );
}
